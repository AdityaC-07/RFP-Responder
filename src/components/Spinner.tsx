import React from 'react';
import { G } from '../styles/theme';

export const Spinner: React.FC = () => {
  return (
    <div
      style={{
        width: 18,
        height: 18,
        border: `2px solid ${G.border}`,
        borderTop: `2px solid ${G.accent}`,
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
        display: 'inline-block',
      }}
    />
  );
};

