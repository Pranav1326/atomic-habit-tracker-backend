import type { Request, Response } from 'express';
import { errorResponse, successResponse } from '../utils/formats';
import Habit from '../models/habit';

export const HabitController = {
  async getAll(_req: Request, res: Response) {
    try {
      const habits = await Habit.find().sort({ createdAt: -1 });
      return successResponse(res, habits);
    } catch (error) {
      console.error('Error fetching habits:', error);
      return errorResponse(res, 'Failed to fetch habits');
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const habit = await Habit.findById(id);
      if (!habit) {
        return errorResponse(res, 'Habit not found', 404);
      }
      return successResponse(res, habit);
    } catch (error) {
      console.error('Error fetching habit:', error);
      return errorResponse(res, 'Failed to fetch habit');
    }
  },

  async create(req: Request, res: Response) {
    try {
      const { name, description, color, frequency } = req.body;
      if (!name) {
        return errorResponse(res, 'Name is required', 400);
      }
      const habit = await Habit.create({
        name,
        description,
        color: color || '#22c55e',
        frequency,
      });
      return successResponse(res, habit, "Habit created successfully", 201);
    } catch (error) {
      console.error('Error creating habit:', error);
      return errorResponse(res, 'Failed to create habit');
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, color, frequency, streak } = req.body;
      const habit = await Habit.findByIdAndUpdate(
        id,
        { name, description, color, frequency, streak },
        { new: true, runValidators: true }
      );
      if (!habit) {
        return errorResponse(res, 'Habit not found', 404);
      }
      return successResponse(res, habit, "Habit updated successfully");
    } catch (error) {
      console.error('Error updating habit:', error);
      return errorResponse(res, 'Failed to update habit');
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Habit.findByIdAndDelete(id);
      if (!deleted) {
        return errorResponse(res, 'Habit not found', 404);
      }
      return successResponse(res, null, "Habit deleted successfully");
    } catch (error) {
      console.error('Error deleting habit:', error);
      return errorResponse(res, 'Failed to delete habit');
    }
  },
};