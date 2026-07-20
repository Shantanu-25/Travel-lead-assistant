import React from 'react';
import './FieldChip.css';

interface FieldChipProps {
  label: string;
  value: string | null;
}

export const FieldChip: React.FC<FieldChipProps> = ({ label, value }) => {
  const isFilled = value !== null && value !== undefined;
  
  return (
    <div className={`field-chip ${isFilled ? 'filled' : 'missing'}`}>
      <span className="field-label">{label}</span>
      <span className="field-value">
        {isFilled ? value : 'not yet known'}
      </span>
    </div>
  );
};
