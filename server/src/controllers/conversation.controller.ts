import { Request, Response, NextFunction } from 'express';
import { startConversation, handleUserMessage } from '../services/conversation.service';
import { getConversationById } from '../repositories/conversation.repository';
import { NotFoundError } from '../utils/errors';

export const createConversation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const conv = await startConversation();
    res.status(201).json(conv);
  } catch (err) {
    next(err);
  }
};

export const sendMessage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { conversationId } = req.params;
    const { content } = req.body;
    
    const result = await handleUserMessage(conversationId, content);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const getConversation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { conversationId } = req.params;
    const conv = await getConversationById(conversationId);
    if (!conv) {
      throw new NotFoundError('Conversation not found');
    }
    res.status(200).json(conv);
  } catch (err) {
    next(err);
  }
};
