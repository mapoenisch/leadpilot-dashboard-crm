import React from 'react';
import { getTeamHrSnapshot } from '@/domain/executiveCockpitData';
import { Users, AlertCircle, ShieldAlert } from 'lucide-react';

export const TeamHrSnapshot: React.FC = () => {
  const { structure, metrics, bottlenecks } = getTeamHrSnapshot();

  return (
    <div
      data-testid="team-hr-snapshot"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '100%',
      }}
    >
      {/* Organigramm Struktur — Reines semantisches DOM mit V2-Tiefenwirkung */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          width: '100%',
        }}
      >
        {/* CEO Root Node */}
        <div
          style={{
            background: 'rgba(0, 217, 198, 0.08)',
            border: '1px solid rgba(0, 217, 198, 0.35)',
            boxShadow: '0 0 16px rgba(0, 217, 198, 0.15)',
            borderRadius: '6px',
            padding: '10px 16px',
            textAlign: 'center',
            maxWidth: '320px',
            width: '100%',
          }}
        >
          <div style={{ fontSize: '11px', color: '#00D9C6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {structure.root.role} · {structure.root.fte}
          </div>
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF', marginTop: '2px' }}>
            {structure.root.staffing}
          </div>
        </div>

        {/* Vertikale Verbindungslinie */}
        <div
          style={{
            width: '2px',
            height: '14px',
            background: 'linear-gradient(180deg, rgba(0, 217, 198, 0.4) 0%, rgba(0, 217, 198, 0.15) 100%)',
          }}
        />

        {/* 4 Fachbereiche Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '10px',
            width: '100%',
          }}
        >
          {structure.units.map((unit) => {
            const hasWarning = unit.staffing.includes('kritisch') || unit.staffing.includes('ausgereizt');
            const borderColor = hasWarning ? 'rgba(255, 122, 61, 0.28)' : 'rgba(0, 217, 198, 0.15)';
            const bgGlow = hasWarning ? 'rgba(255, 122, 61, 0.04)' : 'rgba(0, 217, 198, 0.03)';

            return (
              <div
                key={unit.role}
                style={{
                  background: bgGlow,
                  border: `1px solid ${borderColor}`,
                  borderRadius: '6px',
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '4px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#FFFFFF' }}>
                    {unit.role}
                  </span>
                  <span
                    style={{
                      fontSize: '10.5px',
                      fontWeight: 700,
                      color: hasWarning ? '#FF7A3D' : '#00D9C6',
                      background: hasWarning ? 'rgba(255, 122, 61, 0.12)' : 'rgba(0, 217, 198, 0.1)',
                      padding: '1px 5px',
                      borderRadius: '3px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {unit.fte}
                  </span>
                </div>
                <div style={{ fontSize: '10.5px', color: 'var(--color-text-muted)', lineHeight: 1.35 }}>
                  {unit.staffing}
                </div>
              </div>
            );
          })}
        </div>

        {/* Gesamtbestand Leiste */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            padding: '8px 12px',
            background: 'rgba(5, 18, 17, 0.6)',
            border: '1px solid rgba(0, 217, 198, 0.1)',
            borderRadius: '4px',
            marginTop: '2px',
          }}
        >
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={13} color="#00D9C6" />
            <span>{structure.total.role}: <strong style={{ color: '#FFFFFF' }}>{structure.total.fte}</strong></span>
          </span>
          <span style={{ fontSize: '11px', color: '#00D9C6', fontWeight: 600 }}>
            {structure.total.staffing}
          </span>
        </div>
      </div>

      {/* HR-Metriken & Engpässe Split */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '12px',
          borderTop: '1px solid rgba(0, 217, 198, 0.08)',
          paddingTop: '14px',
        }}
      >
        {/* Metriken */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Personal-Kennzahlen
          </div>
          {metrics.slice(2, 6).map((m) => (
            <div
              key={m.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '11.5px',
                padding: '4px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
              }}
            >
              <span style={{ color: 'var(--color-text-muted)' }}>{m.label}</span>
              <span style={{ fontWeight: 600, color: '#E2E8F0', textAlign: 'right' }}>{m.val}</span>
            </div>
          ))}
        </div>

        {/* Kritische Engpässe */}
        <div
          style={{
            background: 'rgba(255, 122, 61, 0.04)',
            border: '1px solid rgba(255, 122, 61, 0.2)',
            borderRadius: '6px',
            padding: '10px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#FF7A3D',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <ShieldAlert size={14} />
            <span>Kritische Personal-Engpässe</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {bottlenecks.slice(0, 3).map((b, idx) => (
              <li key={idx} style={{ fontSize: '11px', color: '#FFD4C2', lineHeight: 1.35 }}>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
