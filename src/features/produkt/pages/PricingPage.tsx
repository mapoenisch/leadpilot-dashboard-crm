import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PRICING } from '@/domain/produktData';
import { Check, Sparkles, Shield, HelpCircle } from 'lucide-react';

export function PricingPage() {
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
            <Badge variant="neutral">Keine Einrichtungsgebühr</Badge>
          </div>
        }
      />

      {/* 3 Tier Cards im Cyberpunk-Fintech Deck */}
      <div className="product-v2-pricing-deck">
        {PRICING.tiers.map((t) => {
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
                {/* Tier Title & Bestseller Badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--color-text)' }}>
                      {t.name}
                    </h3>
                  </div>
                  {isFeatured && (
                    <Badge variant="cyan">
                      <Sparkles size={12} style={{ marginRight: '4px' }} />
                      Bestseller
                    </Badge>
                  )}
                </div>

                {/* Pricing Display */}
                <div style={{ padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-soft)', marginBottom: 'var(--space-4)' }}>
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

      {/* Abrechnungs- & Vertragsbedingungen Panel */}
      <div
        className="product-v2-panel"
        style={{
          padding: 'var(--space-4) var(--space-5)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'var(--space-4)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
          <Shield size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '13px' }}>Rechtssicher & DSGVO-konform</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
              Hosting ausschließlich im ISO-zertifizierten Rechenzentrum in Frankfurt am Main inklusive AVV.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
          <Sparkles size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '13px' }}>Transparente Abrechnung</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
              Monatlich kündbare Lizenzmodelle mit automatischer Nutzerverwaltung und Mengenrabatten ab 50 Seats.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
          <HelpCircle size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '13px' }}>Persönlicher Onboarding-Support</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
              Geführtes Setup für CRM- und Mail-Integrationen mit deutscher Kundenbetreuung aus Leipzig.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
