import type { Request, Response } from 'express';
import { Types } from 'mongoose';
import { errorResponse, successResponse } from '../utils/formats';
import Entry from '../models/Entry';

const parseDateOnly = (value: string) => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  const start = new Date(parsed);
  start.setUTCHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);
  return { start, end };
};

export const EntryController = {
  async getDailySummary(req: Request, res: Response) {
    try {
      const { date } = req.params;
      const range = parseDateOnly(Array.isArray(date) ? date[0] : date);
      if (!range) {
        return errorResponse(res, 'Invalid date format. Use YYYY-MM-DD.', 400);
      }

      const entries = await Entry.find({
        date: { $gte: range.start, $lt: range.end },
      })
        .populate('habit')
        .sort({ createdAt: -1 });

      return successResponse(res, entries);
    } catch (error) {
      console.error('Error fetching daily summary:', error);
      return errorResponse(res, 'Failed to fetch daily summary');
    }
  },

  async getContributions(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query as { startDate?: string; endDate?: string };
      if (!startDate || !endDate) {
        return errorResponse(res, 'startDate and endDate are required', 400);
      }

      const startRange = parseDateOnly(Array.isArray(startDate) ? startDate[0] : startDate);
      const endRange = parseDateOnly(Array.isArray(endDate) ? endDate[0] : endDate);
      if (!startRange || !endRange) {
        return errorResponse(res, 'Invalid date format. Use YYYY-MM-DD.', 400);
      }

      const contributions = await Entry.aggregate([
        {
          $match: {
            date: { $gte: startRange.start, $lt: endRange.end },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$date' },
            },
            total: { $sum: 1 },
            completed: {
              $sum: {
                $cond: [{ $eq: ['$completed', true] }, 1, 0],
              },
            },
          },
        },
        { $sort: { _id: 1 } },
      ]);

      const result = contributions.map((item) => ({
        date: item._id,
        total: item.total,
        completed: item.completed,
        cleanDay: item.total > 0 && item.completed === item.total,
      }));

      return successResponse(res, result);
    } catch (error) {
      console.error('Error fetching contributions:', error);
      return errorResponse(res, 'Failed to fetch contributions');
    }
  },

  async getHabitContributions(req: Request, res: Response) {
    try {
      const habitId = req.params.habitId as string;
      const { startDate, endDate } = req.query as { startDate?: string; endDate?: string };
      if (!startDate || !endDate) {
        return errorResponse(res, 'startDate and endDate are required', 400);
      }

      const startRange = parseDateOnly(Array.isArray(startDate) ? startDate[0] : startDate);
      const endRange = parseDateOnly(Array.isArray(endDate) ? endDate[0] : endDate);
      if (!startRange || !endRange) {
        return errorResponse(res, 'Invalid date format. Use YYYY-MM-DD.', 400);
      }

      const contributions = await Entry.aggregate([
        {
          $match: {
            habit: new Types.ObjectId(habitId),
            date: { $gte: startRange.start, $lt: endRange.end },
          },
        },
        {
          $group: {
            _id: {
              $dateToString: { format: '%Y-%m-%d', date: '$date' },
            },
            completed: {
              $max: {
                $cond: [{ $eq: ['$completed', true] }, 1, 0],
              },
            },
          },
        },
        { $sort: { _id: 1 } },
      ]);

      const result = contributions.map((item) => ({
        date: item._id,
        completed: item.completed,
      }));

      return successResponse(res, result);
    } catch (error) {
      console.error('Error fetching habit contributions:', error);
      return errorResponse(res, 'Failed to fetch habit contributions');
    }
  },

  async upsertEntry(req: Request, res: Response) {
    try {
      const { habitId } = req.params;
      const { date, completed } = req.body;
      if (!date) {
        return errorResponse(res, 'Date is required', 400);
      }

      const range = parseDateOnly(date);
      if (!range) {
        return errorResponse(res, 'Invalid date format. Use YYYY-MM-DD.', 400);
      }

      const entry = await Entry.findOneAndUpdate(
        { habit: habitId, date: range.start },
        {
          habit: habitId,
          date: range.start,
          completed: Boolean(completed),
        },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );

      return successResponse(res, entry, 'Entry upserted successfully');
    } catch (error) {
      console.error('Error upserting entry:', error);
      return errorResponse(res, 'Failed to upsert entry');
    }
  },

  async updateDayEntries(req: Request, res: Response) {
    try {
      const { date } = req.params;
      const { entries } = req.body as { entries: Array<{ habitId: string; completed: boolean }> };

      if (!Array.isArray(entries)) {
        return errorResponse(res, 'entries must be an array', 400);
      }

      const range = parseDateOnly(Array.isArray(date) ? date[0] : date);
      if (!range) {
        return errorResponse(res, 'Invalid date format. Use YYYY-MM-DD.', 400);
      }

      const bulkOps = entries.map((entry) => ({
        updateOne: {
          filter: { habit: new Types.ObjectId(entry.habitId), date: range.start },
          update: {
            $set: {
              habit: new Types.ObjectId(entry.habitId),
              date: range.start,
              completed: Boolean(entry.completed),
            },
          },
          upsert: true,
        },
      }));

      if (bulkOps.length > 0) {
        await Entry.bulkWrite(bulkOps, { ordered: false });
      }

      const updatedEntries = await Entry.find({
        date: { $gte: range.start, $lt: range.end },
      })
        .populate('habit')
        .sort({ createdAt: -1 });

      return successResponse(res, updatedEntries, 'Day entries updated successfully');
    } catch (error) {
      console.error('Error updating day entries:', error);
      return errorResponse(res, 'Failed to update day entries');
    }
  },
};