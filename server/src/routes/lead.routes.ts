import { Router } from 'express';
import { getLead, listAllLeads } from '../controllers/lead.controller';
import { globalLimiter } from '../middleware/rateLimit';

const router = Router();

router.get('/:conversationId', globalLimiter, getLead);
router.get('/', globalLimiter, listAllLeads);

export default router;
