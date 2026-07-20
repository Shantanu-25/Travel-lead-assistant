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

export interface FieldState {
  destination: string | null;
  departureCity: string | null;
  travelDate: string | null;
  travellers: number | null;
  budget: string | null;
  duration: string | null;
  tripType: string | null;
  specialRequirements: string | null;
  name: string | null;
  phone: string | null;
  email: string | null;
}

export interface ScoreState {
  leadScore: number;
  confidence: "Low" | "Medium" | "High";
  reason: string;
  summary: string;
  readyToStore: boolean;
  missingFields: string[];
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Conversation {
  _id: string;
  status: "active" | "abandoned" | "qualified" | "closed";
  messages: Message[];
  fieldState: FieldState;
  scoreState: ScoreState;
}
