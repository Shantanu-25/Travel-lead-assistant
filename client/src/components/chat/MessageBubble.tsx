import React from 'react';
import './MessageBubble.css';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  isFailed?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content, isFailed }) => {
  return (
    <div className={`message-bubble-wrapper ${role === 'user' ? 'user' : 'assistant'}`}>
      <div className={`message-bubble ${isFailed ? 'failed' : ''}`}>
        {content}
      </div>
      {isFailed && <span className="failed-text">Failed to send. Click Retry above.</span>}
    </div>
  );
};
