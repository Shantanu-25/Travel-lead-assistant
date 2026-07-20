import React from 'react';
import './ErrorBanner.css';

interface ErrorBannerProps {
  error: string;
  onRetry: () => void;
  onDismiss: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ error, onRetry, onDismiss }) => {
  return (
    <div className="error-banner">
      <div className="error-content">
        <span>⚠️ {error}</span>
        <div className="error-actions">
          <button onClick={onRetry} className="btn-retry">Retry</button>
          <button onClick={onDismiss} className="btn-dismiss" aria-label="Dismiss">✕</button>
        </div>
      </div>
    </div>
  );
};
