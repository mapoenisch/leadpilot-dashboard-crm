import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}

export function Tabs({ items = [], activeId, onChange }: TabsProps) {
  return (
    <div style={{ display: 'flex', gap: '4px', borderBottom: '1px solid var(--color-border)', paddingBottom: '0px' }}>
      {items.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              background: 'transparent',
              border: 'none',
              borderBottom: active ? '2px solid var(--color-primary)' : '2px solid transparent',
              color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
              padding: '10px 16px',
              fontFamily: 'var(--font-body)',
              fontSize: '13.5px',
              fontWeight: active ? 600 : 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 150ms ease',
              outline: 'none',
            }}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span style={{
                background: active ? 'var(--color-primary-soft)' : 'var(--color-bg-deep)',
                color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
                borderRadius: 'var(--radius-full)',
                padding: '2px 8px',
                fontSize: '11px',
              }}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
