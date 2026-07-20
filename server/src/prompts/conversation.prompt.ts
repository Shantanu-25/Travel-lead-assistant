import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { SYSTEM_PROMPT } from "./system.prompt";

export const conversationPrompt = ChatPromptTemplate.fromMessages([
  ["system", `${SYSTEM_PROMPT}

CONVERSATION CONTEXT (already known, do not re-ask):
{knownFieldsSummary}

canAskForContact: {canAskForContact}
suggestedNextTopic: {suggestedNextTopic}`],
  new MessagesPlaceholder("recentMessages"),
]);
