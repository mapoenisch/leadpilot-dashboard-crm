import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ROADMAP, RoadmapRelease } from '@/domain/produktData';

export function RoadmapPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '100%', minWidth: 0 }}>
      {/* 1. Header mit Zeitbezug */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader
          eyebrow="Produkt"
          title={ROADMAP.title}
          description="Chronologische Release-Historie und verbindliche Feature-Planung für 2026."
        />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Release-Historie & Planung 2026</Badge>
          <Badge variant="neutral">6 Meilensteine</Badge>
        </div>
      </div>

      {/* 2. Vertikale semantische V2-Timeline */}
      <div className="roadmap-timeline" role="list" aria-label="Produkt-Roadmap Timeline">
        {ROADMAP.releases.map((release: RoadmapRelease, index: number) => {
          const isReleased = release.status === 'Released';
          const isInDev = release.status === 'In Entwicklung';
          const isPlanned = release.status === 'Geplant';

          const badgeVariant = isReleased ? 'mint' : isInDev ? 'orange' : 'cyan';
          const dotClass = isInDev ? 'in-dev' : isPlanned ? 'planned' : '';

          return (
            <div key={index} className="roadmap-timeline-item" role="listitem">
              {/* Timeline-Knotenpunkt */}
              <div className="roadmap-timeline-node" aria-hidden="true">
                <div className={`roadmap-timeline-dot ${dotClass}`} />
              </div>

              {/* Timeline-Inhaltskarte */}
              <div className="roadmap-timeline-content">
                <Card
                  variant="glass"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-2)',
                    border: isInDev
                      ? '1px solid rgba(255, 122, 61, 0.4)'
                      : isReleased
                      ? '1px solid rgba(0, 217, 198, 0.25)'
                      : '1px solid var(--color-border)',
                    boxShadow: isInDev
                      ? '0 0 16px rgba(255, 122, 61, 0.06)'
                      : isReleased
                      ? '0 0 16px rgba(0, 217, 198, 0.04)'
                      : 'none',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 'var(--space-2)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: 'var(--color-primary)',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {release.quarter}
                      </span>
                      <h3
                        style={{
                          margin: 0,
                          fontSize: '15px',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 600,
                          color: 'var(--color-text)',
                        }}
                      >
                        {release.title}
                      </h3>
                    </div>

                    <Badge variant={badgeVariant}>{release.status}</Badge>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '13px',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.5,
                      wordBreak: 'break-word',
                    }}
                  >
                    {release.desc}
                  </p>
                </Card>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
