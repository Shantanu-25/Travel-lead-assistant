import React from 'react';
import './Skeleton.css';

export const Skeleton: React.FC = () => {
  return (
    <div className="skeleton-wrapper">
      <div className="skeleton-pulse"></div>
      <div className="skeleton-pulse" style={{ width: '80%' }}></div>
      <div className="skeleton-pulse" style={{ width: '90%' }}></div>
    </div>
  );
};
