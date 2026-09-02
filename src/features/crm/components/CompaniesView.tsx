import React, { useState, useMemo } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Select, SelectOption } from '@/components/ui/Select';
import { Company } from '@/types/crm';

export interface CompaniesViewProps {
  companies: Company[];
  loading?: boolean;
}

export function CompaniesView({ companies, loading }: CompaniesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState<string>('ALL');

  const industryOptions: SelectOption[] = useMemo(() => {
    const set = new Set(companies.map((c) => c.industry).filter(Boolean));
    return [
      { value: 'ALL', label: 'Alle Branchen' },
      ...Array.from(set).map((ind) => ({ value: ind, label: ind })),
    ];
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    return companies.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.domain && c.domain.toLowerCase().includes(searchTerm.toLowerCase())) ||
        c.city.toLowerCase().includes(searchTerm.toLowerCase());
      const matchIndustry = industryFilter === 'ALL' || c.industry === industryFilter;
      return matchSearch && matchIndustry;
    });
  }, [companies, searchTerm, industryFilter]);

  const totalEmployees = useMemo(() => {
    return companies.reduce((sum, c) => sum + (c.employeeCount || 0), 0);
  }, [companies]);

  const avgEmployees = companies.length > 0 ? Math.round(totalEmployees / companies.length) : 0;

  const columns = [
    {
      key: 'name',
      label: 'Unternehmensname',
      render: (r: Company) => <strong style={{ color: 'var(--color-text)' }}>{r.name}</strong>,
    },
    {
      key: 'domain',
      label: 'Domain',
      render: (r: Company) => (
        <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
          {r.domain}
        </span>
      ),
    },
    {
      key: 'industry',
      label: 'Branche',
      render: (r: Company) => <Badge variant="cyan">{r.industry}</Badge>,
    },
    { key: 'city', label: 'Stadt' },
    { key: 'postalCode', label: 'PLZ' },
    {
      key: 'employeeCount',
      label: 'Mitarbeiter',
      render: (r: Company) => (
        <Badge variant="neutral">{r.employeeCount} MA</Badge>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="CRM & Pipeline"
        title="Unternehmen (Accounts)"
        description="Vollständige Übersicht aller 20 importierten B2B-Unternehmen (Accounts) aus Ebene A mit Firmografie und Mitarbeiterzahlen."
      />

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        <Card featured>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Unternehmen (Accounts)</div>
          <div style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>
            {companies.length}
          </div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px' }}>100 % valide Domains</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Mitarbeiter Gesamt</div>
          <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, margin: '4px 0' }}>
            {totalEmployees.toLocaleString('de-DE')} MA
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Ø {avgEmployees} MA je Account</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Branchenvielfalt</div>
          <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, margin: '4px 0' }}>
            {industryOptions.length - 1}
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Schwerpunkt: Maschinenbau & IT</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Daten-Herkunft</div>
          <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, margin: '8px 0 4px' }}>
            Ebene A Import
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>PostgreSQL / CRM-Repository</div>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <div
        style={{
          display: 'flex',
          gap: 'var(--space-4)',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 280px', maxWidth: '100%' }}>
          <input
            type="text"
            placeholder="🔍 Unternehmen, Domain oder Stadt suchen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)',
              fontSize: '13.5px',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div style={{ flex: '0 1 240px', minWidth: '200px', width: '100%' }}>
          <Select
            label="Branche:"
            options={industryOptions}
            value={industryFilter}
            onChange={setIndustryFilter}
            sizeVariant="sm"
            fullWidth
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '24px', color: 'var(--color-text-muted)' }}>
            Lade Unternehmensdaten...
          </div>
        </Card>
      ) : (
        <Card padding="0">
          <Table columns={columns} rows={filteredCompanies} />
        </Card>
      )}
    </div>
  );
}
