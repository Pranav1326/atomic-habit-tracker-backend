import { Router } from 'express';
import { HabitController } from '../controllers/habitController.js';

const router = Router();

router.get('/', HabitController.getAll);
router.get('/:id', HabitController.getById);
router.post('/', HabitController.create);
router.put('/:id', HabitController.update);
router.delete('/:id', HabitController.delete);

export default router;