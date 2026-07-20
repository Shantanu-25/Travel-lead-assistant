import { IConversation } from '../models/conversation.model';

const PLANNING_VERBS = /\b(planning|plan to|going to|want to visit|booking a trip|organi[sz]ing)\b/i;
const SUGGESTION_PHRASES = /\b(suggest|recommend|ideas for|options for|where should)\b/i;
const BOOKING_INTENT = /\b(need help booking|ready to book|how do i (book|reserve)|book now|reserve)\b/i;
const URGENCY = /\b(asap|urgent|soon|this week|next week|this weekend|right away)\b/i;

export const isValidPhone = (phone: string | null): boolean => {
  if (!phone) return false;
  return /^\+?[1-9]\d{7,14}$/.test(phone);
};

export const computeScore = (
  fieldState: any, 
  userMessagesText: string, 
  isReturningUser: boolean = false
) => {
  let score = 0;
  const reasons: string[] = [];

  // Intent tier
  let intentTier = 'None';
  if (PLANNING_VERBS.test(userMessagesText)) {
    score += 40;
    intentTier = 'Concrete plan';
    reasons.push('concrete travel plan');
  } else if (SUGGESTION_PHRASES.test(userMessagesText)) {
    score += 15;
    intentTier = 'Exploratory';
    reasons.push('seeking suggestions');
  } else {
    // If they said anything but no plan/suggest, they are informational
    score += 5;
    intentTier = 'Informational';
    reasons.push('informational intent');
  }

  // Destination
  if (fieldState.destination) {
    const VAGUE_DESTINATIONS = /\b(somewhere|anywhere|warm|cold|beach|mountains)\b/i;
    if (VAGUE_DESTINATIONS.test(fieldState.destination)) {
      score += 5;
      reasons.push('vague destination');
    } else {
      const destScore = intentTier === 'Informational' ? 5 : 10;
      score += destScore;
      reasons.push('specific destination');
    }
  }

  // Trip type
  if (fieldState.tripType) {
    score += 10;
    reasons.push('trip type stated');
  }

  // Travel dates
  if (fieldState.travelDate) {
    score += 10;
    reasons.push('travel date stated');
  }

  // Traveller count
  if (fieldState.travellers !== null && fieldState.travellers !== undefined) {
    score += 5;
    reasons.push('traveller count stated');
  }

  // Budget
  if (fieldState.budget) {
    score += 10;
    reasons.push('budget stated');
  }

  // Duration or special requirements
  if (fieldState.duration || fieldState.specialRequirements) {
    score += 5;
    reasons.push('duration or special requirements stated');
  }

  // Booking intent
  if (BOOKING_INTENT.test(userMessagesText)) {
    score += 10;
    reasons.push('explicit booking intent');
  }

  // Urgency
  if (URGENCY.test(userMessagesText)) {
    score += 5;
    reasons.push('urgency stated');
  }

  // Contact
  if (fieldState.name && fieldState.phone) {
    score += 20;
    reasons.push('name and phone provided');
  } else if (fieldState.phone) {
    score += 10;
    reasons.push('phone provided');
  } else if (fieldState.name) {
    score += 5;
    reasons.push('name provided');
  }

  if (isReturningUser) {
    score += 5;
    reasons.push('returning user');
  }

  score = Math.min(score, 100);

  let confidence: "Low" | "Medium" | "High" = "Low";
  if (score >= 70) confidence = "High";
  else if (score >= 40) confidence = "Medium";

  const readyToStore = fieldState.name !== null && fieldState.phone !== null && isValidPhone(fieldState.phone) && score >= 50;
  
  // Find missing fields
  const missingFields: string[] = [];
  if (!fieldState.destination) missingFields.push('destination');
  if (!fieldState.tripType) missingFields.push('tripType');
  if (!fieldState.travelDate) missingFields.push('travelDate');
  if (fieldState.travellers === null) missingFields.push('travellers');
  if (!fieldState.budget) missingFields.push('budget');
  if (!fieldState.name) missingFields.push('name');
  if (!fieldState.phone) missingFields.push('phone');

  const reason = `Lead scored ${score}/100 based on: ${reasons.join(', ')}.`;

  return {
    leadScore: score,
    confidence,
    reason,
    summary: "",
    readyToStore,
    missingFields
  };
};
