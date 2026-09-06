import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HISTORIE } from '@/domain/unternehmenData';
import {
  Building2,
  Coins,
  Landmark,
  Rocket,
  Trophy,
  CheckCircle2,
  Calendar,
  type LucideIcon,
} from 'lucide-react';

interface EventMeta {
  isCapital: boolean;
  badge: string;
  accent: string;
  icon: LucideIcon;
}

function getEventMeta(title: string): EventMeta {
  const lower = title.toLowerCase();
  if (lower.includes('wandeldarlehen') || lower.includes('finanzierungsrunde') || lower.includes('seed')) {
    return {
      isCapital: true,
      badge: 'KAPITAL & FINANZIERUNG',
      accent: '#FF7A3D',
      icon: lower.includes('seed') ? Landmark : Coins,
    };
  }
  if (lower.includes('gründung')) {
    return {
      isCapital: false,
      badge: 'UNTERNEHMENSGRÜNDUNG',
      accent: '#00D9C6',
      icon: Building2,
    };
  }
  if (lower.includes('launch')) {
    return {
      isCapital: false,
      badge: 'PRODUKT-GO-LIVE',
      accent: '#7CEFE6',
      icon: Rocket,
    };
  }
  return {
    isCapital: false,
    badge: 'TRACTION & SKALIERUNG',
    accent: '#00D9C6',
    icon: Trophy,
  };
}

export function HistoryPage() {
  return (
    <div
      className="unternehmen-v2-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}
    >
      <SectionHeader
        eyebrow="Unternehmen · Chronik"
        title={HISTORIE.title}
        description="Gründung, Finanzierungsrunden und Meilensteine der LeadPilot GmbH im Überblick."
      />

      {/* LEUCHTENDE UNTERNEHMENS-ZEITACHSE */}
      <div
        data-testid="history-timeline"
        className="unternehmen-v2-timeline"
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          padding: '16px 0',
          width: '100%',
        }}
      >
        {/* Continuous Neon Cyan Axis Line */}
        <div
          className="unternehmen-v2-timeline-axis"
          style={{
            position: 'absolute',
            top: '24px',
            bottom: '40px',
            width: '3px',
            background: 'linear-gradient(180deg, #00D9C6 0%, #7CEFE6 35%, #FF7A3D 60%, #00D9C6 100%)',
            boxShadow: '0 0 12px rgba(0, 217, 198, 0.45)',
            borderRadius: '2px',
          }}
        />

        {/* 5 Milestone Events */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            width: '100%',
          }}
        >
          {HISTORIE.events.map((event, idx) => {
            const meta = getEventMeta(event.title);
            const Icon = meta.icon;
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={event.title}
                className={`unternehmen-v2-timeline-item ${isLeft ? 'is-left' : 'is-right'}`}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  position: 'relative',
                  width: '100%',
                }}
              >
                {/* Center / Left Node Beacon */}
                <div
                  className="unternehmen-v2-timeline-beacon"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(5, 18, 17, 0.95)',
                    border: `2px solid ${meta.accent}`,
                    boxShadow: `0 0 16px ${meta.accent}88, inset 0 0 8px ${meta.accent}44`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    zIndex: 3,
                    color: meta.accent,
                  }}
                >
                  <Icon size={16} />
                </div>

                {/* Event Card Content */}
                <div
                  className="unternehmen-v2-timeline-card"
                  style={{
                    background: meta.isCapital
                      ? 'linear-gradient(135deg, rgba(22, 14, 10, 0.85) 0%, rgba(8, 20, 18, 0.9) 100%)'
                      : 'linear-gradient(135deg, rgba(8, 26, 24, 0.85) 0%, rgba(4, 16, 15, 0.9) 100%)',
                    border: `1px solid ${meta.isCapital ? 'rgba(255, 122, 61, 0.35)' : 'rgba(0, 217, 198, 0.25)'}`,
                    boxShadow: meta.isCapital
                      ? '0 8px 32px -4px rgba(0, 0, 0, 0.5), 0 0 18px rgba(255, 122, 61, 0.12)'
                      : '0 8px 32px -4px rgba(0, 0, 0, 0.5), 0 0 18px rgba(0, 217, 198, 0.10)',
                    borderRadius: '10px',
                    padding: '20px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    position: 'relative',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  {/* Top Bar: Date & Badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={13} color={meta.accent} />
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          fontFamily: 'monospace',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {event.date}
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 700,
                        color: meta.accent,
                        background: `${meta.accent}15`,
                        border: `1px solid ${meta.accent}40`,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        letterSpacing: '0.05em',
                        fontFamily: 'monospace',
                      }}
                    >
                      {meta.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h4
                    style={{
                      margin: 0,
                      fontSize: '17px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-display, sans-serif)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {event.title}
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
                    {event.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
