import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { BRIDGES_ROWS, SOURCES_ROWS, NOTE_DATEN } from '@/domain/execData';
import { Database, FileCode, CheckCircle, ArrowRight, Layers, ShieldCheck, Server } from 'lucide-react';

export function DataBasisPage() {
  return (
    <div className="overview-v2-container" data-testid="data-basis-flow">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Methodik & Governance"
        title="Datenbasis & Konsistenz"
        description="Verbindliche Datenquellen, Schnittstellenbrücken und Integrationsfluss aus Faktenblatt v1.1."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">Faktenblatt v1.1</Badge>
            <Badge variant="mint">100% Konsistenz</Badge>
            <Badge variant="neutral">Stand: 31.12.2025</Badge>
          </div>
        }
      />

      {/* 3-Stufiger Architektur- & Datenfluss (Pipeline Grid) */}
      <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
        <div style={{ marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
              End-to-End Datenarchitektur & Schnittstellenfluss
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--color-text-muted)' }}>
              Von den Ursprungsdokumenten über die Brückensysteme bis in das konsolidierte Dashboard
            </p>
          </div>
          <Badge variant="cyan">{BRIDGES_ROWS.length} Brücken · {SOURCES_ROWS.length} Quellen</Badge>
        </div>

        <div className="overview-v2-pipeline-grid">
          {/* Stufe 1: Primärquellen */}
          <div
            style={{
              background: 'rgba(0, 217, 198, 0.03)',
              border: '1px solid rgba(0, 217, 198, 0.25)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-4)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <FileCode size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '12.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-primary)' }}>
                  1. Primärquellen
                </span>
              </div>
              <Badge variant="neutral">{SOURCES_ROWS.length} Docs</Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {SOURCES_ROWS.map((s) => (
                <div
                  key={s[0]}
                  style={{
                    padding: 'var(--space-2) var(--space-3)',
                    background: 'rgba(12, 28, 24, 0.8)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border-soft)',
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '12.5px' }}>{s[0]}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px', lineHeight: 1.3 }}>{s[1]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Konnektor 1 */}
          <div className="overview-v2-pipeline-connector">
            <ArrowRight size={22} />
          </div>

          {/* Stufe 2: Schnittstellen & Brücken */}
          <div
            style={{
              background: 'rgba(0, 217, 198, 0.03)',
              border: '1px solid rgba(0, 217, 198, 0.25)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-4)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Server size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '12.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-primary)' }}>
                  2. Systembrücken
                </span>
              </div>
              <Badge variant="neutral">{BRIDGES_ROWS.length} Systeme</Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {BRIDGES_ROWS.map((b) => (
                <div
                  key={b[0]}
                  style={{
                    padding: 'var(--space-2) var(--space-3)',
                    background: 'rgba(12, 28, 24, 0.8)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border-soft)',
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '12.5px' }}>{b[0]}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px', lineHeight: 1.3 }}>{b[1]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Konnektor 2 */}
          <div className="overview-v2-pipeline-connector">
            <ArrowRight size={22} />
          </div>

          {/* Stufe 3: Konsolidierte Dashboard-Ebene */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(0, 217, 198, 0.08) 0%, rgba(12, 28, 24, 0.8) 100%)',
              border: '1px solid rgba(0, 217, 198, 0.35)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-4)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Layers size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontSize: '12.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-primary)' }}>
                  3. Konsolidierung
                </span>
              </div>
              <Badge variant="mint">Live v1.1</Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div
                style={{
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'rgba(12, 28, 24, 0.8)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(0, 217, 198, 0.2)',
                }}
              >
                <div style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '12.5px' }}>Single Source of Truth</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px', lineHeight: 1.3 }}>
                  Verbindlicher Datenstand über alle 12 Fachmodule hinweg synchronisiert
                </div>
              </div>

              <div
                style={{
                  padding: 'var(--space-2) var(--space-3)',
                  background: 'rgba(12, 28, 24, 0.8)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(0, 217, 198, 0.2)',
                }}
              >
                <div style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '12.5px' }}>Integritäts-Garantie</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '11px', marginTop: '2px', lineHeight: 1.3 }}>
                  Keine Differenzen zwischen CRM, BWA, Bilanz und Executive Cockpit
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detaillierte Systembrücken & Dokumentenkatalog */}
      <div className="overview-v2-profile-grid">
        {/* Systembrücken */}
        <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Database size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
                Systembrücken & Schnittstellen
              </h3>
            </div>
            <Badge variant="neutral">{BRIDGES_ROWS.length} Brücken</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {BRIDGES_ROWS.map((r) => (
              <div
                key={r[0]}
                style={{
                  padding: 'var(--space-3)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-soft)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: '13.5px' }}>{r[0]}</span>
                  <Badge variant="cyan">Aktiv</Badge>
                </div>
                <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '12.5px', lineHeight: 1.45 }}>
                  {r[1]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quellendokumente */}
        <div className="overview-v2-panel" style={{ padding: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <ShieldCheck size={18} style={{ color: 'var(--color-primary)' }} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>
                Verbindliche Primärdokumente
              </h3>
            </div>
            <Badge variant="cyan">{SOURCES_ROWS.length} Dokumente</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {SOURCES_ROWS.map((s) => (
              <div
                key={s[0]}
                style={{
                  padding: 'var(--space-3)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border-soft)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '13.5px' }}>{s[0]}</span>
                  <Badge variant="mint">Verifiziert</Badge>
                </div>
                <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '12.5px', lineHeight: 1.45 }}>
                  {s[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Methodik & Konsistenz Alert */}
      <Alert variant="info" title={NOTE_DATEN.title}>
        {NOTE_DATEN.paragraphs[0]}
      </Alert>
    </div>
  );
}
