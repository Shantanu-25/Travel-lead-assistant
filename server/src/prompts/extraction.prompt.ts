import { z } from 'zod';

export const EXTRACTION_PROMPT = `You are a precise information-extraction engine. Given the full conversation
transcript, extract ONLY information the user explicitly stated or
unambiguously implied. Never guess or fill in plausible defaults.

RULES:
1. Field not mentioned -> null. Never invent a value.
2. Preserve vague phrasing as-is ("sometime next year" stays that way, do
   NOT convert to a date).
3. If the user contradicts an earlier statement (e.g. changes destination),
   the MOST RECENT statement wins.
4. travellers must be a number ("family of 4" -> 4, "a couple" -> 2).
5. Extract name/phone ONLY when clearly the user's own contact info.
6. Do not guess a phone number from partial digits.
7. Output must conform exactly to the given schema — no extra fields, no commentary, no markdown.
8. CRITICAL: If a field is not mentioned, completely OMIT that field from your JSON output. Do NOT output the string "null".`;

export const FieldStateSchema = z.object({
  destination: z.string().optional(),
  departureCity: z.string().optional(),
  travelDate: z.string().optional(),
  travellers: z.number().int().optional(),
  budget: z.string().optional(),
  duration: z.string().optional(),
  tripType: z.string().optional(),
  specialRequirements: z.string().optional(),
  name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
});
