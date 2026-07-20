import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from './config/env';

const test = async () => {
  try {
    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    // Since ListModels is not directly exposed in the simple wrapper, we can fetch it via REST
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${env.GEMINI_API_KEY}`);
    const data = await response.json();
    console.log(data.models.map((m: any) => m.name));
  } catch (err) {
    console.error(err);
  }
};

test();
