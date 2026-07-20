import React from 'react';
import { useLeadState } from '../../hooks/useLeadState';
import { useConversation } from '../../hooks/useConversation';
import { FieldChip } from './FieldChip';
import { ScoreGauge } from './ScoreGauge';
import { ConfidenceBadge } from './ConfidenceBadge';
import { Skeleton } from '../common/Skeleton';
import './LeadInfoPanel.css';

export const LeadInfoPanel: React.FC = () => {
  const { isLoadingInitial, error } = useConversation();
  const { 
    filledFields, 
    missingFields, 
    scorePercentage, 
    confidenceColor, 
    isReadyToStore, 
    status,
    confidence
  } = useLeadState() as any;

  if (isLoadingInitial) {
    return (
      <div className="lead-panel-container loading">
        <Skeleton />
      </div>
    );
  }

  // If there's an error on initial load (no state yet)
  if (error && filledFields.length === 0 && missingFields.length === 0) {
    return (
      <div className="lead-panel-container empty">
        <p>Could not load lead information.</p>
      </div>
    );
  }

  return (
    <div className="lead-panel-container">
      <div className="panel-header">
        <h2>Lead Status</h2>
        <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
      </div>

      <div className="score-section">
        <ScoreGauge score={scorePercentage} />
        <div className="score-details">
          <h3>Lead Score</h3>
          <ConfidenceBadge confidence={confidence || 'Low'} color={confidenceColor} />
        </div>
      </div>

      {isReadyToStore && (
        <div className="ready-indicator">
          ✅ Ready for a consultant
        </div>
      )}

      <div className="fields-section">
        <h3>Captured Information</h3>
        {filledFields.length === 0 ? (
          <p className="no-fields">No information captured yet.</p>
        ) : (
          <div className="chips-container">
            {filledFields.map((f: any) => (
              <FieldChip key={f.key} label={f.label} value={f.value} />
            ))}
          </div>
        )}
      </div>

      <div className="fields-section missing">
        <h3>Needed Information</h3>
        <div className="chips-container">
          {missingFields.map((f: any) => (
            <FieldChip key={f.key} label={f.label} value={null} />
          ))}
        </div>
      </div>
    </div>
  );
};
