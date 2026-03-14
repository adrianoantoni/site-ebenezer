import { Router } from 'express';
import { getUsers, createUser, updateUser, updateMyPassword, deleteUser } from './users.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.use(authenticateToken); // Protect all user routes

router.get('/', getUsers);
router.post('/', createUser);
router.put('/me/password', updateMyPassword); // Self password change
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
