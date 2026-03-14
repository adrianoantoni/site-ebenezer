import { Router } from 'express';
import { getMinistries, createMinistry, updateMinistry, deleteMinistry } from './ministries.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getMinistries);
router.post('/', authenticateToken, createMinistry);
router.put('/:id', authenticateToken, updateMinistry);
router.delete('/:id', authenticateToken, deleteMinistry);

export default router;
