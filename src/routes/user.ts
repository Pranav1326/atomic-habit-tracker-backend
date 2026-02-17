import { Router } from 'express';
import { UserController } from '../controllers/userController.js';

const router = Router();

router.post('/register', UserController.createUser);
router.get('/profile', UserController.getUser);
router.put('/update/:id', UserController.updateUser);
router.delete('/delete/:id', UserController.deleteUser);

export default router;