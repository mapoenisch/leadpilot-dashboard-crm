import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IDEE } from '@/domain/unternehmenData';
import {
  AlertTriangle,
  Zap,
  Cpu,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';

const USP_META = [
  {
    icon: Zap,
    metric: '< 30 MIN',
    tag: 'RAPID DEPLOYMENT',
    accent: '#00D9C6',
    glow: 'rgba(0, 217, 198, 0.15)',
  },
  {
    icon: Cpu,
    metric: 'NATIVE KI',
    tag: 'ICP-SCORING',
    accent: '#7CEFE6',
    glow: 'rgba(124, 239, 230, 0.15)',
  },
  {
    icon: RefreshCw,
    metric: 'AUTOPILOT',
    tag: 'SMART NURTURING',
    accent: '#00D9C6',
    glow: 'rgba(0, 217, 198, 0.15)',
  },
  {
    icon: ShieldCheck,
    metric: 'DE-CLOUD',
    tag: '100 % DSGVO',
    accent: '#34D399',
    glow: 'rgba(52, 211, 153, 0.15)',
  },
];

export function IdeaPage() {
  return (
    <div
      data-testid="idea-signal-map"
      className="unternehmen-v2-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}
    >
      <SectionHeader
        eyebrow="Unternehmen · Vision & Mechanik"
        title={IDEE.title}
        description={IDEE.subtitle}
      />

      {/* LEAD-SIGNAL-MAP: Problemraum vs. LeadPilot-Lösungsmechanik */}
      <div
        className="unternehmen-v2-signal-map-bridge"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          position: 'relative',
        }}
      >
        {/* Zone 1: Problemraum (DACH Mittelstand) */}
        <div
          className="unternehmen-v2-glass-panel"
          style={{
            background: 'linear-gradient(135deg, rgba(8, 22, 20, 0.85) 0%, rgba(18, 14, 10, 0.6) 100%)',
            border: '1px solid rgba(255, 122, 61, 0.25)',
            boxShadow: '0 8px 32px -4px rgba(0, 0, 0, 0.4), 0 0 16px rgba(255, 122, 61, 0.08)',
            borderRadius: '10px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            position: 'relative',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Header Tag */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#FF7A3D',
                background: 'rgba(255, 122, 61, 0.12)',
                border: '1px solid rgba(255, 122, 61, 0.3)',
                padding: '3px 9px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <AlertTriangle size={13} />
              <span>STATUS QUO · HERAUSFORDERUNG</span>
            </span>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
              ZONE 01
            </span>
          </div>

          <h3
            style={{
              margin: 0,
              fontSize: '17px',
              fontWeight: 700,
              color: '#FFFFFF',
              fontFamily: 'var(--font-display, sans-serif)',
              letterSpacing: '-0.01em',
            }}
          >
            Messe- & Online-Leads versickern im Tagesgeschäft
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: '14px',
              lineHeight: 1.65,
              color: '#D1DCDA',
            }}
          >
            {IDEE.paragraphs[0]}
          </p>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '12px',
              borderTop: '1px solid rgba(255, 122, 61, 0.15)',
              fontSize: '11.5px',
              color: '#FFB899',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Kritischer Bruchpunkt:</span>
            <strong>Unvollständiges Follow-up & Excel-Silos</strong>
          </div>
        </div>

        {/* Zone 2: LeadPilot Mechanik & Lösung */}
        <div
          className="unternehmen-v2-glass-panel"
          style={{
            background: 'linear-gradient(135deg, rgba(8, 26, 24, 0.9) 0%, rgba(5, 18, 17, 0.75) 100%)',
            border: '1px solid rgba(0, 217, 198, 0.35)',
            boxShadow: '0 8px 32px -4px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 217, 198, 0.12)',
            borderRadius: '10px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            position: 'relative',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Header Tag */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#00D9C6',
                background: 'rgba(0, 217, 198, 0.12)',
                border: '1px solid rgba(0, 217, 198, 0.35)',
                padding: '3px 9px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={13} />
              <span>DIE LEADPILOT MECHANIK · COCKPIT</span>
            </span>
            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
              ZONE 02
            </span>
          </div>

          <h3
            style={{
              margin: 0,
              fontSize: '17px',
              fontWeight: 700,
              color: '#FFFFFF',
              fontFamily: 'var(--font-display, sans-serif)',
              letterSpacing: '-0.01em',
            }}
          >
            Sofort einsatzbereite Automation ohne Komplexität
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: '14px',
              lineHeight: 1.65,
              color: '#D1DCDA',
            }}
          >
            {IDEE.paragraphs[1]}
          </p>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '12px',
              borderTop: '1px solid rgba(0, 217, 198, 0.15)',
              fontSize: '11.5px',
              color: '#7CEFE6',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <CheckCircle2 size={14} color="#00D9C6" />
            <span>Ergebnisversprechen:</span>
            <strong style={{ color: '#FFFFFF' }}>„Kein Lead bleibt zurück.“</strong>
          </div>
        </div>
      </div>

      {/* ALLEINSTELLUNGSMERKMALE (USPs) – 4 KERN-KNOTEN */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#00D9C6', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Architektur & Differenzierung
            </div>
            <h3
              style={{
                margin: '2px 0 0',
                fontSize: '18px',
                fontWeight: 700,
                color: '#FFFFFF',
                fontFamily: 'var(--font-display, sans-serif)',
              }}
            >
              Vier fundamentale Säulen der LeadPilot Plattform
            </h3>
          </div>
          <span style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
            SYSTEM-SPEZIFIKATION v2.0
          </span>
        </div>

        <div
          className="unternehmen-v2-usp-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '16px',
          }}
        >
          {IDEE.usps.map((uspText, idx) => {
            const meta = USP_META[idx] || USP_META[0];
            const Icon = meta.icon;

            return (
              <div
                key={idx}
                className="unternehmen-v2-usp-card"
                style={{
                  background: 'linear-gradient(180deg, rgba(6, 22, 20, 0.8) 0%, rgba(3, 14, 13, 0.85) 100%)',
                  border: `1px solid rgba(0, 217, 198, 0.25)`,
                  boxShadow: `0 4px 20px -2px ${meta.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
                  borderRadius: '8px',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  position: 'relative',
                  backdropFilter: 'blur(8px)',
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                }}
              >
                {/* Top Badge & Metric */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: `rgba(0, 217, 198, 0.1)`,
                      border: `1px solid ${meta.accent}55`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: meta.accent,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: meta.accent,
                      background: `${meta.accent}15`,
                      border: `1px solid ${meta.accent}40`,
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                    }}
                  >
                    {meta.metric}
                  </span>
                </div>

                {/* Subtag */}
                <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--color-text-muted)', letterSpacing: '0.06em' }}>
                  {meta.tag}
                </div>

                {/* Main USP Text */}
                <div
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.5,
                  }}
                >
                  {uspText}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
