import React from 'react';
import './ConfidenceBadge.css';

interface ConfidenceBadgeProps {
  confidence: string;
  color: string;
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ confidence, color }) => {
  return (
    <span className={`confidence-badge ${color}`}>
      {confidence} Confidence
    </span>
  );
};
