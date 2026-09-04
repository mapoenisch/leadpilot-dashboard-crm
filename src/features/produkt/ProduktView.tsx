import React from 'react';
import { FeaturesPage } from './pages/FeaturesPage';
import { PricingPage } from './pages/PricingPage';
import { PerformancePage } from './pages/PerformancePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { INTEGR } from '@/domain/produktData';

export interface ProduktViewProps {
  activeSubView?: string;
}

export function ProduktView({ activeSubView = 's-funktion' }: ProduktViewProps) {
  if (activeSubView === 's-pricing') return <PricingPage />;
  if (activeSubView === 's-perf') return <PerformancePage />;
  if (activeSubView === 's-roadmap') return <RoadmapPage />;
  if (activeSubView === 's-integr') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Produkt" title={INTEGR.title} description="Technologie-Stack & Sicherheit." />
        <Card padding="0">
          <Table columns={[{ key: 'category', label: 'Bereich' }, { key: 'tech', label: 'Technologie / Spezifikation' }]} rows={INTEGR.stack} />
        </Card>
      </div>
    );
  }
  return <FeaturesPage />;
}
