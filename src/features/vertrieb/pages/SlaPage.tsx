import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SLA } from '@/domain/vertriebData';

export function SlaPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="SLA Marketing & Sales" description={SLA.handoff.title} />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Service Level Agreement</Badge>
          <Badge variant="neutral">Lead-Handoff Matrix</Badge>
        </div>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                <th scope="col" style={{ width: '35%' }}>{SLA.handoff.headers[0]}</th>
                <th scope="col">{SLA.handoff.headers[1]}</th>
              </tr>
            </thead>
            <tbody>
              {SLA.handoff.rows.map((r: string[], idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{r[0]}</td>
                  <td style={{ color: 'var(--color-text)' }}>{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {SLA.handoff.rows.map((r: string[], idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-title" style={{ color: 'var(--color-primary)' }}>
                {r[0]}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--color-text)', lineHeight: 1.4 }}>
                {r[1]}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="fachbereiche-v2-grid-2">
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-primary)' }}>
          <h4 style={{ margin: '0 0 10px', color: 'var(--color-primary)', fontSize: '16px' }}>Marketing Pflichten</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {SLA.marketing.map((m, i) => <li key={i}>{m}</li>)}
          </ul>
        </Card>
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-accent)' }}>
          <h4 style={{ margin: '0 0 10px', color: 'var(--color-accent)', fontSize: '16px' }}>Sales Pflichten</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {SLA.sales.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
