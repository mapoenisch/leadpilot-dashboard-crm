import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { STANDORT } from '@/domain/unternehmenData';
import {
  MapPin,
  Building,
  Maximize2,
  FileText,
  Coins,
  ShieldCheck,
  Home,
  Compass,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';

const DETAIL_ICONS: Record<string, LucideIcon> = {
  Standort: MapPin,
  Fläche: Maximize2,
  Mietvertrag: FileText,
  'Mietkosten 2025': Coins,
  Mietkaution: ShieldCheck,
  Eigentum: Home,
};

const DETAIL_TAGS: Record<string, string> = {
  Standort: 'ZENTRALE INNENSTADT',
  Fläche: 'BÜROFLÄCHE',
  Mietvertrag: 'BIS 31.08.2027',
  'Mietkosten 2025': 'OPEX 2025',
  Mietkaution: '3 MONATSMIETEN',
  Eigentum: 'ASSET-LIGHT',
};

export function LocationPage() {
  return (
    <div
      className="unternehmen-v2-container"
      style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}
    >
      <SectionHeader
        eyebrow="Unternehmen · Infrastruktur"
        title={STANDORT.title}
        description="Offizieller Firmensitz und Büroinfrastruktur der LeadPilot GmbH im Herzen von Leipzig."
      />

      {/* DOMINANTE HEADQUARTERS STANDORT-FLÄCHE */}
      <div
        data-testid="location-headquarters"
        className="unternehmen-v2-hq-panel"
        style={{
          position: 'relative',
          borderRadius: '10px',
          overflow: 'hidden',
          border: '1px solid rgba(0, 217, 198, 0.35)',
          boxShadow: '0 12px 40px -8px rgba(0, 0, 0, 0.5), 0 0 24px rgba(0, 217, 198, 0.12)',
          background: 'linear-gradient(135deg, rgba(8, 28, 26, 0.95) 0%, rgba(4, 16, 15, 0.9) 100%)',
        }}
      >
        {/* Dekorative Koordinaten-/Grundriss-Hintergrundebene */}
        <img
          src="/assets/unternehmen/location-grid-backdrop.webp"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.55,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* DOM-Inhaltsebene über dem Backdrop */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            backdropFilter: 'blur(4px)',
          }}
        >
          {/* Top Telemetrie-Bar */}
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
                HEADQUARTERS LEIPZIG · CAMPUS AUGUSTUSPLATZ
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                color: 'var(--color-text-muted)',
                fontFamily: 'monospace',
                background: 'rgba(0, 217, 198, 0.08)',
                border: '1px solid rgba(0, 217, 198, 0.2)',
                padding: '2px 8px',
                borderRadius: '4px',
              }}
            >
              <Compass size={12} color="#00D9C6" />
              <span>51.3397° N · 12.3811° E</span>
            </div>
          </div>

          {/* Hero Address */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '10px',
                background: 'rgba(0, 217, 198, 0.12)',
                border: '1px solid rgba(0, 217, 198, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#00D9C6',
                boxShadow: '0 0 16px rgba(0, 217, 198, 0.25)',
                flexShrink: 0,
              }}
            >
              <Building size={24} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <h3
                style={{
                  margin: 0,
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  fontFamily: 'var(--font-display, sans-serif)',
                  letterSpacing: '-0.01em',
                }}
              >
                {STANDORT.address}
              </h3>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#C6D5D3' }}>
                Zentraler Firmensitz im Stadtzentrum Leipzig mit Anbindung an alle ICE- und Nahverkehrsnetze.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 6 STRUKTURIERTE TECHNISCHE DATEN-PANELS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#00D9C6', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Vertrags- & Mietparameter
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
              Standortdetails & Liegenschaftsdaten
            </h3>
          </div>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
            6 KENNDATENSÄTZE
          </span>
        </div>

        <div
          className="unternehmen-v2-details-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {STANDORT.details.map(([key, val]) => {
            const Icon = DETAIL_ICONS[key] || Building;
            const tag = DETAIL_TAGS[key] || 'STANDARD';

            return (
              <div
                key={key}
                className="unternehmen-v2-detail-card"
                style={{
                  background: 'linear-gradient(180deg, rgba(7, 24, 22, 0.85) 0%, rgba(4, 16, 15, 0.9) 100%)',
                  border: '1px solid rgba(0, 217, 198, 0.22)',
                  boxShadow: '0 6px 24px -4px rgba(0, 0, 0, 0.4), 0 0 12px rgba(0, 217, 198, 0.06)',
                  borderRadius: '8px',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  position: 'relative',
                  backdropFilter: 'blur(8px)',
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                }}
              >
                {/* Top: Icon & Tag */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '6px',
                      background: 'rgba(0, 217, 198, 0.08)',
                      border: '1px solid rgba(0, 217, 198, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#00D9C6',
                    }}
                  >
                    <Icon size={17} />
                  </div>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      color: '#7CEFE6',
                      background: 'rgba(0, 217, 198, 0.08)',
                      border: '1px solid rgba(0, 217, 198, 0.2)',
                      padding: '2px 7px',
                      borderRadius: '4px',
                      fontFamily: 'monospace',
                    }}
                  >
                    {tag}
                  </span>
                </div>

                {/* Key */}
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {key}
                </div>

                {/* Value */}
                <div
                  style={{
                    fontSize: '13.5px',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    lineHeight: 1.5,
                  }}
                >
                  {val}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
