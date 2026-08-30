import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  featured?: boolean;
  padding?: string;
  children: React.ReactNode;
}

export function Card({ featured = false, padding = 'var(--space-5)', children, style, ...rest }: CardProps) {
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        border: `1px solid ${featured ? 'var(--color-primary)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding,
        boxShadow: featured ? 'var(--shadow-glow-cyan)' : 'var(--shadow-card)',
        transition: 'all 200ms ease',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
