import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';
import { Alert } from '@/components/ui/Alert';
import { BRIDGES_ROWS, NOTE_DATEN } from '@/domain/execData';

export function DataBasisPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Methodik & Governance"
        title="Datenbasis & Konsistenz"
        description="Verprobte Datenquellen und Systembrücken für Ebene A & B."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Badge variant="cyan">Ebene A/B Verprobung</Badge>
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
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
              Systemschnittstellen & Datenfluss
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--color-text-muted)' }}>
              Konsolidierte Primär- und Sekundärquellen der LeadPilot Unternehmensdaten
            </p>
          </div>
          <Badge variant="neutral">4 Kernschnittstellen</Badge>
        </div>
        <Table
          columns={[
            {
              key: '0',
              label: 'System / Datenquelle',
              render: (r: any) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{r[0]}</span>
                </div>
              ),
            },
            {
              key: '1',
              label: 'Verwendungszweck & Datenhoheit',
              render: (r: any) => <span style={{ color: 'var(--color-text-muted)' }}>{r[1]}</span>,
            },
          ]}
          rows={BRIDGES_ROWS.map((r) => ({ 0: r[0], 1: r[1] }))}
        />
      </Card>

      <Alert variant="info" title={NOTE_DATEN.title}>
        {NOTE_DATEN.paragraphs[0]}
      </Alert>
    </div>
  );
}
