import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { HIGHLIGHTS_GOOD_ROWS, HIGHLIGHTS_BAD_ROWS, NOTE_HIGHLIGHTS } from '@/domain/execData';
import { TrendingUp, Users, DollarSign, Activity, AlertTriangle, UserMinus, BarChart3, Clock, CheckCircle2 } from 'lucide-react';

export function YearHighlightsPage() {
  const goodIcons = [TrendingUp, Users, DollarSign, Activity];
  const badIcons = [AlertTriangle, UserMinus, BarChart3, Clock];

  return (
    <div className="overview-v2-container" data-testid="year-highlights-deck">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Performance & Retrospektive"
        title="Jahres-Highlights 2025"
        description="Gewinne, operative Hebel und strategische Herausforderungen im Jahresrückblick FY 2025."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">FY 2025</Badge>
            <Badge variant="neutral">Ebene A Review</Badge>
            <Badge variant="mint">4 Top-Erfolge</Badge>
            <Badge variant="orange">4 Fokus-Bereiche</Badge>
          </div>
        }
      />

      {/* Dual Deck: Erfolge vs. Herausforderungen */}
      <div className="overview-v2-highlights-deck">
        {/* Top Erfolge 2025 */}
        <div
          className="overview-v2-panel"
          style={{
            padding: 0,
            border: '1px solid rgba(0, 217, 198, 0.35)',
            boxShadow: '0 0 24px rgba(0, 217, 198, 0.05)',
          }}
        >
          <div
            style={{
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: '1px solid rgba(0, 217, 198, 0.2)',
              background: 'linear-gradient(90deg, rgba(0, 217, 198, 0.08) 0%, rgba(12, 28, 24, 0) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 'var(--space-2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <CheckCircle2 size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Top Erfolge 2025
              </h3>
            </div>
            <Badge variant="mint">Erreicht</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', padding: 'var(--space-4)', gap: 'var(--space-3)' }}>
            {HIGHLIGHTS_GOOD_ROWS.map((r, i) => {
              const Icon = goodIcons[i] || CheckCircle2;
              return (
                <div
                  key={r[0]}
                  style={{
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'rgba(0, 217, 198, 0.03)',
                    border: '1px solid rgba(0, 217, 198, 0.15)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 'var(--space-3)',
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(0, 217, 198, 0.1)',
                      border: '1px solid rgba(0, 217, 198, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-primary)',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '13px', marginBottom: '2px' }}>
                      {r[0]}
                    </div>
                    <div style={{ color: 'var(--color-text)', fontSize: '13px', lineHeight: 1.45, wordBreak: 'break-word' }}>
                      {r[1]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operative Herausforderungen 2026 */}
        <div
          className="overview-v2-panel"
          style={{
            padding: 0,
            border: '1px solid rgba(255, 122, 61, 0.35)',
            boxShadow: '0 0 24px rgba(255, 122, 61, 0.05)',
          }}
        >
          <div
            style={{
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: '1px solid rgba(255, 122, 61, 0.2)',
              background: 'linear-gradient(90deg, rgba(255, 122, 61, 0.08) 0%, rgba(12, 28, 24, 0) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 'var(--space-2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <AlertTriangle size={18} style={{ color: '#FF7A3D' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Operative Herausforderungen
              </h3>
            </div>
            <Badge variant="orange">Fokus 2026</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', padding: 'var(--space-4)', gap: 'var(--space-3)' }}>
            {HIGHLIGHTS_BAD_ROWS.map((r, i) => {
              const Icon = badIcons[i] || AlertTriangle;
              return (
                <div
                  key={r[0]}
                  style={{
                    padding: 'var(--space-3) var(--space-4)',
                    background: 'rgba(255, 122, 61, 0.03)',
                    border: '1px solid rgba(255, 122, 61, 0.15)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 'var(--space-3)',
                  }}
                >
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255, 122, 61, 0.1)',
                      border: '1px solid rgba(255, 122, 61, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FF7A3D',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    <Icon size={16} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: '#FF7A3D', fontSize: '13px', marginBottom: '2px' }}>
                      {r[0]}
                    </div>
                    <div style={{ color: 'var(--color-text)', fontSize: '13px', lineHeight: 1.45, wordBreak: 'break-word' }}>
                      {r[1]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fazit-Alert am Fuß */}
      <Alert variant="warning" title={NOTE_HIGHLIGHTS.title}>
        {NOTE_HIGHLIGHTS.paragraphs[0]}
      </Alert>
    </div>
  );
}
