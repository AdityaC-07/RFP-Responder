import React from 'react';
import { G } from '../styles/theme';

type TagColor = 'green' | 'gold' | 'red' | 'cyan';

interface TagProps {
  color: TagColor;
  children: React.ReactNode;
}

const tagStyles: Record<TagColor, { bg: string; border: string; text: string }> = {
  green: { bg: '#22c55e18', border: '#22c55e55', text: '#22c55e' },
  gold: { bg: '#f59e0b18', border: '#f59e0b55', text: '#f59e0b' },
  red: { bg: '#ef444418', border: '#ef444455', text: '#ef4444' },
  cyan: { bg: '#00e5ff18', border: '#00e5ff55', text: '#00e5ff' },
};

export const Tag: React.FC<TagProps> = ({ color, children }) => {
  const style = tagStyles[color];
  return (
    <span
      style={{
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontFamily: G.fontMono,
        fontWeight: 600,
        letterSpacing: 1,
        backgroundColor: style.bg,
        border: `1px solid ${style.border}`,
        color: style.text,
        display: 'inline-block',
      }}
    >
      {children}
    </span>
  );
};

