import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { ROADMAP, RoadmapRelease } from '@/domain/produktData';
import { Mountain, GitBranch } from 'lucide-react';

// Koordinaten der 6 Trassen-Stationen entlang der sichtbaren Bergrücken bis zum Hauptgipfel
const TRAIL_POINTS = [
  { top: '78%', left: '16%' },
  { top: '65%', left: '28%' },
  { top: '53%', left: '42%' },
  { top: '41%', left: '55%' },
  { top: '28%', left: '68%' },
  { top: '15%', left: '78%' },
];

export function RoadmapPage() {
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

      {/* 2-Spaltiges Layout auf Desktop (Timeline links, Bergroute rechts), 1-Spaltig auf Mobil */}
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

        {/* Rechte Spalte: Visuelle Cyberpunk-Berglandschaft mit Neon-Route & Gipfelflagge */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Mountain size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Berglandschaft & Höhenroute
              </h3>
            </div>
            <Badge variant="cyan">Szenen-Visualisierung</Badge>
          </div>

          <div
            className="product-v2-roadmap-route-canvas"
            style={{
              height: '560px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
            }}
          >
            {/* Echte, sichtbare Berglandschaft als tragendes Motiv */}
            <img
              src="/assets/roadmap/roadmap-backdrop.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.95,
                pointerEvents: 'none',
              }}
            />

            {/* Geschwungene Cyan-Neonroute über den tatsächlichen Bergrücken zum Gipfel */}
            <svg
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 2,
              }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="neonRidgeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00D9C6" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#7CEFE6" stopOpacity="0.95" />
                  <stop offset="85%" stopColor="#FF7A3D" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FF9A66" stopOpacity="1" />
                </linearGradient>
                <filter id="neonRouteGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Äußerer Pfad-Glow */}
              <path
                d="M 160,468 C 210,440 230,405 280,390 C 330,375 370,335 420,318 C 470,300 500,268 550,252 C 600,235 635,190 680,174 C 720,158 745,115 780,90"
                fill="none"
                stroke="url(#neonRidgeGrad)"
                strokeWidth="7"
                opacity="0.35"
                filter="url(#neonRouteGlow)"
              />

              {/* Haupt-Neonpfad */}
              <path
                d="M 160,468 C 210,440 230,405 280,390 C 330,375 370,335 420,318 C 470,300 500,268 550,252 C 600,235 635,190 680,174 C 720,158 745,115 780,90"
                fill="none"
                stroke="url(#neonRidgeGrad)"
                strokeWidth="3.5"
                filter="url(#neonRouteGlow)"
              />

              {/* Strahlende Mittellinie */}
              <path
                d="M 160,468 C 210,440 230,405 280,390 C 330,375 370,335 420,318 C 470,300 500,268 550,252 C 600,235 635,190 680,174 C 720,158 745,115 780,90"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="5 5"
                opacity="0.75"
              />
            </svg>

            {/* Trassen-Wegpunkte dynamisch und ausschließlich aus ROADMAP.releases abgeleitet */}
            {ROADMAP.releases.map((release: RoadmapRelease, index: number) => {
              const coords = TRAIL_POINTS[index] || { top: `${78 - index * 12}%`, left: `${16 + index * 12}%` };
              const isReleased = release.status === 'Released';
              const isInDev = release.status === 'In Entwicklung';
              const pointColor = isInDev ? '#FF7A3D' : isReleased ? '#00D9C6' : '#A7B0BA';
              const versionShort = release.quarter.split(' ')[0];

              return (
                <div
                  key={release.quarter}
                  style={{
                    position: 'absolute',
                    top: coords.top,
                    left: coords.left,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    zIndex: 3,
                  }}
                >
                  <div
                    style={{
                      width: '15px',
                      height: '15px',
                      borderRadius: '50%',
                      background: '#04100E',
                      border: `2.5px solid ${pointColor}`,
                      boxShadow: `0 0 14px ${pointColor}`,
                    }}
                  />
                  <div
                    style={{
                      padding: '2px 7px',
                      background: 'rgba(3, 14, 12, 0.9)',
                      border: `1px solid ${pointColor}66`,
                      borderRadius: '4px',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      color: pointColor,
                      whiteSpace: 'nowrap',
                      backdropFilter: 'blur(6px)',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    {versionShort} · {release.title}
                  </div>
                </div>
              );
            })}

            {/* Sichtbare orangefarbene Gipfelflagge am Hauptgipfel rechts oben */}
            <div
              style={{
                position: 'absolute',
                top: '7%',
                left: '78%',
                transform: 'translate(-50%, -100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 5,
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            >
              {/* Leuchtender warmer Orange-Halo am Gipfel */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255, 122, 61, 0.75) 0%, rgba(255, 122, 61, 0.25) 45%, rgba(255, 122, 61, 0) 70%)',
                  filter: 'blur(10px)',
                }}
              />
              {/* Flatternde Flagge mit Mast */}
              <svg width="44" height="52" viewBox="0 0 44 52" fill="none" style={{ filter: 'drop-shadow(0 0 14px rgba(255, 122, 61, 0.95))' }}>
                <defs>
                  <linearGradient id="summitFlagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFA07A" />
                    <stop offset="50%" stopColor="#FF7A3D" />
                    <stop offset="100%" stopColor="#FF5722" />
                  </linearGradient>
                </defs>
                {/* Mast */}
                <line x1="8" y1="2" x2="8" y2="50" stroke="#FFA07A" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="8" cy="3" r="2.5" fill="#FFE5D9" />
                {/* Wimpel / Flagge */}
                <path
                  d="M 8,5 Q 24,1 38,9 Q 26,18 40,26 L 8,25 Z"
                  fill="url(#summitFlagGrad)"
                />
              </svg>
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
                background: 'rgba(3, 16, 14, 0.92)',
                border: '1px solid var(--color-border-soft)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '11px',
                zIndex: 4,
                backdropFilter: 'blur(8px)',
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
