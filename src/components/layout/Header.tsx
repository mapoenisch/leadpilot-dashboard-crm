import React from 'react';

export interface HeaderProps {
  currentViewTitle: string;
  categoryLabel?: string;
}

export function Header({ currentViewTitle, categoryLabel }: HeaderProps) {
  return (
    <header
      style={{
        height: '56px',
        background: 'var(--color-bg-deep)',
        borderBottom: '1px solid var(--color-border)',
        padding: '0 var(--space-6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        {categoryLabel && (
          <span style={{ color: 'var(--color-text-muted)', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {categoryLabel} /
          </span>
        )}
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600, color: 'var(--color-text)', margin: 0 }}>
          {currentViewTitle}
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-surface-raised)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', fontWeight: 700, fontSize: '13px' }}>
            MP
          </div>
          <div style={{ fontSize: '12.5px' }}>
            <div style={{ color: 'var(--color-text)', fontWeight: 600 }}>Marc Pönisch</div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}>CEO & Gründer · LeadPilot GmbH</div>
          </div>
        </div>
      </div>
    </header>
  );
}
