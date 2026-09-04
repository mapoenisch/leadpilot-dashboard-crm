import React from 'react';
import { ArticlesPage } from './pages/ArticlesPage';
import { ShareholdersPage } from './pages/ShareholdersPage';
import { CommercialRegisterPage } from './pages/CommercialRegisterPage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { GF_VERTRAG, MIETVERTRAG } from '@/domain/rechtData';

export interface RechtViewProps {
  activeSubView?: string;
}

export function RechtView({ activeSubView = 's-satzung' }: RechtViewProps) {
  if (activeSubView === 's-gesellschafter') return <ShareholdersPage />;
  if (activeSubView === 's-handelsregister') return <CommercialRegisterPage />;

  if (activeSubView === 's-gf') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title={GF_VERTRAG.title} description="Anstellungsvertrag der Geschäftsführung." />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Bestimmung' }, { key: '1', label: 'Vereinbarung' }]} rows={GF_VERTRAG.details.map((d: string[]) => ({ 0: d[0], 1: d[1] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-mietvertrag') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title={MIETVERTRAG.title} description="Standortmietvertrag Leipzig Augustusplatz." />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Vertragspunkt' }, { key: '1', label: 'Konditionen' }]} rows={MIETVERTRAG.details.map((d: string[]) => ({ 0: d[0], 1: d[1] }))} />
        </Card>
      </div>
    );
  }

  return <ArticlesPage />;
}
