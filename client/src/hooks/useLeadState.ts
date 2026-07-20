import { useConversation } from './useConversation';

export const useLeadState = () => {
  const { fieldState, scoreState } = useConversation();

  if (!fieldState || !scoreState) {
    return {
      filledFields: [],
      missingFields: [],
      scorePercentage: 0,
      confidenceColor: 'gray',
      isReadyToStore: false
    };
  }

  const allFields = [
    { key: 'destination', label: 'Destination' },
    { key: 'departureCity', label: 'Departure City' },
    { key: 'travelDate', label: 'Travel Dates' },
    { key: 'travellers', label: 'Travellers' },
    { key: 'budget', label: 'Budget' },
    { key: 'duration', label: 'Duration' },
    { key: 'tripType', label: 'Trip Type' },
    { key: 'specialRequirements', label: 'Special Req.' },
    { key: 'name', label: 'Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' }
  ];

  const filledFields = allFields
    .filter(f => fieldState[f.key as keyof typeof fieldState] !== null && fieldState[f.key as keyof typeof fieldState] !== undefined)
    .map(f => ({ ...f, value: String(fieldState[f.key as keyof typeof fieldState]) }));

  const missingFields = allFields
    .filter(f => fieldState[f.key as keyof typeof fieldState] === null || fieldState[f.key as keyof typeof fieldState] === undefined);

  let confidenceColor = 'gray';
  if (scoreState.confidence === 'High') confidenceColor = 'green';
  if (scoreState.confidence === 'Medium') confidenceColor = 'amber';

  return {
    filledFields,
    missingFields,
    scorePercentage: scoreState.leadScore,
    confidence: scoreState.confidence,
    confidenceColor,
    isReadyToStore: scoreState.readyToStore,
    status: scoreState.readyToStore ? 'Qualified' : 'Active'
  };
};
