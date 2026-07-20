import { generateReply } from './services/llm.service';

const test = async () => {
  try {
    const res = await generateReply(
      [{ role: 'user', content: 'Hi i want to plan a trip to bali in december' }],
      'None',
      false,
      'destination'
    );
    console.log("REPLY SUCCESS:", res);
  } catch (err) {
    console.error("REPLY ERROR:", err);
  }
};

test();
