import React from 'react';

export interface NavItemProps {
  icon?: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: React.ReactNode;
  onClick?: () => void;
  dataTestId?: string;
}

export function NavItem({ icon, label, active = false, badge, onClick, dataTestId }: NavItemProps) {
  return (
    <div
      data-testid={dataTestId}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: '9px 12px',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        background: active ? 'var(--color-primary-soft)' : 'transparent',
        color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
        fontFamily: 'var(--font-body)',
        fontSize: '13.5px',
        fontWeight: active ? 600 : 500,
        transition: 'all 150ms ease',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.background = 'var(--color-surface-raised)';
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.background = 'transparent';
      }}
    >
      {icon}
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
      {badge}
    </div>
  );
}
