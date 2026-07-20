import { computeScore } from './scoring.service';

const runTests = () => {
  let passed = 0;
  let failed = 0;

  const assertScore = (name: string, fieldState: any, text: string, expected: number) => {
    const result = computeScore(fieldState, text, false);
    if (result.leadScore === expected) {
      console.log(`✅ ${name} -> ${expected}`);
      passed++;
    } else {
      console.error(`❌ ${name} -> Expected ${expected}, got ${result.leadScore}`);
      failed++;
    }
  };

  assertScore('Test 1', {
    destination: 'Bali'
  }, "Tell me about Bali.", 10);

  assertScore('Test 2', {
    destination: 'Europe'
  }, "Suggest places in Europe.", 25);

  assertScore('Test 3', {
    destination: 'Bali',
    tripType: 'honeymoon'
  }, "Planning a honeymoon in Bali.", 60);

  assertScore('Test 4', {
    destination: 'Bali',
    tripType: 'honeymoon',
    travelDate: 'December',
    budget: 'Rs 2 lakh'
  }, "Planning a honeymoon in Bali. Budget Rs 2 lakh, travelling in December.", 80);

  assertScore('Test 5', {
    destination: 'Bali',
    tripType: 'honeymoon',
    travelDate: 'December',
    budget: 'Rs 2 lakh',
    travellers: 2
  }, "Planning a honeymoon in Bali. Budget Rs 2 lakh, travelling in December. Need help booking for 2 adults, here's my contact number.", 95);

  console.log(`\nTests completed: ${passed} passed, ${failed} failed.`);
  if (failed > 0) process.exit(1);
};

runTests();
