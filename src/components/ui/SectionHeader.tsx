import React from 'react';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export function SectionHeader({ eyebrow, title, description, actions }: SectionHeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 'var(--space-5)', flexWrap: 'wrap', marginBottom: 'var(--space-2)' }}>
      <div>
        {eyebrow && (
          <div style={{ color: 'var(--color-primary)', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
            {eyebrow}
          </div>
        )}
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 600, color: 'var(--color-text)', letterSpacing: '-0.02em' }}>
          {title}
        </h2>
        {description && (
          <p style={{ margin: '6px 0 0', color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '640px' }}>
            {description}
          </p>
        )}
      </div>
      {actions && <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>{actions}</div>}
    </div>
  );
}
