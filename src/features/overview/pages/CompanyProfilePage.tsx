import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { PROFILE_ROWS, NOTE_PROFIL } from '@/domain/execData';

export function CompanyProfilePage() {
  const profileMap = Object.fromEntries(PROFILE_ROWS);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Unternehmen"
        title="Unternehmenssteckbrief"
        description="Stammdaten & Rechtliche Eckdaten der LeadPilot GmbH."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Badge variant="neutral">{profileMap['Handelsregister'] ?? 'HRB 40912'}</Badge>
            <Badge variant="cyan">GmbH Leipzig</Badge>
          </div>
        }
      />

      {/* V2 Highlights Grid – Werte direkt aus PROFILE_ROWS abgeleitet */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
        <Card variant="glass">
          <div style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 700, marginBottom: 'var(--space-3)' }}>
            Rechtliche Stammdaten
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', fontSize: '13.5px' }}>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Firma & Rechtsform</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: '2px' }}>
                {profileMap['Firmenname']} · {profileMap['Rechtsform']}
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Sitz & Betriebsstätte</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px' }}>{profileMap['Sitz & Adresse']}</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Gründungsdatum</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px' }}>{profileMap['Gründungsdatum']}</div>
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
                <span style={{ fontWeight: 700, color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '16px' }}>
                  {profileMap['Stammkapital']?.split(' ')[0] ?? '31.250'} €
                </span>
                <Badge variant="neutral">Kapitalerhöhung Q1 2024</Badge>
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Geschäftsführung</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', marginTop: '2px' }}>{profileMap['Geschäftsführung']}</div>
            </div>
            <div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Gesellschafterkreis</div>
              <div style={{ color: 'var(--color-text)', marginTop: '2px', fontSize: '12.5px', lineHeight: 1.4 }}>
                {profileMap['Gesellschafter']}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Vollständige Stammdaten als responsives Key-Value-Grid (kein horizontales Scrollen/Clipping) */}
      <Card variant="glass" padding="0">
        <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
            Vollständige Register- und Stammdaten
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {PROFILE_ROWS.map((r, i) => (
            <div
              key={r[0]}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px, 260px) 1fr',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-5)',
                borderBottom: i < PROFILE_ROWS.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
                alignItems: 'baseline',
              }}
              className="responsive-kv-row"
            >
              <div style={{ color: 'var(--color-text-muted)', fontSize: '12.5px', fontWeight: 600 }}>
                {r[0]}
              </div>
              <div style={{ color: 'var(--color-text)', fontSize: '13.5px', wordBreak: 'break-word', lineHeight: 1.45 }}>
                {r[1]}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Alert variant="info" title={NOTE_PROFIL.title}>
        {NOTE_PROFIL.paragraphs[0]}
      </Alert>
    </div>
  );
}
