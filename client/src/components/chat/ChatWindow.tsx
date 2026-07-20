import React, { useEffect, useRef } from 'react';
import { useConversation } from '../../hooks/useConversation';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { ThinkingIndicator } from './ThinkingIndicator';
import { Skeleton } from '../common/Skeleton';
import './ChatWindow.css';

export const ChatWindow: React.FC = () => {
  const { messages, isThinking, sendMessage, isLoadingInitial, error } = useConversation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  return (
    <div className="chat-window">
      <div className="chat-messages">
        {isLoadingInitial ? (
          <Skeleton />
        ) : (
          <>
            {messages.map((msg, idx) => {
              const isLast = idx === messages.length - 1;
              const isFailed = isLast && msg.role === 'user' && !!error;
              return (
                <MessageBubble 
                  key={idx} 
                  role={msg.role} 
                  content={msg.content} 
                  isFailed={isFailed}
                />
              );
            })}
            {isThinking && <ThinkingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>
      <MessageInput onSend={sendMessage} disabled={isThinking || isLoadingInitial} />
    </div>
  );
};
