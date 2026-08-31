import React from 'react';
import { NAV_CATEGORIES } from '../../domain/navData';
import { NavItem } from '../ui/NavItem';
import { Icon } from '../ui/Icon';
import { Badge } from '../ui/Badge';
import { CRMRepository } from '../../services/db/crmRepository';

export interface SidebarProps {
  activeView: string;
  onSelectView: (viewId: string) => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  uebersicht: 'trendingUp',
  crm: 'user',
  unternehmen: 'building',
  produkt: 'product',
  markt: 'target',
  kunden: 'users',
  vertrieb: 'pieChart',
  finanzen: 'dollar',
  organisation: 'briefcase',
  strategie: 'award',
  resources: 'layers',
  recht: 'fileText',
};

export function Sidebar({ activeView, onSelectView }: SidebarProps) {
  const [openCategories, setOpenCategories] = React.useState<Record<string, boolean>>({
    uebersicht: true,
    crm: true,
    vertrieb: true,
  });

  const leadCount = CRMRepository.getLeads().length;

  const toggleCategory = (catId: string) => {
    setOpenCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  return (
    <aside
      style={{
        width: '260px',
        background: 'var(--color-bg-deep)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: 'var(--space-4) var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <img
          src="/assets/logo/leadpilot-logo-full.png"
          alt="LeadPilot Logo"
          style={{ height: '26px', objectFit: 'contain' }}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--color-text)' }}>
          LeadPilot <span style={{ fontSize: '11px', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Enterprise</span>
        </div>
      </div>

      <nav style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-3) var(--space-2)' }}>
        {NAV_CATEGORIES.map((cat) => {
          const isOpen = !!openCategories[cat.id];
          const iconName = CATEGORY_ICONS[cat.id] || 'layers';
          const hasActiveChild = cat.items.some((item) => item.id === activeView);

          return (
            <div key={cat.id} style={{ marginBottom: '4px' }}>
              <div
                onClick={() => toggleCategory(cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  color: hasActiveChild ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  userSelect: 'none',
                  transition: 'background 150ms ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-surface)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Icon name={iconName} size={15} color={hasActiveChild ? 'var(--color-primary)' : 'var(--color-text-muted)'} />
                  <span>{cat.label}</span>
                </div>
                <span style={{ fontSize: '10px', opacity: 0.7 }}>{isOpen ? '▲' : '▼'}</span>
              </div>

              {isOpen && (
                <div style={{ paddingLeft: '12px', marginTop: '2px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {cat.items.map((item) => (
                    <NavItem
                      key={item.id}
                      label={item.label}
                      active={activeView === item.id}
                      onClick={() => onSelectView(item.id)}
                      badge={item.id === 's-leads' ? <Badge variant="cyan">{leadCount}</Badge> : null}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div style={{ padding: 'var(--space-3) var(--space-4)', borderTop: '1px solid var(--color-border-soft)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
        <div>LeadPilot GmbH © 2026</div>
        <div style={{ color: 'var(--color-primary)' }}>Simulation Engine v1.0</div>
      </div>
    </aside>
  );
}
