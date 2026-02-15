import type { Request, Response } from 'express';

export const HabitController = {
  async getAll(_req: Request, res: Response) {
    try {
      // const habits = await HabitModel.findAll();
      // res.json(habits);
    } catch (error) {
      console.error('Error fetching habits:', error);
      res.status(500).json({ error: 'Failed to fetch habits' });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      // const habit = await HabitModel.findById(id);
      // if (!habit) {
      //   return res.status(404).json({ error: 'Habit not found' });
      // }
      // res.json(habit);
    } catch (error) {
      console.error('Error fetching habit:', error);
      res.status(500).json({ error: 'Failed to fetch habit' });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const { name, description, color } = req.body;
      if (!name) {
        return res.status(400).json({ error: 'Name is required' });
      }
      // const habit = await HabitModel.create({
      //   name,
      //   description,
      //   color: color || '#22c55e',
      // });
      // res.status(201).json(habit);
    } catch (error) {
      console.error('Error creating habit:', error);
      res.status(500).json({ error: 'Failed to create habit' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, color } = req.body;
      // const habit = await HabitModel.update(id, { name, description, color });
      // if (!habit) {
      //   return res.status(404).json({ error: 'Habit not found' });
      // }
      // res.json(habit);
    } catch (error) {
      console.error('Error updating habit:', error);
      res.status(500).json({ error: 'Failed to update habit' });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      // const deleted = await HabitModel.delete(id);
      // if (!deleted) {
      //   return res.status(404).json({ error: 'Habit not found' });
      // }
      // res.status(204).send();
    } catch (error) {
      console.error('Error deleting habit:', error);
      res.status(500).json({ error: 'Failed to delete habit' });
    }
  },
};