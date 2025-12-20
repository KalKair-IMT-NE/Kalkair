import { Router } from 'express';
import { getAllUsers, updateUser, deleteUser } from '../controllers/user.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';

const router = Router();

// All routes require Admin role
router.use(authenticate, authorize(['ADMIN']));

router.get('/', getAllUsers);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
