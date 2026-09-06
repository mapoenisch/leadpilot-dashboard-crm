import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { ROADMAP, RoadmapRelease } from '@/domain/produktData';
import { Milestone, Flag, Compass, Sparkles, CheckCircle2, Clock, GitBranch } from 'lucide-react';

export function RoadmapPage() {
  const milestoneCoordinates = [
    { version: 'v1.2', label: 'Import', top: '78%', left: '16%', status: 'Released' },
    { version: 'v1.3', label: 'KI v1.5', top: '64%', left: '30%', status: 'Released' },
    { version: 'v1.4', label: 'M365', top: '50%', left: '46%', status: 'Released' },
    { version: 'v1.5', label: 'Cockpit', top: '38%', left: '60%', status: 'Released' },
    { version: 'v2.0', label: 'Trial', top: '24%', left: '74%', status: 'In Entwicklung' },
    { version: 'v2.1', label: 'Zapier', top: '10%', left: '88%', status: 'Geplant' },
  ];

  return (
    <div className="product-v2-container" data-testid="product-roadmap-scene">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Produkt & Release-Planung"
        title={ROADMAP.title}
        description="Chronologische Feature-Entwicklung und verbindliche Meilensteine bis Q2 2026."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">Release-Historie & Planung 2026</Badge>
            <Badge variant="mint">{ROADMAP.releases.length} Meilensteine</Badge>
            <Badge variant="orange">1 In Entwicklung</Badge>
          </div>
        }
      />

      {/* 2-Spaltiges Layout auf Desktop (Timeline links, Route rechts), 1-Spaltig auf Mobil */}
      <div className="product-v2-roadmap-scene">
        {/* Linke Spalte: Semantische DOM-Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <GitBranch size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Entwicklungs-Phasen & Features
              </h3>
            </div>
            <Badge variant="neutral">{ROADMAP.releases.length} Releases</Badge>
          </div>

          <div className="roadmap-timeline" role="list" aria-label="Produkt-Roadmap Timeline">
            {ROADMAP.releases.map((release: RoadmapRelease, index: number) => {
              const isReleased = release.status === 'Released';
              const isInDev = release.status === 'In Entwicklung';
              const isPlanned = release.status === 'Geplant';

              const badgeVariant = isReleased ? 'mint' : isInDev ? 'orange' : 'cyan';
              const dotClass = isInDev ? 'in-dev' : isPlanned ? 'planned' : '';

              return (
                <div key={index} className="roadmap-timeline-item" role="listitem">
                  <div className="roadmap-timeline-node" aria-hidden="true">
                    <div className={`roadmap-timeline-dot ${dotClass}`} />
                  </div>

                  <div className="roadmap-timeline-content">
                    <div
                      className="product-v2-panel"
                      style={{
                        padding: 'var(--space-4)',
                        border: isInDev
                          ? '1px solid rgba(255, 122, 61, 0.4)'
                          : isReleased
                          ? '1px solid rgba(0, 217, 198, 0.25)'
                          : '1px solid var(--color-border)',
                        boxShadow: isInDev
                          ? '0 0 16px rgba(255, 122, 61, 0.08)'
                          : isReleased
                          ? '0 0 16px rgba(0, 217, 198, 0.05)'
                          : 'none',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: '6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)', letterSpacing: '0.04em' }}>
                            {release.quarter}
                          </span>
                          <h4 style={{ margin: 0, fontSize: '15px', fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--color-text)' }}>
                            {release.title}
                          </h4>
                        </div>
                        <Badge variant={badgeVariant}>{release.status}</Badge>
                      </div>

                      <p style={{ margin: 0, fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.45, wordBreak: 'break-word' }}>
                        {release.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rechte Spalte: Visuelle Cyberpunk-Trasse / Berg-Route */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Compass size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Topografische Trasse & Höhenprofil
              </h3>
            </div>
            <Badge variant="cyan">Szenen-Visualisierung</Badge>
          </div>

          <div
            className="product-v2-roadmap-route-canvas"
            style={{
              height: '520px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
            }}
          >
            {/* Dekorativer WebP-Backdrop */}
            <img
              src="/assets/roadmap/roadmap-backdrop.webp"
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.35,
                pointerEvents: 'none',
              }}
            />

            {/* SVG Höhen- und Trassen-Vektornetz */}
            <svg
              viewBox="0 0 500 500"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="neonPathGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00D9C6" stopOpacity="0.8" />
                  <stop offset="70%" stopColor="#7CEFE6" stopOpacity="0.9" />
                  <stop offset="85%" stopColor="#FF7A3D" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#A7B0BA" stopOpacity="0.5" />
                </linearGradient>
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Höhenlinien Kontur */}
              <path d="M 0,420 Q 150,380 250,430 T 500,390" fill="none" stroke="rgba(0, 217, 198, 0.1)" strokeWidth="1" />
              <path d="M 0,330 Q 180,310 280,350 T 500,290" fill="none" stroke="rgba(0, 217, 198, 0.12)" strokeWidth="1" />
              <path d="M 0,230 Q 160,200 320,240 T 500,180" fill="none" stroke="rgba(0, 217, 198, 0.15)" strokeWidth="1" />
              <path d="M 0,130 Q 200,90 350,140 T 500,80" fill="none" stroke="rgba(0, 217, 198, 0.18)" strokeWidth="1" />

              {/* Geschwungene Neon-Trasse (Aufstiegspfad von v1.2 bis v2.1) */}
              <path
                d="M 80,390 C 130,340 180,300 230,250 C 280,200 340,160 380,120 C 410,90 430,65 440,50"
                fill="none"
                stroke="url(#neonPathGrad)"
                strokeWidth="3.5"
                filter="url(#neonGlow)"
              />
              <path
                d="M 80,390 C 130,340 180,300 230,250 C 280,200 340,160 380,120 C 410,90 430,65 440,50"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.6"
              />
            </svg>

            {/* Trassen-Stationsknoten im DOM über SVG */}
            {milestoneCoordinates.map((m) => {
              const isInDev = m.status === 'In Entwicklung';
              const isReleased = m.status === 'Released';
              const pointColor = isInDev ? '#FF7A3D' : isReleased ? '#00D9C6' : '#A7B0BA';

              return (
                <div
                  key={m.version}
                  style={{
                    position: 'absolute',
                    top: m.top,
                    left: m.left,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: '#061613',
                      border: `2.5px solid ${pointColor}`,
                      boxShadow: `0 0 12px ${pointColor}`,
                    }}
                  />
                  <div
                    style={{
                      padding: '2px 6px',
                      background: 'rgba(6, 22, 19, 0.85)',
                      border: `1px solid ${pointColor}55`,
                      borderRadius: '4px',
                      fontSize: '10px',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      color: pointColor,
                      whiteSpace: 'nowrap',
                      backdropFilter: 'blur(4px)',
                    }}
                  >
                    {m.version} · {m.label}
                  </div>
                </div>
              );
            })}

            {/* Ziel-Gipfelkarte oben rechts */}
            <div
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                padding: 'var(--space-3) var(--space-4)',
                background: 'rgba(6, 22, 19, 0.9)',
                border: '1px solid rgba(0, 217, 198, 0.4)',
                borderRadius: 'var(--radius-md)',
                backdropFilter: 'blur(8px)',
                zIndex: 3,
                maxWidth: '220px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                <Flag size={14} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Zielhorizont 2026
                </span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text)', fontWeight: 600 }}>
                v2.1 Zapier / Make Anbindung
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                Automatisierte iPaas-Ökosystemintegration
              </div>
            </div>

            {/* Trassen-Legende unten links */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                display: 'flex',
                gap: 'var(--space-3)',
                padding: '6px 12px',
                background: 'rgba(6, 22, 19, 0.85)',
                border: '1px solid var(--color-border-soft)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '11px',
                zIndex: 3,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00D9C6' }} />
                <span style={{ color: 'var(--color-text-muted)' }}>Released</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF7A3D' }} />
                <span style={{ color: 'var(--color-text-muted)' }}>In Entwicklung</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#A7B0BA' }} />
                <span style={{ color: 'var(--color-text-muted)' }}>Geplant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
