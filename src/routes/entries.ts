import { Router } from 'express';
import { EntryController } from '../controllers/entryController.js';

const router = Router();

// Get daily summary for a specific date
router.get('/daily/:date', EntryController.getDailySummary);

// Get overall contributions (GitHub-style graph data)
router.get('/contributions', EntryController.getContributions);

// Get habit-specific contributions (GitHub-style graph data)
router.get('/contributions/:habitId', EntryController.getHabitContributions);

// Upsert a single habit entry
router.post('/:habitId', EntryController.upsertEntry);

// Update all entries for a specific day
router.put('/day/:date', EntryController.updateDayEntries);

export default router;