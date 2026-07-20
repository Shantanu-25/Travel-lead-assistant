import { extractFields } from './llm.service';

export const extractAndMergeFields = async (
  transcriptText: string,
  currentState: any
): Promise<any> => {
  let extracted: any = null;
  
  try {
    extracted = await extractFields(transcriptText, 0);
  } catch (err) {
    console.error('Extraction failed on first try, retrying...', err);
    try {
      extracted = await extractFields(transcriptText, 1);
    } catch (retryErr) {
      console.error('Extraction failed on retry. Falling back to current state.', retryErr);
      return currentState;
    }
  }

  // If still no valid result (e.g. model returned null)
  if (!extracted) {
    return currentState;
  }

  // Merge policy: never overwrite a known field with a newly-extracted null
  const newState = { ...currentState };
  
  for (const key of Object.keys(newState)) {
    const val = extracted[key];
    if (val !== null && val !== undefined && val !== 'null' && val !== '') {
      // Also catch weird LLM outputs that might contain backticks or "Wait, the schema says"
      if (typeof val === 'string' && val.includes('}```')) {
         continue; // skip malformed strings
      }
      newState[key] = val;
    }
  }

  return newState;
};
