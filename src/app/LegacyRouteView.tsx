import React from 'react';
import { UnternehmenView } from '@/features/unternehmen/UnternehmenView';
import { ProduktView } from '@/features/produkt/ProduktView';
import { MarktView } from '@/features/markt/MarktView';
import { KundenView } from '@/features/kunden/KundenView';
import { GeschaeftsmodellView } from '@/features/geschaeftsmodell/GeschaeftsmodellView';
import { VertriebView } from '@/features/vertrieb/VertriebView';
import { FinanzenView } from '@/features/finanzen/FinanzenView';
import { OrganisationView } from '@/features/organisation/OrganisationView';
import { StrategieView } from '@/features/strategie/StrategieView';
import { RechtView } from '@/features/recht/RechtView';
import { ProjektkontextView } from '@/features/projektkontext/ProjektkontextView';
import { CRMView } from '@/features/crm/CRMView';
import { StandaloneKitView } from '@/features/standalone/StandaloneKitView';
import { LiveDashboardView } from '@/features/simulation/LiveDashboardView';
import { InternalResourcesView } from '@/features/resources/InternalResourcesView';

export interface LegacyRouteViewProps {
  viewId: string;
}

export function LegacyRouteView({ viewId }: LegacyRouteViewProps) {
  // 0. Live Simulation View
  if (viewId === 's-live-simulation') {
    return <LiveDashboardView />;
  }

  // 1. Standalone Prototyp UI Kit Views
  if (['overview', 'leads', 'sequences', 'settings'].includes(viewId)) {
    return <StandaloneKitView view={viewId as any} />;
  }

  // 2. CRM Data Layer
  if (['s-crm', 'crm', 's-leads', 's-companies', 's-deals', 's-activities'].includes(viewId)) {
    return <CRMView activeSubView={viewId} />;
  }

  // 3. Unternehmen
  if (['s-idee', 's-value', 's-historie', 's-standort'].includes(viewId)) {
    return <UnternehmenView activeSubView={viewId} />;
  }

  // 4. Produkt
  if (['s-funktion', 's-pricing', 's-perf', 's-roadmap', 's-integr'].includes(viewId)) {
    return <ProduktView activeSubView={viewId} />;
  }

  // 5. Markt
  if (['s-markt', 's-wettbewerb', 's-swot'].includes(viewId)) {
    return <MarktView activeSubView={viewId} />;
  }

  // 6. Kunden
  if (['s-icp', 's-persona', 's-empathy', 's-segmente', 's-top10', 's-cs'].includes(viewId)) {
    return <KundenView activeSubView={viewId} />;
  }

  // 7. Geschäftsmodell
  if (['s-bmc', 's-logik'].includes(viewId)) {
    return <GeschaeftsmodellView activeSubView={viewId} />;
  }

  // 8. Vertrieb
  if (['s-funnel', 's-sla', 's-kanaele', 's-mbudget', 's-brand', 's-content', 's-tools', 's-planung', 's-kampagne'].includes(viewId)) {
    return <VertriebView activeSubView={viewId} />;
  }

  // 9. Finanzen
  if (['s-guv', 's-bilanz', 's-unit', 's-budget'].includes(viewId)) {
    return <FinanzenView activeSubView={viewId} />;
  }

  // 10. Organisation
  if (['s-headcount', 's-hr', 's-team'].includes(viewId)) {
    return <OrganisationView activeSubView={viewId} />;
  }

  // 11. Strategie
  if (['s-okr', 's-bsc', 's-massnahmen', 's-treiber', 's-risiko'].includes(viewId)) {
    return <StrategieView activeSubView={viewId} />;
  }

  // 12. Internal Resources
  if (viewId === 's-kampagne-internal') {
    return <InternalResourcesView />;
  }

  // 13. Recht
  if (['s-satzung', 's-gesellschafter', 's-handelsregister'].includes(viewId)) {
    return <RechtView activeSubView={viewId} />;
  }

  // 14. Projektkontext
  if (['s-ziel', 's-architektur', 's-entscheidungen'].includes(viewId)) {
    return <ProjektkontextView activeSubView={viewId} />;
  }

  return <div>Ansicht nicht gefunden: {viewId}</div>;
}
