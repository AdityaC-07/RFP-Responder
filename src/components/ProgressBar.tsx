import React from 'react';
import { G } from '../styles/theme';

interface ProgressBarProps {
  value: number;
  color?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, color = G.accent }) => {
  return (
    <div
      style={{
        backgroundColor: G.border,
        height: 6,
        borderRadius: 4,
        overflow: 'hidden',
        width: '100%',
      }}
    >
      <div
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          height: '100%',
          backgroundColor: color,
          borderRadius: 4,
          transition: 'width 0.6s ease',
        }}
      />
    </div>
  );
};

