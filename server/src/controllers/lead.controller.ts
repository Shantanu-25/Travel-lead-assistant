import { Request, Response, NextFunction } from 'express';
import { getLeadByConversationId, listLeads } from '../repositories/lead.repository';
import { NotFoundError } from '../utils/errors';

export const getLead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { conversationId } = req.params;
    const lead = await getLeadByConversationId(conversationId);
    if (!lead) {
      throw new NotFoundError('Lead not found');
    }
    res.status(200).json(lead);
  } catch (err) {
    next(err);
  }
};

export const listAllLeads = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const minScore = req.query.minScore ? parseInt(req.query.minScore as string) : 0;
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
    
    const leads = await listLeads(minScore, limit);
    res.status(200).json({ leads, count: leads.length });
  } catch (err) {
    next(err);
  }
};
