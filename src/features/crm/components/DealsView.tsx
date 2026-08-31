import React, { useState, useMemo } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { ImportedFunnelDeal } from '@/types/crm';

export interface DealsViewProps {
  deals: ImportedFunnelDeal[];
  loading?: boolean;
}

export function DealsView({ deals, loading }: DealsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('ALL');

  const stages = useMemo(() => {
    const set = new Set(deals.map((d) => d.stage).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [deals]);

  const filteredDeals = useMemo(() => {
    return deals.filter((d) => {
      const matchSearch =
        d.dealName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.pipeline.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStage = stageFilter === 'ALL' || d.stage === stageFilter;
      return matchSearch && matchStage;
    });
  }, [deals, searchTerm, stageFilter]);

  const totalVolume = useMemo(() => {
    return deals.reduce((sum, d) => sum + (d.amount || 0), 0);
  }, [deals]);

  const wonDeals = useMemo(() => {
    return deals.filter((d) => d.stage.toLowerCase().includes('gewonnen'));
  }, [deals]);

  const wonVolume = useMemo(() => {
    return wonDeals.reduce((sum, d) => sum + (d.amount || 0), 0);
  }, [wonDeals]);

  const openDeals = useMemo(() => {
    return deals.filter(
      (d) =>
        !d.stage.toLowerCase().includes('gewonnen') &&
        !d.stage.toLowerCase().includes('verloren')
    );
  }, [deals]);

  const openVolume = useMemo(() => {
    return openDeals.reduce((sum, d) => sum + (d.amount || 0), 0);
  }, [openDeals]);

  const columns = [
    {
      key: 'dealName',
      label: 'Deal Name',
      render: (r: ImportedFunnelDeal) => <strong style={{ color: 'var(--color-text)' }}>{r.dealName}</strong>,
    },
    {
      key: 'stage',
      label: 'Deal Stage',
      render: (r: ImportedFunnelDeal) => (
        <Badge
          variant={
            r.stage.includes('gewonnen')
              ? 'cyan'
              : r.stage.includes('verloren')
              ? 'neutral'
              : 'orange'
          }
        >
          {r.stage}
        </Badge>
      ),
    },
    {
      key: 'amount',
      label: 'Deal-Volumen (€)',
      render: (r: ImportedFunnelDeal) => (
        <strong
          style={{
            color: r.stage.includes('gewonnen')
              ? 'var(--color-primary)'
              : r.stage.includes('verloren')
              ? 'var(--color-text-muted)'
              : 'var(--color-accent)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {r.amount.toLocaleString('de-DE')} €
        </strong>
      ),
    },
    {
      key: 'closeDate',
      label: 'Abschlussdatum',
      render: (r: ImportedFunnelDeal) => (
        <span style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>{r.closeDate}</span>
      ),
    },
    {
      key: 'pipeline',
      label: 'Pipeline',
      render: (r: ImportedFunnelDeal) => (
        <Badge variant="neutral">{r.pipeline}</Badge>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="CRM & Pipeline"
        title="Deal Pipeline"
        description="Pipeline-Übersicht aller 40 historisch importierten Funnel Deals aus Ebene A mit Volumen, Stage und Abschlussdatum."
      />

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        <Card featured>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Funnel Deals Gesamt</div>
          <div style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>
            {deals.length}
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Importierter Funnel-Bestand</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Pipeline-Gesamtvolumen</div>
          <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, margin: '4px 0' }}>
            {totalVolume.toLocaleString('de-DE')} €
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Ø {(totalVolume / (deals.length || 1)).toLocaleString('de-DE', { maximumFractionDigits: 0 })} € je Deal</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Gewonnene Deals</div>
          <div style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>
            {wonDeals.length} <span style={{ fontSize: '15px', color: 'var(--color-text-muted)' }}>({wonVolume.toLocaleString('de-DE')} €)</span>
          </div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px' }}>Closed-Won Pipeline</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Offene Pipeline</div>
          <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>
            {openDeals.length} <span style={{ fontSize: '15px', color: 'var(--color-text-muted)' }}>({openVolume.toLocaleString('de-DE')} €)</span>
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>In Qualifizierung / Verhandlung</div>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', justifyContent: 'space-between' }}>
        <input
          type="text"
          placeholder="🔍 Deal Name oder Pipeline suchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            maxWidth: '380px',
            padding: '8px 14px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text)',
            fontSize: '13.5px',
            outline: 'none',
          }}
        />

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12.5px', color: 'var(--color-text-muted)' }}>Stage:</span>
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            {stages.map((st) => (
              <option key={st} value={st}>
                {st === 'ALL' ? 'Alle Stages' : st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '24px', color: 'var(--color-text-muted)' }}>
            Lade Deal Pipeline...
          </div>
        </Card>
      ) : (
        <Card padding="0">
          <Table columns={columns} rows={filteredDeals} />
        </Card>
      )}
    </div>
  );
}
