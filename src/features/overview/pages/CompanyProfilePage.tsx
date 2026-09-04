import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Alert } from '@/components/ui/Alert';
import { PROFILE_ROWS, NOTE_PROFIL } from '@/domain/execData';

export function CompanyProfilePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Unternehmen"
        title="Unternehmenssteckbrief"
        description="Stammdaten & Rechtliche Eckdaten der LeadPilot GmbH."
      />
      <Card padding="0">
        <Table
          columns={[
            { key: '0', label: 'Merkmal' },
            { key: '1', label: 'Angabe' },
          ]}
          rows={PROFILE_ROWS.map((r) => ({ 0: r[0], 1: r[1] }))}
        />
      </Card>
      <Alert variant="info" title={NOTE_PROFIL.title}>
        {NOTE_PROFIL.paragraphs[0]}
      </Alert>
    </div>
  );
}
