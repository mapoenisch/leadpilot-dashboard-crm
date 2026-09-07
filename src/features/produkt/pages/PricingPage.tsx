import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PRICING } from '@/domain/produktData';
import { Check, Sparkles } from 'lucide-react';

function StarterPedestal() {
  return (
    <svg width="72" height="60" viewBox="0 0 72 60" fill="none" aria-hidden="true">
      <polygon points="10,42 36,30 62,42 36,54" fill="rgba(8, 28, 23, 0.95)" stroke="#00D9C6" strokeWidth="1.2" />
      <polygon points="10,42 36,54 36,58 10,46" fill="#04120F" stroke="#00D9C6" strokeWidth="0.8" />
      <polygon points="62,42 36,54 36,58 62,46" fill="#061A15" stroke="#00D9C6" strokeWidth="0.8" />
      {/* 3D Glass User Box */}
      <polygon points="22,22 46,12 56,26 32,36" fill="rgba(0, 217, 198, 0.15)" stroke="#00D9C6" strokeWidth="1.2" />
      <circle cx="38" cy="22" r="5" fill="#00D9C6" />
      <path d="M 33,32 C 33,28 35,27 38,27 C 41,27 43,28 43,32" stroke="#00D9C6" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function GrowthPedestal() {
  return (
    <svg width="72" height="60" viewBox="0 0 72 60" fill="none" aria-hidden="true">
      <polygon points="10,44 36,32 62,44 36,56" fill="rgba(8, 28, 23, 0.95)" stroke="#00D9C6" strokeWidth="1.2" />
      <polygon points="10,44 36,56 36,59 10,47" fill="#04120F" stroke="#00D9C6" strokeWidth="0.8" />
      <polygon points="62,44 36,56 36,59 62,47" fill="#061A15" stroke="#00D9C6" strokeWidth="0.8" />
      {/* 3D Bars */}
      <polygon points="20,40 28,36 28,26 20,30" fill="rgba(0, 217, 198, 0.3)" stroke="#00D9C6" strokeWidth="1" />
      <polygon points="30,35 38,31 38,18 30,22" fill="rgba(0, 217, 198, 0.45)" stroke="#00D9C6" strokeWidth="1" />
      <polygon points="40,30 48,26 48,10 40,14" fill="rgba(0, 217, 198, 0.6)" stroke="#00D9C6" strokeWidth="1.2" />
      {/* Trend Arrow */}
      <path d="M 44,14 L 54,6 M 54,6 L 47,6 M 54,6 L 54,12" stroke="#7CEFE6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProPedestal() {
  return (
    <svg width="72" height="60" viewBox="0 0 72 60" fill="none" aria-hidden="true">
      <polygon points="10,42 36,30 62,42 36,54" fill="rgba(8, 28, 23, 0.95)" stroke="#00D9C6" strokeWidth="1.2" />
      <polygon points="10,42 36,54 36,58 10,46" fill="#04120F" stroke="#00D9C6" strokeWidth="0.8" />
      <polygon points="62,42 36,54 36,58 62,46" fill="#061A15" stroke="#00D9C6" strokeWidth="0.8" />
      {/* 3D Glass Multi User Box */}
      <polygon points="20,24 44,14 58,26 34,36" fill="rgba(0, 217, 198, 0.15)" stroke="#00D9C6" strokeWidth="1.2" />
      <circle cx="34" cy="23" r="3.5" fill="#00D9C6" />
      <circle cx="44" cy="21" r="3.5" fill="#7CEFE6" />
      <circle cx="41" cy="27" r="3" fill="#00D9C6" opacity="0.8" />
    </svg>
  );
}

export function PricingPage() {
  const pedestals = [<StarterPedestal key="p-0" />, <GrowthPedestal key="p-1" />, <ProPedestal key="p-2" />];

  return (
    <div className="product-v2-container" data-testid="product-pricing-deck">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Produkt & Konditionen"
        title={PRICING.title}
        description="Transparente SaaS-Tarife für den B2B-Mittelstand mit nutzerbasierter Abrechnung."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">B2B SaaS</Badge>
            <Badge variant="mint">{PRICING.tiers.length} Tarifstufen</Badge>
          </div>
        }
      />

      {/* 3 Tier Cards im Cyberpunk-Fintech Deck */}
      <div className="product-v2-pricing-deck">
        {PRICING.tiers.map((t, idx) => {
          const isFeatured = !!t.featured;

          return (
            <div
              key={t.name}
              className="product-v2-panel"
              style={{
                padding: 'var(--space-5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 'var(--space-4)',
                border: isFeatured ? '1px solid rgba(0, 217, 198, 0.5)' : '1px solid var(--color-border)',
                boxShadow: isFeatured ? '0 0 28px rgba(0, 217, 198, 0.1)' : 'none',
                background: isFeatured
                  ? 'linear-gradient(180deg, rgba(0, 217, 198, 0.06) 0%, rgba(12, 28, 24, 0.8) 100%)'
                  : 'rgba(12, 28, 24, 0.75)',
              }}
            >
              <div>
                {/* Tier Title, Bestseller Badge & 3D Pedestal Visual */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                  <div>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--color-text)' }}>
                      {t.name}
                    </h3>
                    {isFeatured && (
                      <div style={{ marginTop: 'var(--space-2)' }}>
                        <Badge variant="cyan">
                          <Sparkles size={12} style={{ marginRight: '4px' }} />
                          Bestseller
                        </Badge>
                      </div>
                    )}
                  </div>
                  {pedestals[idx]}
                </div>

                {/* Pricing Display */}
                <div style={{ padding: 'var(--space-2) 0 var(--space-3)', borderBottom: '1px solid var(--color-border-soft)', marginBottom: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 'var(--space-1)' }}>
                    <span style={{ fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>
                      {t.price}
                    </span>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                      {t.period}
                    </span>
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.45 }}>
                    {t.desc}
                  </p>
                </div>

                {/* Feature Bullet List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                    Enthaltene Leistungen:
                  </span>
                  {t.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', fontSize: '13px', lineHeight: 1.4 }}>
                      <Check size={16} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: 'var(--color-text)' }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border-soft)' }}>
                <Button
                  variant={isFeatured ? 'primary' : 'secondary'}
                  style={{ width: '100%' }}
                >
                  {t.price.includes('Individuell') ? 'Angebot anfragen' : 'Paket wählen'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
