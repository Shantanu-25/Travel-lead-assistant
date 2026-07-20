import React from 'react';
import './ThinkingIndicator.css';

export const ThinkingIndicator: React.FC = () => {
  return (
    <div className="message-bubble-wrapper assistant">
      <div className="message-bubble thinking">
        <span className="dot">.</span>
        <span className="dot">.</span>
        <span className="dot">.</span>
      </div>
    </div>
  );
};
