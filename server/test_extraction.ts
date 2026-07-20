import { extractAndMergeFields } from './src/services/extraction.service';
import * as llmService from './src/services/llm.service';

const testMalformedExtraction = async () => {
  console.log('Testing malformed extraction fallback...');
  
  const originalExtract = llmService.extractFields;
  (llmService as any).extractFields = async (transcript: string, retryCount: number) => {
    console.log(`Mock extractFields called, retryCount=${retryCount}`);
    throw new Error('Simulated LLM malformed JSON error');
  };

  const currentState = {
    destination: 'Paris',
    budget: null
  };

  try {
    const newState = await extractAndMergeFields('User says something', currentState);
    console.log('New state returned:', newState);
    if (newState.destination === 'Paris' && newState.budget === null) {
      console.log('✅ Malformed extraction fallback successful. State preserved.');
    } else {
      console.log('❌ State was mutated unexpectedly:', newState);
    }
  } catch (err) {
    console.log('❌ Extraction crashed instead of falling back:', err);
  } finally {
    (llmService as any).extractFields = originalExtract;
  }
};

testMalformedExtraction();
