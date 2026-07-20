import { ConversationModel, IConversation } from '../models/conversation.model';

export const createConversation = async (): Promise<IConversation> => {
  const conv = new ConversationModel();
  return await conv.save();
};

export const getConversationById = async (id: string): Promise<IConversation | null> => {
  return await ConversationModel.findById(id);
};

export const updateConversation = async (id: string, updateData: Partial<IConversation>): Promise<IConversation | null> => {
  return await ConversationModel.findByIdAndUpdate(id, updateData, { new: true });
};
