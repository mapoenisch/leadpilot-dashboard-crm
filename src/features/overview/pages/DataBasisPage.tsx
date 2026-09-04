import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Alert } from '@/components/ui/Alert';
import { BRIDGES_ROWS, NOTE_DATEN } from '@/domain/execData';

export function DataBasisPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Methodik"
        title="Datenbasis & Konsistenz"
        description="Datenquellen und Systembrücken."
      />
      <Card padding="0">
        <div
          style={{
            padding: 'var(--space-4) var(--space-5)',
            borderBottom: '1px solid var(--color-border-soft)',
          }}
        >
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
            Systemschnittstellen & Datenfluss
          </h3>
        </div>
        <Table
          columns={[
            { key: '0', label: 'System' },
            { key: '1', label: 'Verwendungszweck' },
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
