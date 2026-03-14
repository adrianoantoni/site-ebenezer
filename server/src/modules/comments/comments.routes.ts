
import { Router } from 'express';
import { getComments, createComment, deleteComment, listCommetns, toggleReaction } from './comments.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getComments); // Filter by ?postId=...
router.get('/all', authenticateToken, listCommetns); // For admin panel
router.post('/', createComment); // Public routes (or protected if preferred, keeping public for simplicity as per other modules)
router.delete('/:id', deleteComment);
router.patch('/:id/react', toggleReaction);

export default router;
