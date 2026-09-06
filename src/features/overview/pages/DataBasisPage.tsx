import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { BRIDGES_ROWS, SOURCES_ROWS, NOTE_DATEN } from '@/domain/execData';

export function DataBasisPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Methodik & Governance"
        title="Datenbasis & Konsistenz"
        description="Verbindliche Datenquellen und Schnittstellenbrücken aus Faktenblatt v1.1."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Badge variant="cyan">Faktenblatt v1.1</Badge>
            <Badge variant="neutral">Stand: 31.12.2025</Badge>
          </div>
        }
      />

      {/* Datenarchitektur Card */}
      <Card variant="glass" padding="0">
        <div
          style={{
            padding: 'var(--space-4) var(--space-5)',
            borderBottom: '1px solid var(--color-border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-2)',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
              Systemschnittstellen & Datenfluss
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--color-text-muted)' }}>
              Konsolidierte Primärquellen der LeadPilot Unternehmensdaten
            </p>
          </div>
          <Badge variant="neutral">{BRIDGES_ROWS.length} Kernschnittstellen</Badge>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {BRIDGES_ROWS.map((r, i) => (
            <div
              key={r[0]}
              style={{
                padding: 'var(--space-4) var(--space-5)',
                borderBottom: i < BRIDGES_ROWS.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)', marginBottom: '4px', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '14px' }}>{r[0]}</span>
                <Badge variant="neutral">System</Badge>
              </div>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '13px', lineHeight: 1.5, wordBreak: 'break-word' }}>
                {r[1]}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Primäre Datenquellen */}
      <Card variant="glass" padding="0">
        <div
          style={{
            padding: 'var(--space-4) var(--space-5)',
            borderBottom: '1px solid var(--color-border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
            Quellendokumente
          </h3>
          <Badge variant="neutral">{SOURCES_ROWS.length} Dokumente</Badge>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {SOURCES_ROWS.map((s, i) => (
            <div
              key={s[0]}
              style={{
                padding: 'var(--space-3) var(--space-5)',
                borderBottom: i < SOURCES_ROWS.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
              }}
            >
              <div style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '13px', marginBottom: '2px' }}>
                {s[0]}
              </div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12.5px', lineHeight: 1.45 }}>
                {s[1]}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Alert variant="info" title={NOTE_DATEN.title}>
        {NOTE_DATEN.paragraphs[0]}
      </Alert>
    </div>
  );
}
