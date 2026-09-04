import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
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
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Badge variant="neutral">HRB 40912</Badge>
            <Badge variant="cyan">GmbH Leipzig</Badge>
          </div>
        }

      />

      {/* V2 Highlights Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
        <Card variant="glass">
          <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: 'var(--space-3)' }}>
            Rechtliche Stammdaten
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: '13.5px' }}>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Firma & Rechtsform</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: '2px' }}>LeadPilot GmbH · AG Leipzig</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Sitz & Betriebsstätte</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px' }}>Augustusplatz 9, 04109 Leipzig</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Gründungsdatum</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px' }}>21. Juli 2022 (Notarielle Beurkundung)</div>
            </div>
          </div>
        </Card>

        <Card variant="glass">
          <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: 'var(--space-3)' }}>
            Kapital & Organe
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: '13.5px' }}>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Stammkapital</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: '2px' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '16px' }}>31.250 €</span>
                <Badge variant="neutral">Kapitalerhöhung Q1 2024</Badge>
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Geschäftsführung</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: '2px' }}>Marc Pönisch (CEO) · Tobias Heine (CTO)</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Gesellschafterkreis</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px', fontSize: '12.5px', lineHeight: 1.4 }}>
                Gründer (80%), TGFS (12,5%), HTGF (5,0%), Angels (2,5%)
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Vollständige Stammdatentabelle in V2-Card */}
      <Card padding="0">
        <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px' }}>
            Vollständige Register- und Stammdaten
          </h3>
        </div>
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
