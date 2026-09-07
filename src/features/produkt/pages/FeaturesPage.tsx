import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { FUNKTION } from '@/domain/produktData';
import { ChevronRight } from 'lucide-react';

function SmartLeadCaptureVisual() {
  return (
    <svg viewBox="0 0 280 170" fill="none" style={{ width: '100%', maxWidth: '280px', height: 'auto', flexShrink: 0 }} aria-hidden="true">
      <defs>
        <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E332B" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#051713" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Grid Floor */}
      <g stroke="rgba(0, 217, 198, 0.1)" strokeWidth="0.8">
        <line x1="20" y1="140" x2="260" y2="140" />
        <line x1="40" y1="155" x2="240" y2="155" />
        <line x1="60" y1="130" x2="20" y2="160" />
        <line x1="120" y1="130" x2="80" y2="160" />
        <line x1="180" y1="130" x2="140" y2="160" />
        <line x1="240" y1="130" x2="200" y2="160" />
      </g>

      {/* 3 Source Icons on Left */}
      <g>
        {/* Globe Source */}
        <rect x="25" y="24" width="30" height="30" rx="7" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <circle cx="40" cy="39" r="7" stroke="#00D9C6" strokeWidth="1.2" fill="none" />
        <line x1="33" y1="39" x2="47" y2="39" stroke="#00D9C6" strokeWidth="1" />
        <ellipse cx="40" cy="39" rx="3.5" ry="7" stroke="#00D9C6" strokeWidth="1" fill="none" />

        {/* Mail Source */}
        <rect x="25" y="66" width="30" height="30" rx="7" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <rect x="31" y="73" width="18" height="14" rx="2" stroke="#00D9C6" strokeWidth="1.2" fill="none" />
        <path d="M 32,74 L 40,81 L 48,74" stroke="#00D9C6" strokeWidth="1.2" fill="none" />

        {/* LinkedIn / Social Source */}
        <rect x="25" y="108" width="30" height="30" rx="7" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="34" y="128" fill="#00D9C6" fontSize="13" fontWeight="bold" fontFamily="monospace">in</text>
      </g>

      {/* Curved Cyan Connecting Traces */}
      <path d="M 58,39 C 110,39 125,75 160,80" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#cyanGlow)" />
      <path d="M 58,81 C 105,81 120,85 160,88" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#cyanGlow)" />
      <path d="M 58,123 C 110,123 125,98 160,96" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#cyanGlow)" />

      {/* Central 3D Glass Pedestal & Screen */}
      <g transform="translate(155, 30)">
        {/* Isometric Base Plate */}
        <polygon points="15,120 75,100 115,120 55,140" fill="url(#pedestalGrad)" stroke="#00D9C6" strokeWidth="1.2" />
        <polygon points="15,120 55,140 55,148 15,128" fill="#04120F" stroke="#00D9C6" strokeWidth="0.8" />
        <polygon points="115,120 55,140 55,148 115,128" fill="#061A15" stroke="#00D9C6" strokeWidth="0.8" />

        {/* Glass Standing Screen */}
        <polygon points="25,25 85,5 85,95 25,115" fill="rgba(0, 217, 198, 0.08)" stroke="#00D9C6" strokeWidth="1.5" filter="url(#cyanGlow)" />
        <polygon points="25,25 29,23 29,113 25,115" fill="rgba(124, 239, 230, 0.3)" />

        {/* User Avatar & Label */}
        <circle cx="55" cy="50" r="14" stroke="#00D9C6" strokeWidth="1.5" fill="rgba(0, 217, 198, 0.15)" />
        <circle cx="55" cy="46" r="5" fill="#00D9C6" />
        <path d="M 46,58 C 46,53 50,51 55,51 C 60,51 64,53 64,58" stroke="#00D9C6" strokeWidth="1.5" fill="none" />
        <text x="36" y="80" fill="#E6FFFA" fontSize="12" fontWeight="700" fontFamily="var(--font-display)">Leads</text>
      </g>
    </svg>
  );
}

function KiScoringVisual() {
  return (
    <svg viewBox="0 0 280 170" fill="none" style={{ width: '100%', maxWidth: '280px', height: 'auto', flexShrink: 0 }} aria-hidden="true">
      <defs>
        <filter id="scoreGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="scoreBarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00D9C6" />
          <stop offset="100%" stopColor="#7CEFE6" />
        </linearGradient>
      </defs>

      {/* Grid Floor */}
      <g stroke="rgba(0, 217, 198, 0.1)" strokeWidth="0.8">
        <line x1="20" y1="145" x2="260" y2="145" />
        <line x1="40" y1="158" x2="240" y2="158" />
        <line x1="60" y1="135" x2="20" y2="165" />
        <line x1="120" y1="135" x2="80" y2="165" />
        <line x1="180" y1="135" x2="140" y2="165" />
        <line x1="240" y1="135" x2="200" y2="165" />
      </g>

      {/* 3D Glass Pedestal on Left */}
      <g transform="translate(25, 25)">
        <polygon points="10,120 70,100 110,120 50,140" fill="rgba(8, 28, 23, 0.95)" stroke="#00D9C6" strokeWidth="1.2" />
        <polygon points="10,120 50,140 50,148 10,128" fill="#04120F" stroke="#00D9C6" strokeWidth="0.8" />
        <polygon points="110,120 50,140 50,148 110,128" fill="#061A15" stroke="#00D9C6" strokeWidth="0.8" />

        {/* Display Screen */}
        <polygon points="20,20 80,5 80,100 20,115" fill="rgba(0, 217, 198, 0.08)" stroke="#00D9C6" strokeWidth="1.5" filter="url(#scoreGlow)" />
        <text x="28" y="42" fill="#A7B0BA" fontSize="9" fontWeight="600">Lead Score</text>
        <text x="32" y="74" fill="#00D9C6" fontSize="28" fontWeight="800" fontFamily="var(--font-display)">87</text>

        {/* Progress Bar */}
        <rect x="28" y="85" width="46" height="5" rx="2.5" fill="rgba(255, 255, 255, 0.1)" />
        <rect x="28" y="85" width="40" height="5" rx="2.5" fill="url(#scoreBarGrad)" filter="url(#scoreGlow)" />
      </g>

      {/* Curved Cyan Connecting Traces */}
      <path d="M 115,65 C 145,65 155,38 185,38" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#scoreGlow)" />
      <path d="M 115,85 C 145,85 155,85 185,85" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#scoreGlow)" />
      <path d="M 115,105 C 145,105 155,130 185,130" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#scoreGlow)" />

      {/* 3 Criteria Nodes on Right */}
      <g>
        <rect x="185" y="24" width="82" height="26" rx="6" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="195" y="41" fill="#E6FFFA" fontSize="10.5" fontWeight="600">Firmografie</text>

        <rect x="185" y="72" width="82" height="26" rx="6" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="195" y="89" fill="#E6FFFA" fontSize="10.5" fontWeight="600">ICP-Fit</text>

        <rect x="185" y="118" width="82" height="26" rx="6" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="195" y="135" fill="#E6FFFA" fontSize="10.5" fontWeight="600">Verhalten</text>
      </g>
    </svg>
  );
}

function NurturingVisual() {
  return (
    <svg viewBox="0 0 280 170" fill="none" style={{ width: '100%', maxWidth: '280px', height: 'auto', flexShrink: 0 }} aria-hidden="true">
      <defs>
        <filter id="nurtureGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Grid Floor */}
      <g stroke="rgba(0, 217, 198, 0.1)" strokeWidth="0.8">
        <line x1="20" y1="145" x2="260" y2="145" />
        <line x1="40" y1="158" x2="240" y2="158" />
        <line x1="60" y1="135" x2="20" y2="165" />
        <line x1="120" y1="135" x2="80" y2="165" />
        <line x1="180" y1="135" x2="140" y2="165" />
        <line x1="240" y1="135" x2="200" y2="165" />
      </g>

      {/* 3D Glass Pedestal on Left */}
      <g transform="translate(25, 25)">
        <polygon points="10,120 70,100 110,120 50,140" fill="rgba(8, 28, 23, 0.95)" stroke="#00D9C6" strokeWidth="1.2" />
        <polygon points="10,120 50,140 50,148 10,128" fill="#04120F" stroke="#00D9C6" strokeWidth="0.8" />
        <polygon points="110,120 50,140 50,148 110,128" fill="#061A15" stroke="#00D9C6" strokeWidth="0.8" />

        {/* Display Screen */}
        <polygon points="20,20 80,5 80,100 20,115" fill="rgba(0, 217, 198, 0.08)" stroke="#00D9C6" strokeWidth="1.5" filter="url(#nurtureGlow)" />
        {/* Envelope Icon */}
        <rect x="33" y="45" width="34" height="24" rx="4" stroke="#00D9C6" strokeWidth="1.6" fill="none" />
        <path d="M 35,47 L 50,60 L 65,47" stroke="#00D9C6" strokeWidth="1.6" fill="none" />
      </g>

      {/* Curved Cyan Branching Lines */}
      <path d="M 115,65 C 140,65 150,38 175,38" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#nurtureGlow)" />
      <path d="M 115,85 C 140,85 150,85 175,85" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#nurtureGlow)" />
      <path d="M 115,105 C 140,105 150,130 175,130" stroke="#00D9C6" strokeWidth="1.8" fill="none" filter="url(#nurtureGlow)" />

      {/* 3 Sequence Step Pills */}
      <g>
        <rect x="175" y="24" width="92" height="26" rx="6" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="187" y="41" fill="#E6FFFA" fontSize="10.5" fontWeight="600">1. E-Mail</text>

        <rect x="175" y="72" width="92" height="26" rx="6" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="187" y="89" fill="#E6FFFA" fontSize="10.5" fontWeight="600">2. Follow-up</text>

        <rect x="175" y="118" width="92" height="26" rx="6" fill="rgba(8, 28, 23, 0.9)" stroke="#00D9C6" strokeWidth="1.2" />
        <text x="187" y="135" fill="#E6FFFA" fontSize="10.5" fontWeight="600">3. Nurturing</text>
      </g>
    </svg>
  );
}

function PipelineCockpitVisual() {
  const stages = [
    { name: 'New', count: 12, color: '#00D9C6' },
    { name: 'MQL', count: 8, color: '#00D9C6' },
    { name: 'SQL', count: 6, color: '#7CEFE6' },
    { name: 'Hot', count: 4, color: '#FF7A3D' },
    { name: 'Won', count: 10, color: '#00D9C6' },
    { name: 'Lost', count: 3, color: '#A7B0BA' },
  ];

  return (
    <svg viewBox="0 0 280 170" fill="none" style={{ width: '100%', maxWidth: '280px', height: 'auto', flexShrink: 0 }} aria-hidden="true">
      <defs>
        <filter id="kanbanGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Grid Floor */}
      <g stroke="rgba(0, 217, 198, 0.1)" strokeWidth="0.8">
        <line x1="20" y1="150" x2="260" y2="150" />
        <line x1="40" y1="162" x2="240" y2="162" />
      </g>

      {/* Pedestal Base */}
      <polygon points="20,138 140,122 260,138 140,154" fill="rgba(8, 28, 23, 0.95)" stroke="#00D9C6" strokeWidth="1.2" />

      {/* 6 Kanban Columns */}
      <g transform="translate(20, 20)">
        {stages.map((st, i) => {
          const x = i * 40;
          return (
            <g key={st.name} transform={`translate(${x}, 0)`}>
              {/* Column Card Background */}
              <rect x="3" y="10" width="34" height="110" rx="4" fill="rgba(8, 28, 23, 0.85)" stroke={st.color} strokeWidth="1" opacity="0.85" />
              {/* Stage Header */}
              <text x="20" y="24" fill={st.color} fontSize="9" fontWeight="700" textAnchor="middle">{st.name}</text>
              <text x="20" y="37" fill="#FFFFFF" fontSize="10.5" fontWeight="800" textAnchor="middle">{st.count}</text>

              {/* Stacked Mini Deals */}
              <rect x="7" y="44" width="26" height="5" rx="2" fill={st.color} opacity="0.8" />
              <rect x="7" y="53" width="26" height="5" rx="2" fill={st.color} opacity="0.6" />
              <rect x="7" y="62" width="26" height="5" rx="2" fill={st.color} opacity="0.4" />
              <rect x="7" y="71" width="26" height="5" rx="2" fill={st.color} opacity="0.25" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function FeaturesPage() {
  const visuals = [
    <SmartLeadCaptureVisual key="vis-0" />,
    <KiScoringVisual key="vis-1" />,
    <NurturingVisual key="vis-2" />,
    <PipelineCockpitVisual key="vis-3" />,
  ];

  return (
    <div className="product-v2-container" data-testid="product-features-grid">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Produkt"
        title={FUNKTION.title}
        description="Die Kernmodule der LeadPilot Plattform."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">Kernmodule</Badge>
            <Badge variant="mint">{FUNKTION.modules.length} Module</Badge>
          </div>
        }
      />

      {/* 4 Feature-Module im Cyberpunk-Fintech Grid (2x2) */}
      <div className="product-v2-features-grid">
        {FUNKTION.modules.map((m, idx) => {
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
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 'var(--space-4)',
                  flexWrap: 'wrap',
                }}
              >
                {/* Linke Seite: Fachliche Daten aus FUNKTION */}
                <div style={{ flex: '1 1 200px', minWidth: '180px' }}>
                  <h3 style={{ margin: '0 0 var(--space-2)', fontFamily: 'var(--font-display)', fontSize: '20px', color: 'var(--color-text)' }}>
                    {m.name}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '13.5px', lineHeight: 1.55 }}>
                    {m.desc}
                  </p>
                </div>

                {/* Rechte Seite: Räumliches Cyberpunk-Modulvisual mit Cyan-Verbindungen */}
                <div style={{ flex: '0 1 280px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {visuals[idx]}
                </div>
              </div>

              {/* Mehr erfahren Button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-primary)', fontSize: '13px', fontWeight: 600, cursor: 'pointer', marginTop: 'var(--space-2)' }}>
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: '1.5px solid var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronRight size={14} />
                </div>
                <span>Mehr erfahren</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
