import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { FUNKTION, INTEGR } from '@/domain/produktData';
import { Cpu, Magnet, Send, Kanban, Server, ShieldCheck, Zap } from 'lucide-react';

export function FeaturesPage() {
  const moduleIcons = [Magnet, Cpu, Send, Kanban];
  const moduleTelemetry = [
    { code: 'CAP-01', status: 'Multi-Channel Inbound', metric: 'Web · Ads · Messen' },
    { code: 'ML-02', status: 'Proprietäres Scoring v1.5', metric: 'Firmografie & ICP-Fit' },
    { code: 'NUR-03', status: 'Automatisierter Outreach', metric: 'Event-gesteuert' },
    { code: 'CRM-04', status: 'Echtzeit-Pipeline Cockpit', metric: 'Kanban & Tabellen' },
  ];

  return (
    <div className="product-v2-container" data-testid="product-features-grid">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Produkt & Architektur"
        title={FUNKTION.title}
        description="Die Kernmodule und Automatisierungs-Pipelines der LeadPilot B2B-Plattform."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">LeadPilot v1.5</Badge>
            <Badge variant="mint">{FUNKTION.modules.length} Kernmodule</Badge>
            <Badge variant="neutral">DSGVO Hosting DE</Badge>
          </div>
        }
      />

      {/* 4 Feature-Module im Cyberpunk-Fintech Grid */}
      <div className="product-v2-features-grid">
        {FUNKTION.modules.map((m, idx) => {
          const Icon = moduleIcons[idx] || Zap;
          const tel = moduleTelemetry[idx];

          return (
            <div
              key={m.name}
              className="product-v2-panel"
              style={{
                padding: 'var(--space-5)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 'var(--space-4)',
              }}
            >
              <div>
                {/* Module Header Bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(0, 217, 198, 0.1)',
                        border: '1px solid rgba(0, 217, 198, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-primary)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
                        MODUL {tel.code}
                      </span>
                      <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontSize: '18px', color: 'var(--color-text)' }}>
                        {m.name}
                      </h3>
                    </div>
                  </div>
                  <Badge variant="cyan">{tel.status}</Badge>
                </div>

                {/* Description */}
                <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '13.5px', lineHeight: 1.55 }}>
                  {m.desc}
                </p>
              </div>

              {/* Module Telemetry / Capabilities Bar */}
              <div
                style={{
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'rgba(0, 217, 198, 0.04)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(0, 217, 198, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11.5px',
                }}
              >
                <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)' }}>Kanal / Fokus:</span>
                <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>{tel.metric}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Architektur & DSGVO-Positionierung */}
      <div className="product-v2-panel" style={{ padding: 'var(--space-5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <ShieldCheck size={18} style={{ color: 'var(--color-primary)' }} />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
              {INTEGR.title}
            </h3>
          </div>
          <Badge variant="mint">ISO / DSGVO Standard</Badge>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-3)' }}>
          {INTEGR.stack.map((item) => (
            <div
              key={item.category}
              style={{
                padding: 'var(--space-3)',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border-soft)',
              }}
            >
              <div style={{ color: 'var(--color-primary)', fontSize: '11.5px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {item.category}
              </div>
              <div style={{ color: 'var(--color-text)', fontSize: '12.5px', marginTop: '4px', lineHeight: 1.45 }}>
                {item.tech}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
