import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { ROADMAP } from '@/domain/produktData';

export function RoadmapPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Produkt" title={ROADMAP.title} description="Produkt-Releases & geplante Features für 2026." />
      <Card padding="0">
        <Table
          columns={[
            { key: 'quarter', label: 'Quartal' },
            { key: 'title', label: 'Feature Release' },
            { key: 'status', label: 'Status', render: (r: any) => <Badge variant={r.status === 'In Arbeit' ? 'orange' : 'neutral'}>{r.status}</Badge> },
            { key: 'desc', label: 'Beschreibung' },
          ]}
          rows={ROADMAP.releases}
        />
      </Card>
    </div>
  );
}
