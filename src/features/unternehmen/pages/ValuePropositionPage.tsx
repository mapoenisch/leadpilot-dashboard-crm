import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { VALUE } from '@/domain/unternehmenData';
import {
  TrendingUp,
  Clock,
  Zap,
  Target,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Flame,
} from 'lucide-react';

const BENEFIT_ICONS = [TrendingUp, Clock, Zap];
const BENEFIT_METRICS = ['+ CONVERSION BOOST', '100% ECHTZEIT-BLICK', 'SOFORTIGER ROI'];
const BENEFIT_NUMBERS = ['BENEFIT 01', 'BENEFIT 02', 'BENEFIT 03'];

export function ValuePropositionPage() {
  return (
    <div
      className="unternehmen-v2-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}
    >
      <SectionHeader
        eyebrow="Unternehmen · Positionierung"
        title={VALUE.title}
        description="Kernvorteile und verbindliches Nutzenversprechen für mittelständische B2B-Vertriebsteams."
      />

      {/* DOMINANTER "COMMAND STATEMENT" BLOCK */}
      <div
        data-testid="value-command-statement"
        className="unternehmen-v2-command-statement"
        style={{
          background: 'linear-gradient(135deg, rgba(8, 28, 25, 0.92) 0%, rgba(4, 18, 17, 0.85) 100%)',
          border: '1px solid rgba(0, 217, 198, 0.4)',
          boxShadow: '0 12px 40px -8px rgba(0, 0, 0, 0.5), 0 0 24px rgba(0, 217, 198, 0.15)',
          borderRadius: '10px',
          padding: '28px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          position: 'relative',
          overflow: 'hidden',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Neon Light Edge Top */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'linear-gradient(90deg, #00D9C6 0%, #7CEFE6 60%, transparent 100%)',
            boxShadow: '0 0 10px #00D9C6',
          }}
        />

        {/* Status / Header Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                display: 'inline-block',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#00D9C6',
                boxShadow: '0 0 8px #00D9C6',
              }}
            />
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#00D9C6' }}>
              LEADPILOT MISSION STATEMENT & VALUE POSITIONING
            </span>
          </div>
          <span
            style={{
              fontSize: '11px',
              fontFamily: 'monospace',
              color: 'var(--color-text-muted)',
              background: 'rgba(255, 255, 255, 0.04)',
              padding: '2px 8px',
              borderRadius: '4px',
            }}
          >
            SLA: TIME-TO-VALUE &lt; 30 MIN
          </span>
        </div>

        {/* Large Hero Quote */}
        <div
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.45,
            fontFamily: 'var(--font-display, sans-serif)',
            letterSpacing: '-0.015em',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.6)',
          }}
        >
          {VALUE.heroStatement}
        </div>

        {/* Footer Metadata */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            paddingTop: '12px',
            borderTop: '1px solid rgba(0, 217, 198, 0.15)',
            fontSize: '11.5px',
            color: 'var(--color-text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Target size={14} color="#00D9C6" />
            <span>Fokus-Zielgruppe: <strong style={{ color: '#E2E8F0' }}>Vertriebsleitung & Geschäftsführung (B2B-Mittelstand)</strong></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={14} color="#7CEFE6" />
            <span>Garantie: <strong style={{ color: '#E2E8F0' }}>Sofort einsatzbereit ohne IT-Projekt</strong></span>
          </div>
        </div>
      </div>

      {/* DREIGETEILTES BENEFIT-DECK MIT GEMEINSAMER OPTISCHER VERBINDUNG */}
      <div
        data-testid="value-benefit-deck"
        style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#00D9C6', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Wirtschaftlicher Mehrwert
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
              Drei quantifizierbare Hebel für den Vertriebserfolg
            </h3>
          </div>
        </div>

        {/* Optical Connecting Bus across top of cards (desktop) */}
        <div
          className="unternehmen-v2-benefit-bus"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            position: 'relative',
          }}
        >
          {VALUE.coreBenefits.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx] || TrendingUp;
            const metric = BENEFIT_METRICS[idx] || '+ VALUE';
            const number = BENEFIT_NUMBERS[idx] || `BENEFIT 0${idx + 1}`;

            return (
              <div
                key={benefit.title}
                className="unternehmen-v2-benefit-card"
                style={{
                  background: 'linear-gradient(180deg, rgba(7, 24, 22, 0.85) 0%, rgba(4, 16, 15, 0.9) 100%)',
                  border: '1px solid rgba(0, 217, 198, 0.25)',
                  boxShadow: '0 8px 30px -4px rgba(0, 0, 0, 0.4), 0 0 16px rgba(0, 217, 198, 0.08)',
                  borderRadius: '10px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  position: 'relative',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                }}
              >
                {/* Card Top / Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: 'rgba(0, 217, 198, 0.1)',
                      border: '1px solid rgba(0, 217, 198, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#00D9C6',
                      boxShadow: '0 0 12px rgba(0, 217, 198, 0.2)',
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 700,
                      color: '#7CEFE6',
                      background: 'rgba(0, 217, 198, 0.1)',
                      border: '1px solid rgba(0, 217, 198, 0.25)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                    }}
                  >
                    {metric}
                  </span>
                </div>

                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)', letterSpacing: '0.06em' }}>
                  {number}
                </div>

                {/* Title */}
                <h4
                  style={{
                    margin: 0,
                    fontSize: '16.5px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-display, sans-serif)',
                    lineHeight: 1.35,
                  }}
                >
                  {benefit.title}
                </h4>

                {/* Description */}
                <p
                  style={{
                    margin: 0,
                    fontSize: '13.5px',
                    lineHeight: 1.6,
                    color: '#C6D5D3',
                  }}
                >
                  {benefit.desc}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11px',
                    color: '#00D9C6',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={13} color="#00D9C6" />
                  <span>Nachweisbarer Wettbewerbsvorteil</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
