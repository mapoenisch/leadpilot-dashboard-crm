import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SATZUNG } from '@/domain/rechtData';

export function ArticlesPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Recht & Gründung" title={SATZUNG.title} description="Gesellschaftsvertrag Auszug." />
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Paragraph' }, { key: '1', label: 'Inhalt' }]} rows={SATZUNG.sections.map((s: string[]) => ({ 0: s[0], 1: s[1] }))} />
      </Card>
    </div>
  );
}
