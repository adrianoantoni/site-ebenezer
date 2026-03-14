import { Router } from 'express';
import { getEvents, createEvent, updateEvent, deleteEvent, toggleReaction } from './events.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getEvents);
router.post('/', authenticateToken, createEvent);
router.put('/:id', authenticateToken, updateEvent);
router.patch('/:id/react', toggleReaction);
router.delete('/:id', authenticateToken, deleteEvent);

export default router;
