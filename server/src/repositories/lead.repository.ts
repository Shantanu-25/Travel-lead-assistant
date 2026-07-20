import { LeadModel, ILead } from '../models/lead.model';
import { LeadCreate } from '../types/lead.types';

export const upsertLead = async (conversationId: string, leadData: LeadCreate): Promise<ILead> => {
  return await LeadModel.findOneAndUpdate(
    { conversationId },
    { $set: leadData },
    { new: true, upsert: true }
  );
};

export const getLeadByConversationId = async (conversationId: string): Promise<ILead | null> => {
  return await LeadModel.findOne({ conversationId });
};

export const listLeads = async (minScore: number = 0, limit: number = 50): Promise<ILead[]> => {
  return await LeadModel.find({ 'qualification.leadScore': { $gte: minScore } })
    .sort({ createdAt: -1 })
    .limit(limit);
};
