import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { api } from '../services/api';
import type { FieldState, ScoreState, Message } from '../types/lead.types';

interface ConversationContextType {
  conversationId: string | null;
  messages: Message[];
  fieldState: FieldState | null;
  scoreState: ScoreState | null;
  isThinking: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  retryLastAction: () => void;
  isLoadingInitial: boolean;
}

export const ConversationContext = createContext<ConversationContextType | undefined>(undefined);

export const ConversationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [fieldState, setFieldState] = useState<FieldState | null>(null);
  const [scoreState, setScoreState] = useState<ScoreState | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const initConversation = useCallback(async () => {
    setIsLoadingInitial(true);
    setError(null);
    try {
      const storedId = localStorage.getItem('conversationId');
      if (storedId) {
        try {
          const conv = await api.getConversation(storedId);
          setConversationId(conv._id);
          setMessages(conv.messages);
          setFieldState(conv.fieldState);
          setScoreState(conv.scoreState);
          setIsLoadingInitial(false);
          return;
        } catch (err: any) {
          if (err.status !== 404) {
            throw err;
          }
          // If 404, just start fresh
          localStorage.removeItem('conversationId');
        }
      }
      
      const newConv = await api.createConversation();
      localStorage.setItem('conversationId', newConv._id);
      setConversationId(newConv._id);
      setMessages(newConv.messages);
      setFieldState(newConv.fieldState);
      setScoreState(newConv.scoreState);
    } catch (err: any) {
      setError(err.message || 'Failed to initialize conversation');
    } finally {
      setIsLoadingInitial(false);
    }
  }, []);

  useEffect(() => {
    initConversation();
  }, [initConversation]);

  const sendMessage = async (content: string) => {
    if (!conversationId) return;
    
    // Optimistic update
    const optimisticMsg: Message = { role: 'user', content, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, optimisticMsg]);
    setIsThinking(true);
    setError(null);
    setLastFailedMessage(null);

    try {
      const response = await api.sendMessage(conversationId, content);
      
      // Update with backend confirmed state
      setMessages(prev => [
        ...prev, 
        { role: 'assistant', content: response.reply, timestamp: new Date().toISOString() }
      ]);
      setFieldState(response.fieldState);
      setScoreState(response.scoreState);
      
    } catch (err: any) {
      // Keep optimistic message but show error
      setLastFailedMessage(content);
      setError(err.message || 'Failed to send message');
    } finally {
      setIsThinking(false);
    }
  };

  const retryLastAction = () => {
    if (!conversationId && isLoadingInitial) {
      initConversation();
    } else if (lastFailedMessage) {
      // Remove the last optimistic user message if it failed, then resend
      setMessages(prev => prev.filter((_, i) => i !== prev.length - 1));
      sendMessage(lastFailedMessage);
    }
  };

  return (
    <ConversationContext.Provider value={{
      conversationId,
      messages,
      fieldState,
      scoreState,
      isThinking,
      error,
      sendMessage,
      retryLastAction,
      isLoadingInitial
    }}>
      {children}
    </ConversationContext.Provider>
  );
};
