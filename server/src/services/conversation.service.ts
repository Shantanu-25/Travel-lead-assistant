import { getConversationById, updateConversation, createConversation } from '../repositories/conversation.repository';
import { generateReply, generateSummary } from './llm.service';
import { extractAndMergeFields } from './extraction.service';
import { computeScore } from './scoring.service';
import { upsertLeadWithDedupe } from './lead.service';
import { NotFoundError } from '../utils/errors';

export const startConversation = async () => {
  const conv = await createConversation();
  
  const initialGreeting = "Hello! I'm Aria, your travel consultant. How can I help you plan your next trip?";
  
  conv.messages.push({ role: 'assistant', content: initialGreeting, timestamp: new Date() } as any);
  await updateConversation(conv._id.toString(), { messages: conv.messages });
  
  return await getConversationById(conv._id.toString());
};

export const handleUserMessage = async (conversationId: string, content: string) => {
  const conv = await getConversationById(conversationId);
  if (!conv) throw new NotFoundError('Conversation not found');
  
  conv.messages.push({ role: 'user', content, timestamp: new Date() } as any);
  
  const userMessagesText = conv.messages.filter(m => m.role === 'user').map(m => m.content).join('\n');
  const transcriptText = conv.messages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n');

  const fs = conv.fieldState as any;
  const canAskForContact = !!(fs.destination && (fs.tripType || fs.budget || fs.travelDate || fs.travellers));
  
  const priority = ['destination', 'tripType', 'travelDate', 'travellers', 'budget', 'contact', 'duration', 'specialRequirements'];
  let suggestedNextTopic = 'None';
  for (const field of priority) {
    if (field === 'contact') {
      if (canAskForContact && !fs.phone) {
        suggestedNextTopic = 'contact';
        break;
      }
    } else if (!fs[field]) {
      suggestedNextTopic = field;
      break;
    }
  }

  let reply = '';
  try {
    const rawFs = fs.toJSON ? fs.toJSON() : fs;
    const knownFieldsSummary = Object.entries(rawFs)
      .filter(([k, v]) => v !== null && v !== undefined && k !== '_id' && k !== '__v')
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');
      
    reply = await generateReply(
      conv.messages.slice(-10).map(m => ({ role: m.role, content: m.content })),
      knownFieldsSummary,
      canAskForContact,
      suggestedNextTopic
    );
  } catch (err) {
    console.error('LLM Reply Error:', err);
    reply = "Sorry, I'm having a little trouble right now — could you try again in a moment?";
  }

  conv.messages.push({ role: 'assistant', content: reply, timestamp: new Date() } as any);
  
  let newFieldState = fs;
  try {
    const rawFs = fs.toJSON ? fs.toJSON() : fs;
    newFieldState = await extractAndMergeFields(transcriptText, rawFs);
  } catch (err) {
    console.error('LLM Extraction fatal error:', err);
  }
  
  const scoreResult = computeScore(newFieldState, userMessagesText, false); // Returning user checked in lead.service
  
  const updatedConv = await updateConversation(conversationId, {
    messages: conv.messages,
    fieldState: newFieldState,
    scoreState: scoreResult,
    lastActivityAt: new Date()
  });

  let leadCreated = false;
  let lead = null;

  if (scoreResult.readyToStore) {
    const summaryStr = await generateSummary(JSON.stringify(newFieldState));
    
    lead = await upsertLeadWithDedupe(conversationId, {
      conversationId,
      customer: {
        name: newFieldState.name || 'Unknown',
        phone: newFieldState.phone || 'Unknown',
        email: newFieldState.email || null
      },
      travel: {
        destination: newFieldState.destination || null,
        departureCity: newFieldState.departureCity || null,
        travelDate: newFieldState.travelDate || null,
        travellers: newFieldState.travellers || null,
        budget: newFieldState.budget || null,
        duration: newFieldState.duration || null,
        tripType: newFieldState.tripType || null,
        specialRequirements: newFieldState.specialRequirements || null
      },
      qualification: {
        leadScore: scoreResult.leadScore,
        confidence: scoreResult.confidence,
        reason: scoreResult.reason,
        summary: summaryStr
      }
    });
    
    leadCreated = true;
    await updateConversation(conversationId, { status: 'qualified' });
  }

  return {
    reply,
    fieldState: newFieldState,
    scoreState: scoreResult,
    leadCreated,
    lead
  };
};
