
import { Router } from 'express';
import { getLeaders, createLeader, updateLeader, deleteLeader } from './leaders.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', getLeaders);
router.post('/', createLeader); // Disabled auth for debug
router.put('/:id', updateLeader); // Disabled auth for debug
router.delete('/:id', deleteLeader); // Disabled auth for debug

export default router;
