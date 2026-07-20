import { z } from 'zod';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const envSchema = z.object({
  GEMINI_API_KEY: z.string().min(1, 'GEMINI_API_KEY is required'),
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),
  PORT: z.string().default('4000'),
  CORS_ORIGIN: z.string().min(1, 'CORS_ORIGIN is required'),
});

const envParsed = envSchema.safeParse(process.env);

if (!envParsed.success) {
  console.error('❌ Invalid environment variables:', JSON.stringify(envParsed.error.format(), null, 2));
  process.exit(1);
}

export const env = envParsed.data;
