import React from 'react';
import './ScoreGauge.css';

interface ScoreGaugeProps {
  score: number;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  // SVG circle calculation
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = 'var(--color-error, #d32f2f)';
  if (score >= 40) color = 'var(--color-warning, #f57c00)';
  if (score >= 70) color = 'var(--color-success, #388e3c)';

  return (
    <div className="score-gauge">
      <svg width="90" height="90" className="gauge-svg">
        <circle
          className="gauge-bg"
          stroke="var(--color-border, #e0e0e0)"
          strokeWidth="6"
          fill="transparent"
          r={radius}
          cx="45"
          cy="45"
        />
        <circle
          className="gauge-progress"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="45"
          cy="45"
        />
      </svg>
      <div className="gauge-text" style={{ color }}>
        <span className="gauge-value">{score}</span>
        <span className="gauge-label">/100</span>
      </div>
    </div>
  );
};
