import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PRICING } from '@/domain/produktData';

export function PricingPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Produkt" title={PRICING.title} description="Transparente SaaS-Pakete für den B2B-Mittelstand." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}>
        {PRICING.tiers.map((t) => (
          <Card key={t.name} featured={t.featured} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '20px' }}>{t.name}</h3>
                {t.featured && <Badge variant="cyan">Bestseller</Badge>}
              </div>
              <div style={{ margin: '16px 0 8px' }}>
                <span style={{ fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>{t.price}</span>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginLeft: '6px' }}>{t.period}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>{t.desc}</p>
              <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {t.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
            <Button variant={t.featured ? 'primary' : 'secondary'} style={{ marginTop: '24px' }}>Paket wählen</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
