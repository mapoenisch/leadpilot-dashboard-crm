import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { Tabs } from '../../components/ui/Tabs';
import { Alert } from '../../components/ui/Alert';
import { LeadStatus } from '../../types/simulation';

export function LiveDashboardView() {
  const { state, leads, deals, events, start, pause, resetSimulation } = useSimulation();
  const [activeTab, setActiveTab] = useState('leads');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const metrics = state.metrics ?? {
    liveLeads: leads.length,
    liveMQLs: leads.filter((l) => l.status === 'MQL').length,
    liveSQLs: leads.filter((l) => l.status === 'SQL').length,
    liveHotLeads: leads.filter((l) => l.status === 'Hot').length,
    liveOpportunities: leads.filter((l) => l.status === 'SQL' || l.status === 'Hot').length,
    livePipelineValue: leads.filter((l) => l.status !== 'Won' && l.status !== 'Lost').reduce((acc, l) => acc + (l.estimatedValue || 0), 0),
    liveWonDeals: deals.length,
    liveLostDeals: leads.filter((l) => l.status === 'Lost').length,
    liveCustomers: 66 + deals.length,
    liveMRR: 34320 + deals.reduce((sum, d) => sum + d.mrr, 0),
    liveARR: 411840 + deals.reduce((sum, d) => sum + d.arr, 0),
    conversionRate: 67,
  };

  const filteredLeads = leads.filter((l) => {
    if (statusFilter === 'ALL') return true;
    return l.status === statusFilter;
  });

  const getStatusBadgeVariant = (status: LeadStatus): 'cyan' | 'orange' | 'mint' | 'neutral' => {
    switch (status) {
      case 'Hot':
      case 'Won':
        return 'cyan';
      case 'SQL':
      case 'MQL':
        return 'orange';
      case 'New':
        return 'mint';
      default:
        return 'neutral';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Top Banner explaining Ebene B */}
      <Card
        style={{
          background: 'linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(13,17,23,0.95) 100%)',
          border: '1px solid var(--color-primary-soft)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: '6px' }}>
              <Badge variant="cyan">EBENE B · ECHTZEIT-SIMULATION</Badge>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>
                Simulationszeit: Tick #{state.tickCount} ({state.lastTickTimestamp})
              </span>
            </div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--color-text)' }}>
              Operative Live-Unternehmensentwicklung
            </h2>
            <p style={{ margin: '6px 0 0 0', color: 'var(--color-text-muted)', fontSize: '13.5px', maxWidth: '800px' }}>
              Diese Ansicht stellt die <strong>laufende operative Unternehmenssimulation (Ebene B)</strong> dar. Sämtliche Kontakte,
              Leads, Statusänderungen, Pipeline-Werte und Abschlüsse entstehen dynamisch im Arbeitsspeicher und basieren auf den
              <strong> historischen Unternehmensdaten 2025 (Ebene A: 411.840 € ARR, 66 Kunden)</strong>, die strikt unveränderlich bleiben.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <Button
              variant={state.isRunning ? 'secondary' : 'primary'}
              onClick={() => (state.isRunning ? pause() : start())}
              iconLeft={<Icon name={state.isRunning ? 'pause' : 'play'} size={16} />}
            >
              {state.isRunning ? 'Simulation Pausieren' : 'Simulation Starten'}
            </Button>
            <Button variant="secondary" onClick={resetSimulation} iconLeft={<Icon name="refreshCw" size={14} />}>
              Zurücksetzen
            </Button>
          </div>
        </div>
      </Card>

      {/* Live Executive KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
        <Card featured={true}>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live ARR (Simuliert)
          </div>
          <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--color-accent)', margin: '4px 0' }}>
            {metrics.liveARR.toLocaleString('de-DE')} €
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Icon name="trendingUp" size={14} />
            <span>Historischer Basis-ARR: 411.840 € (+{(metrics.liveARR - 411840).toLocaleString('de-DE')} €)</span>
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live MRR
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text)', margin: '4px 0' }}>
            {metrics.liveMRR.toLocaleString('de-DE')} €
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Basis-MRR: 34.320 €</div>
        </Card>

        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live Kundenanzahl
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text)', margin: '4px 0' }}>
            {metrics.liveCustomers} Kunden
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Basis 2025: 66 · Neu simuliert: +{deals.length}</div>
        </Card>

        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live Pipeline Value
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-primary)', margin: '4px 0' }}>
            {metrics.livePipelineValue.toLocaleString('de-DE')} €
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Active Opportunities & Leads</div>
        </Card>

        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live Lead Conversion
          </div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text)', margin: '4px 0' }}>
            {metrics.conversionRate}%
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>Win-Rate operativer Deals</div>
        </Card>
      </div>

      {/* Main Tabs Navigation */}
      <Tabs
        items={[
          { id: 'leads', label: 'Live Lead Pipeline', count: leads.length },
          { id: 'deals', label: 'Live Won Deals', count: deals.length },
          { id: 'events', label: 'Live Event Log & Ticker', count: events.length },
          { id: 'isolation', label: 'Daten-Isolation (Ebene A vs B)' },
        ]}
        activeId={activeTab}
        onChange={setActiveTab}
      />

      {/* TAB 1: Live Lead Pipeline */}
      {activeTab === 'leads' && (
        <Card padding="var(--space-5)">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--color-text)' }}>Simulierte Operative Leads (Ebene B)</h3>
              <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: 'var(--color-text-muted)' }}>
                Alle in Ebene B generierten Leads und deren automatischer Qualifizierungsfortschritt
              </p>
            </div>

            {/* Filter Buttons */}
            <div style={{ display: 'flex', gap: '6px', background: 'var(--color-bg-deep)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
              {['ALL', 'New', 'MQL', 'SQL', 'Hot', 'Won', 'Lost'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  style={{
                    background: statusFilter === st ? 'var(--color-surface)' : 'transparent',
                    color: statusFilter === st ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    padding: '4px 10px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {st === 'ALL' ? 'Alle' : st}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                  <th style={{ padding: '10px' }}>Unternehmen</th>
                  <th style={{ padding: '10px' }}>Kontaktperson</th>
                  <th style={{ padding: '10px' }}>Quelle</th>
                  <th style={{ padding: '10px' }}>ICP Score</th>
                  <th style={{ padding: '10px' }}>Status</th>
                  <th style={{ padding: '10px' }}>Geschätzter Wert</th>
                  <th style={{ padding: '10px' }}>Owner</th>
                  <th style={{ padding: '10px' }}>Erstellt</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                    <td style={{ padding: '10px', fontWeight: 600, color: 'var(--color-text)' }}>{lead.companyName}</td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)' }}>
                      <div>{lead.contactName}</div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>{lead.email}</div>
                    </td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)' }}>{lead.source}</td>
                    <td style={{ padding: '10px' }}>
                      <span
                        style={{
                          fontWeight: 700,
                          color: lead.score >= 80 ? 'var(--color-primary)' : lead.score >= 65 ? '#e5c07b' : 'var(--color-text-muted)',
                        }}
                      >
                        {lead.score} / 100
                      </span>
                    </td>
                    <td style={{ padding: '10px' }}>
                      <Badge variant={getStatusBadgeVariant(lead.status)}>{lead.status}</Badge>
                    </td>
                    <td style={{ padding: '10px', fontWeight: 600, color: 'var(--color-accent)' }}>
                      {lead.estimatedValue.toLocaleString('de-DE')} €/J.
                    </td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)' }}>{lead.owner}</td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)', fontSize: '11.5px' }}>Tick #{lead.createdAtTick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 2: Live Won Deals */}
      {activeTab === 'deals' && (
        <Card padding="var(--space-5)">
          <h3 style={{ margin: '0 0 var(--space-4) 0', fontSize: '16px', color: 'var(--color-text)' }}>
            Echtzeit-Gewonnene Deals (Simulations-Abschlüsse)
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                  <th style={{ padding: '10px' }}>Deal Name</th>
                  <th style={{ padding: '10px' }}>Kunde</th>
                  <th style={{ padding: '10px' }}>Gewähltes Paket</th>
                  <th style={{ padding: '10px' }}>Simulierter ARR</th>
                  <th style={{ padding: '10px' }}>Simulierter MRR</th>
                  <th style={{ padding: '10px' }}>Abschlussdatum</th>
                  <th style={{ padding: '10px' }}>Gewonnen bei</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((deal) => (
                  <tr key={deal.id} style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                    <td style={{ padding: '10px', fontWeight: 600, color: 'var(--color-primary)' }}>{deal.dealName}</td>
                    <td style={{ padding: '10px', color: 'var(--color-text)' }}>{deal.companyName}</td>
                    <td style={{ padding: '10px' }}>
                      <Badge variant="cyan">{deal.packageName}</Badge>
                    </td>
                    <td style={{ padding: '10px', fontWeight: 700, color: 'var(--color-accent)' }}>
                      {deal.arr.toLocaleString('de-DE')} €
                    </td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)' }}>{deal.mrr.toLocaleString('de-DE')} €</td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)' }}>{deal.closeDate}</td>
                    <td style={{ padding: '10px', color: 'var(--color-text-muted)' }}>Tick #{deal.wonAtTick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: Event Stream */}
      {activeTab === 'events' && (
        <Card padding="var(--space-5)">
          <h3 style={{ margin: '0 0 var(--space-4) 0', fontSize: '16px', color: 'var(--color-text)' }}>
            Simulations-Event Ticker & Aktivitätsstream
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {events.slice(0, 50).map((evt) => (
              <div
                key={evt.id}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-bg-deep)',
                  borderLeft: `3px solid ${
                    evt.type === 'DEAL_WON' ? 'var(--color-primary)' : evt.type === 'NEW_LEAD' ? '#e5c07b' : 'var(--color-border)'
                  }`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-3)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>Tick #{evt.tick}</span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)' }}>{evt.title}</span>
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--color-text-muted)' }}>{evt.details}</div>
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--color-text-dim)', whiteSpace: 'nowrap' }}>{evt.timestamp}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB 4: Data Layer Isolation Matrix */}
      {activeTab === 'isolation' && (
        <Card padding="var(--space-5)">
          <Alert variant="info" title="100% Technische Daten-Isolation Garantiert">
            Die Simulation verarbeitet ausschließlich Daten in Ebene B (In-Memory Simulation State). Ebene A (historische Unternehmens-
            und CRM-Stammdaten 2025 aus Faktenblatt v1.1) bleibt unter allen Bedingungen 100% unveränderlich.
          </Alert>

          <div style={{ overflowX: 'auto', marginTop: 'var(--space-4)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text)' }}>
                  <th style={{ padding: '12px' }}>Metrik / Datensatz</th>
                  <th style={{ padding: '12px', background: 'rgba(255,255,255,0.02)' }}>
                    Ebene A – Historisch 2025 (READ-ONLY)
                  </th>
                  <th style={{ padding: '12px', background: 'rgba(0,229,255,0.04)' }}>
                    Ebene B – Simulations-Live (MUTABLE)
                  </th>
                  <th style={{ padding: '12px' }}>Isolations-Status</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Jahresumsatz (ARR)</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>411.840 € (Faktenblatt v1.1)</td>
                  <td style={{ padding: '12px', fontWeight: 700, color: 'var(--color-accent)' }}>
                    {metrics.liveARR.toLocaleString('de-DE')} € (Live Sim)
                  </td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Strikt Getrennt</Badge>
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Monatsumsatz (MRR)</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>34.320 € (Faktenblatt v1.1)</td>
                  <td style={{ padding: '12px', fontWeight: 700, color: 'var(--color-text)' }}>
                    {metrics.liveMRR.toLocaleString('de-DE')} € (Live Sim)
                  </td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Strikt Getrennt</Badge>
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Zahlende Kunden</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>66 Kunden (Stand 31.12.2025)</td>
                  <td style={{ padding: '12px', fontWeight: 700, color: 'var(--color-text)' }}>
                    {metrics.liveCustomers} Kunden (Live Sim)
                  </td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Strikt Getrennt</Badge>
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Unternehmen (Accounts)</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>20 importierte Supabase-Accounts</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>Dyn. In-Memory Sim-Accounts</td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Read-Only DB</Badge>
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Kontakte</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>100 importierte Supabase-Kontakte</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>Dyn. In-Memory Sim-Kontakte</td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Read-Only DB</Badge>
                  </td>
                </tr>

                <tr style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Importierte Funnel Deals</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>40 importierte Funnel Deals</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>{deals.length} Live Won Deals</td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Read-Only DB</Badge>
                  </td>
                </tr>

                <tr>
                  <td style={{ padding: '12px', fontWeight: 600 }}>Content-Abschnitte (52x)</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>Geschäftsbericht, GuV, Bilanz etc.</td>
                  <td style={{ padding: '12px', color: 'var(--color-text-muted)' }}>Kein Zugriff durch Simulation</td>
                  <td style={{ padding: '12px' }}>
                    <Badge variant="cyan">Statischer Content</Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
