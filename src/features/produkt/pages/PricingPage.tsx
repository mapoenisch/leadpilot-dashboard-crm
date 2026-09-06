import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PRICING } from '@/domain/produktData';

export function PricingPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Produkt" title={PRICING.title} description="Transparente SaaS-Pakete für den B2B-Mittelstand." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">B2B SaaS</Badge>
          <Badge variant="neutral">{PRICING.tiers.length} Tarifstufen</Badge>
        </div>
      </div>

      <div className="fachbereiche-v2-grid-3">
        {PRICING.tiers.map((t) => (
          <Card
            key={t.name}
            variant="glass"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: t.featured ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
              boxShadow: t.featured ? '0 0 20px rgba(0, 217, 198, 0.08)' : 'none',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--color-text)' }}>{t.name}</h3>
                {t.featured && <Badge variant="cyan">Bestseller</Badge>}
              </div>
              <div style={{ margin: '16px 0 8px' }}>
                <span style={{ fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>{t.price}</span>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginLeft: '6px' }}>{t.period}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '16px', lineHeight: 1.4 }}>{t.desc}</p>
              <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--color-text)' }}>
                {t.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
            <Button variant={t.featured ? 'primary' : 'secondary'} style={{ marginTop: '24px', width: '100%' }}>Paket wählen</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
