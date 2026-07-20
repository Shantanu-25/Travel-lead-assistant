import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { env } from '../config/env';
import { conversationPrompt } from '../prompts/conversation.prompt';
import { EXTRACTION_PROMPT, FieldStateSchema } from '../prompts/extraction.prompt';
import { SUMMARY_PROMPT } from '../prompts/summary.prompt';
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages';

const getModel = () => new ChatGoogleGenerativeAI({
  apiKey: env.GEMINI_API_KEY,
  model: 'gemini-flash-latest',
  temperature: 0.2,
});

export const generateReply = async (
  messages: { role: string; content: string }[],
  knownFieldsSummary: string,
  canAskForContact: boolean,
  suggestedNextTopic: string
): Promise<string> => {
  const model = getModel();
  
  const formattedMessages = messages.map(m => 
    m.role === 'user' ? new HumanMessage(m.content) : new AIMessage(m.content)
  );

  const chain = conversationPrompt.pipe(model);
  
  const response = await chain.invoke({
    knownFieldsSummary: knownFieldsSummary || 'None',
    canAskForContact: canAskForContact.toString(),
    suggestedNextTopic: suggestedNextTopic || 'None',
    recentMessages: formattedMessages
  });
  
  return response.content as string;
};

export const extractFields = async (
  transcriptText: string,
  retryCount: number = 0
): Promise<any> => {
  const model = getModel();
  const structuredModel = model.withStructuredOutput(FieldStateSchema, {
    name: "FieldExtraction"
  });

  const promptText = EXTRACTION_PROMPT + 
    (retryCount > 0 ? "\n\nCRITICAL: Your last output was invalid, follow the schema exactly." : "") +
    "\n\nTRANSCRIPT:\n" + transcriptText;

  return await structuredModel.invoke(promptText);
};

export const generateSummary = async (fieldStateSummary: string): Promise<string> => {
  const model = getModel();
  const response = await model.invoke([
    new SystemMessage(SUMMARY_PROMPT),
    new HumanMessage(`Fields: ${fieldStateSummary}`)
  ]);
  return response.content as string;
};
