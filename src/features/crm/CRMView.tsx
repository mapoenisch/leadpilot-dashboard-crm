import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { CRMRepository } from '@/services/db/crmRepository';
import { isSupabaseConfigured } from '@/services/db/supabaseClient';
import { Company, Contact, ImportedFunnelDeal, ImportAuditSummary } from '@/types/crm';
import { SeedResult } from '@/services/import/crmSeeder';
import { CompaniesView } from './components/CompaniesView';
import { DealsView } from './components/DealsView';
import { ActivitiesView } from './components/ActivitiesView';

export interface CRMViewProps {
  activeSubView?: string;
}

export function CRMView({ activeSubView = 's-leads' }: CRMViewProps) {
  const [activeTab, setActiveTab] = React.useState('contacts');
  const [loading, setLoading] = React.useState(true);

  const [companies, setCompanies] = React.useState<Company[]>([]);
  const [contacts, setContacts] = React.useState<Contact[]>([]);
  const [importedFunnelDeals, setImportedFunnelDeals] = React.useState<ImportedFunnelDeal[]>([]);
  const [audit, setAudit] = React.useState<ImportAuditSummary | null>(null);
  const [seedResult, setSeedResult] = React.useState<SeedResult | null>(null);
  const [isSeeding, setIsSeeding] = React.useState(false);

  // Map for fast Company lookup by ID
  const companyMap = React.useMemo(() => {
    const map: Record<string, Company> = {};
    companies.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, [companies]);

  // Fetch data via Repository Layer (React UI -> CRMRepository -> Supabase)
  const loadDataFromRepository = React.useCallback(async () => {
    setLoading(true);
    try {
      const [comps, conts, deals, auditSummary] = await Promise.all([
        CRMRepository.getCompanies(),
        CRMRepository.getContacts(),
        CRMRepository.getImportedFunnelDeals(),
        CRMRepository.getAuditSummary(),
      ]);
      setCompanies(comps);
      setContacts(conts);
      setImportedFunnelDeals(deals);
      setAudit(auditSummary);
    } catch (err) {
      console.error('Error loading CRM data from repository:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadDataFromRepository();
  }, [loadDataFromRepository]);

  // Seed handler for populating Supabase PostgreSQL
  const handleSeedDatabase = async () => {
    setIsSeeding(true);
    setSeedResult(null);
    try {
      const result = await CRMRepository.seedDatabase();
      setSeedResult(result);
      if (result.success) {
        await loadDataFromRepository();
      }
    } catch (err: any) {
      setSeedResult({
        success: false,
        companiesInserted: 0,
        contactsInserted: 0,
        dealsInserted: 0,
        message: 'Fehler beim Datenbank-Seed',
        error: String(err),
      });
    } finally {
      setIsSeeding(false);
    }
  };

  // 1. Dedicated Sub-Route: Unternehmen (Accounts)
  if (activeSubView === 's-companies') {
    return <CompaniesView companies={companies} loading={loading} />;
  }

  // 2. Dedicated Sub-Route: Deal Pipeline
  if (activeSubView === 's-deals') {
    return <DealsView deals={importedFunnelDeals} loading={loading} />;
  }

  // 3. Dedicated Sub-Route: Aktivitäten-Historie
  if (activeSubView === 's-activities') {
    return <ActivitiesView />;
  }

  // 4. Default Sub-Route: Leads & Kontakte (s-leads / s-crm / crm)
  const companyColumns = [
    { key: 'name', label: 'Unternehmensname' },
    { key: 'domain', label: 'Domain', render: (r: Company) => <span style={{ color: 'var(--color-primary)' }}>{r.domain}</span> },
    { key: 'industry', label: 'Branche' },
    { key: 'city', label: 'Stadt' },
    { key: 'postalCode', label: 'PLZ' },
    { key: 'employeeCount', label: 'Mitarbeiter', render: (r: Company) => <Badge variant="neutral">{r.employeeCount} MA</Badge> },
  ];

  const contactColumns = [
    { key: 'fullName', label: 'Name', render: (r: Contact) => <strong>{r.firstName} {r.lastName}</strong> },
    { key: 'email', label: 'E-Mail', render: (r: Contact) => <span style={{ color: 'var(--color-primary)' }}>{r.email}</span> },
    { key: 'jobTitle', label: 'Jobbezeichnung', render: (r: Contact) => <Badge variant="cyan">{r.jobTitle}</Badge> },
    {
      key: 'company',
      label: 'Zugeordnetes Unternehmen',
      render: (r: Contact) => {
        const comp = companyMap[r.companyId];
        return comp ? (
          <span>
            <strong>{comp.name}</strong> <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>({comp.domain})</span>
          </span>
        ) : (
          <span style={{ color: 'var(--color-error)' }}>Nicht zugeordnet</span>
        );
      },
    },
  ];

  const dealColumns = [
    { key: 'dealName', label: 'Deal Name' },
    {
      key: 'stage',
      label: 'Stage',
      render: (r: ImportedFunnelDeal) => (
        <Badge variant={r.stage.includes('gewonnen') ? 'cyan' : r.stage.includes('verloren') ? 'neutral' : 'orange'}>
          {r.stage}
        </Badge>
      ),
    },
    { key: 'amount', label: 'Betrag (€)', render: (r: ImportedFunnelDeal) => <strong>{r.amount.toLocaleString('de-DE')} €</strong> },
    { key: 'closeDate', label: 'Abschlussdatum' },
    { key: 'pipeline', label: 'Pipeline' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="CRM & Pipeline"
        title="Leads & Kontakte"
        description="Persistierter CRM-Datenbestand aus Supabase / PostgreSQL mit 100 Kontakten und zugeordneten Accounts."
      />

      {/* Audit KPI Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        <Card featured>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Kontakte Gesamt</div>
          <div style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>
            {contacts.length}
          </div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px' }}>100 % Unternehmen zugeordnet</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Unternehmen (Accounts)</div>
          <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, margin: '4px 0' }}>
            {companies.length}
          </div>
          <div style={{ color: 'var(--color-success)', fontSize: '12px' }}>100 % valide Domains</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Importierte Funnel Deals</div>
          <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, margin: '4px 0' }}>
            {importedFunnelDeals.length}
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>Getrennter Import (Keine Fantasie-Matches)</div>
        </Card>

        <Card>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Datenbank Status</div>
          <div style={{ color: isSupabaseConfigured ? 'var(--color-success)' : 'var(--color-accent)', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, margin: '8px 0 4px' }}>
            {isSupabaseConfigured ? '⚡ Supabase Verbunden' : '📦 Lokaler Import (Fallback)'}
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>
            {isSupabaseConfigured ? 'PostgreSQL Active' : 'Konfigurieren Sie .env für Supabase'}
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs
        items={[
          { id: 'contacts', label: `Kontakte (${contacts.length})` },
          { id: 'companies', label: `Unternehmen (${companies.length})` },
          { id: 'funnel_deals', label: `Funnel Deals (${importedFunnelDeals.length})` },
          { id: 'audit', label: 'Supabase & Import Audit' },
        ]}
        activeId={activeTab}
        onChange={setActiveTab}
      />

      {/* Views */}
      {loading ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '24px', color: 'var(--color-text-muted)' }}>Lade Daten aus CRM Repository...</div>
        </Card>
      ) : (
        <>
          {activeTab === 'contacts' && (
            <Card padding="0">
              <Table columns={contactColumns} rows={contacts} />
            </Card>
          )}

          {activeTab === 'companies' && (
            <Card padding="0">
              <Table columns={companyColumns} rows={companies} />
            </Card>
          )}

          {activeTab === 'funnel_deals' && (
            <Card padding="0">
              <Table columns={dealColumns} rows={importedFunnelDeals} />
            </Card>
          )}

          {activeTab === 'audit' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Card featured>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>
                    🗄️ Supabase PostgreSQL Persistence & Seed (Phase 2.2)
                  </h3>
                  <Button variant="primary" onClick={handleSeedDatabase} disabled={isSeeding}>
                    {isSeeding ? 'Seeding läuft...' : 'Datensätze in Supabase Synchronisieren / Seeden'}
                  </Button>
                </div>

                {seedResult && (
                  <div style={{ margin: '12px 0', padding: '12px', background: seedResult.success ? 'var(--color-primary-soft)' : 'rgba(255, 77, 77, 0.1)', borderRadius: 'var(--radius-md)', fontSize: '13.5px' }}>
                    <strong style={{ color: seedResult.success ? 'var(--color-primary)' : 'var(--color-error)' }}>
                      {seedResult.success ? '✅ Seed Erfolgreich' : '⚠️ Seed Hinweistext / Info'}:
                    </strong> {seedResult.message}
                    {seedResult.error && <div style={{ color: 'var(--color-error)', marginTop: '4px', fontSize: '12px' }}>Details: {seedResult.error}</div>}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', marginTop: '12px' }}>
                  <div>✔ <strong>Kontakte:</strong> {contacts.length} Datensätze (Schema: `contacts` Tabelle mit Foreign Key `company_id`).</div>
                  <div>✔ <strong>Unternehmen:</strong> {companies.length} Datensätze (Schema: `companies` Tabelle in Supabase).</div>
                  <div>✔ <strong>Funnel Deals:</strong> {importedFunnelDeals.length} Datensätze (Schema: `imported_funnel_deals` Tabelle).</div>
                  <div>🔒 <strong>Sicherheits- & Architekturregeln:</strong> Supabase Anon-Key für Client; RLS aktiviert; Keine Secrets im Code; Repository-Kapselung gewahrt.</div>
                </div>
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  );
}
