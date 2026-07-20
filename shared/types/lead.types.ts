import { z } from 'zod';

export const PhoneSchema = z.string().regex(/^\+?[1-9]\d{7,14}$/, "invalid phone number");

export const TravelFieldsSchema = z.object({
  destination: z.string().nullable(), 
  departureCity: z.string().nullable(),
  travelDate: z.string().nullable(), 
  travellers: z.number().int().positive().nullable(),
  budget: z.string().nullable(), 
  duration: z.string().nullable(),
  tripType: z.string().nullable(), 
  specialRequirements: z.string().nullable(),
});

export const LeadCreateSchema = z.object({
  conversationId: z.string(),
  customer: z.object({ 
    name: z.string().min(2), 
    phone: PhoneSchema, 
    email: z.string().email().nullable() 
  }),
  travel: TravelFieldsSchema,
  qualification: z.object({
    leadScore: z.number().min(0).max(100),
    confidence: z.enum(["Low","Medium","High"]),
    reason: z.string(), 
    summary: z.string(),
  }),
});

export type LeadCreate = z.infer<typeof LeadCreateSchema>;
export type TravelFields = z.infer<typeof TravelFieldsSchema>;
