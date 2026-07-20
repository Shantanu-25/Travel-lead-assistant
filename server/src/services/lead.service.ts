import { LeadModel } from '../models/lead.model';
import { LeadCreate, LeadCreateSchema } from '../types/lead.types';
import { upsertLead } from '../repositories/lead.repository';
import { ValidationError } from '../utils/errors';

export const upsertLeadWithDedupe = async (conversationId: string, leadData: LeadCreate) => {
  const parsed = LeadCreateSchema.safeParse(leadData);
  if (!parsed.success) {
    throw new ValidationError('Invalid lead data: ' + parsed.error.message);
  }

  const validLead = parsed.data;

  // Phone-based soft dedupe check
  // See if there's an existing lead with this phone but a DIFFERENT conversationId
  const existingLead = await LeadModel.findOne({ 
    'customer.phone': validLead.customer.phone,
    conversationId: { $ne: conversationId }
  });

  if (existingLead) {
    validLead.qualification.reason += ' (Note: Returning customer matched by phone)';
    // Note: computeScore already handles +5 if we pass isReturningUser.
    // In our simplified flow, we just append this note to the reason as requested.
  }

  return await upsertLead(conversationId, validLead);
};
