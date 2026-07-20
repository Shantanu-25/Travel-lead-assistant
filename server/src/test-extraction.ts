import { extractFields } from './services/llm.service';

const test = async () => {
  try {
    const transcript = "USER: Hi I want to plan a trip to Bali in December\nASSISTANT: Great! Who is travelling?\nUSER: Just me and my wife.";
    console.log("Testing extraction...");
    const res = await extractFields(transcript, 0);
    console.log("EXTRACTION SUCCESS:", res);
  } catch (err) {
    console.error("EXTRACTION ERROR:", err);
  }
};

test();
