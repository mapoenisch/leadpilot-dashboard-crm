import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { BILANZ } from '@/domain/finanzenData';

export function BalanceSheetPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Finanzen" title="Bilanz 2025" description="Aktiva und Passiva der LeadPilot GmbH." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Bilanz 31.12.2025</Badge>
          <Badge variant="neutral">HGB Jahresabschluss</Badge>
        </div>
      </div>

      <div className="fachbereiche-v2-grid-2">
        {/* AKTIVA */}
        <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, color: 'var(--color-primary)', fontSize: '16px', fontFamily: 'var(--font-display)' }}>AKTIVA</h3>
            <Badge variant="cyan">Mittelverwendung</Badge>
          </div>

          <div className="fachbereiche-v2-desktop-table">
            <table className="fachbereiche-v2-table">
              <thead>
                <tr>
                  <th scope="col">Position</th>
                  <th scope="col" style={{ textAlign: 'right' }}>Betrag</th>
                </tr>
              </thead>
              <tbody>
                {BILANZ.aktiva.map((r: string[], idx: number) => {
                  const isTotal = r[0].toLowerCase().includes('gesamt') || r[0].toLowerCase().includes('summe');
                  return (
                    <tr key={idx} style={isTotal ? { background: 'rgba(0, 217, 198, 0.05)', fontWeight: 700 } : {}}>
                      <td style={{ color: isTotal ? 'var(--color-primary)' : 'var(--color-text)' }}>{r[0]}</td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: isTotal ? 700 : 500 }}>{r[1]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
            {BILANZ.aktiva.map((r: string[], idx: number) => {
              const isTotal = r[0].toLowerCase().includes('gesamt') || r[0].toLowerCase().includes('summe');
              return (
                <div key={idx} className="fachbereiche-v2-mobile-card" style={isTotal ? { border: '1px solid var(--color-primary)' } : {}}>
                  <div className="fachbereiche-v2-mobile-card-row">
                    <span className="fachbereiche-v2-mobile-card-label" style={{ color: isTotal ? 'var(--color-primary)' : 'inherit', fontWeight: isTotal ? 700 : 500 }}>
                      {r[0]}:
                    </span>
                    <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)', fontWeight: isTotal ? 700 : 600, color: isTotal ? 'var(--color-primary)' : 'inherit' }}>
                      {r[1]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* PASSIVA */}
        <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, color: 'var(--color-accent)', fontSize: '16px', fontFamily: 'var(--font-display)' }}>PASSIVA</h3>
            <Badge variant="neutral">Mittelherkunft</Badge>
          </div>

          <div className="fachbereiche-v2-desktop-table">
            <table className="fachbereiche-v2-table">
              <thead>
                <tr>
                  <th scope="col">Position</th>
                  <th scope="col" style={{ textAlign: 'right' }}>Betrag</th>
                </tr>
              </thead>
              <tbody>
                {BILANZ.passiva.map((r: string[], idx: number) => {
                  const isTotal = r[0].toLowerCase().includes('gesamt') || r[0].toLowerCase().includes('summe');
                  return (
                    <tr key={idx} style={isTotal ? { background: 'rgba(255, 122, 61, 0.05)', fontWeight: 700 } : {}}>
                      <td style={{ color: isTotal ? 'var(--color-accent)' : 'var(--color-text)' }}>{r[0]}</td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: isTotal ? 700 : 500 }}>{r[1]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
            {BILANZ.passiva.map((r: string[], idx: number) => {
              const isTotal = r[0].toLowerCase().includes('gesamt') || r[0].toLowerCase().includes('summe');
              return (
                <div key={idx} className="fachbereiche-v2-mobile-card" style={isTotal ? { border: '1px solid var(--color-accent)' } : {}}>
                  <div className="fachbereiche-v2-mobile-card-row">
                    <span className="fachbereiche-v2-mobile-card-label" style={{ color: isTotal ? 'var(--color-accent)' : 'inherit', fontWeight: isTotal ? 700 : 500 }}>
                      {r[0]}:
                    </span>
                    <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)', fontWeight: isTotal ? 700 : 600, color: isTotal ? 'var(--color-accent)' : 'inherit' }}>
                      {r[1]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
