import type { Request, Response } from 'express';

export const EntryController = {
  async getDailySummary(req: Request, res: Response) {
    try {
      const { date } = req.params;
      res.json(date);
    } catch (error) {
      console.error('Error fetching daily summary:', error);
      res.status(500).json({ error: 'Failed to fetch daily summary' });
    }
  },

  async getContributions(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      if (!startDate || !endDate) {
        return res
          .status(400)
          .json({ error: 'startDate and endDate are required' });
      }
      res.json({});
    } catch (error) {
      console.error('Error fetching contributions:', error);
      res.status(500).json({ error: 'Failed to fetch contributions' });
    }
  },

  async getHabitContributions(req: Request, res: Response) {
    try {
      const { habitId } = req.params;
      const { startDate, endDate } = req.query;
      if (!startDate || !endDate) {
        return res
          .status(400)
          .json({ error: 'startDate and endDate are required' });
      }
      res.json({});
    } catch (error) {
      console.error('Error fetching habit contributions:', error);
      res.status(500).json({ error: 'Failed to fetch habit contributions' });
    }
  },

  async upsertEntry(req: Request, res: Response) {
    try {
      const { habitId } = req.params;
      const { date, completed } = req.body;
      if (!date) {
        return res.status(400).json({ error: 'Date is required' });
      }
      res.json({});
    } catch (error) {
      console.error('Error upserting entry:', error);
      res.status(500).json({ error: 'Failed to upsert entry' });
    }
  },

  async updateDayEntries(req: Request, res: Response) {
    try {
      const { date } = req.params;
      const { entries } = req.body as { entries: Array<{ habitId: string; completed: boolean }> };

      if (!Array.isArray(entries)) {
        return res.status(400).json({ error: 'entries must be an array' });
      }
      res.json({});
    } catch (error) {
      console.error('Error updating day entries:', error);
      res.status(500).json({ error: 'Failed to update day entries' });
    }
  },
};