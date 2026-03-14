import { Router } from 'express';
import { incrementVisit, getStats } from './stats.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.post('/visit', incrementVisit);
router.get('/', authenticateToken, getStats);

export default router;
