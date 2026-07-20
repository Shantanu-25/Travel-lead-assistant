import { Router } from 'express';
import { createConversation, sendMessage, getConversation } from '../controllers/conversation.controller';
import { validate } from '../middleware/validate';
import { globalLimiter, conversationLimiter } from '../middleware/rateLimit';
import { z } from 'zod';

const router = Router();

const MessageSchema = z.object({
  content: z.string().min(1).max(2000)
});

router.post('/', globalLimiter, createConversation);
router.get('/:conversationId', globalLimiter, getConversation);
router.post('/:conversationId/messages', conversationLimiter, validate(MessageSchema), sendMessage);

export default router;
