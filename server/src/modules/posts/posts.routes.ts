import { Router } from 'express';
import { getPosts, createPost, updatePost, deletePost, toggleReaction } from './posts.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getPosts);
router.post('/', authenticateToken, createPost);
router.put('/:id', authenticateToken, updatePost);
router.patch('/:id/react', toggleReaction); // Public or protected? Usually public for likes
router.delete('/:id', authenticateToken, deletePost);

export default router;
