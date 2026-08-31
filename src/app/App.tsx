import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { OverviewView } from '@/features/overview/OverviewView';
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
import { SimulationProvider } from '@/context/SimulationContext';
import { NAV_CATEGORIES } from '@/domain/navData';
import '@/services/data';

export function App() {
  const [activeView, setActiveView] = React.useState('s-exec');

  let currentTitle = 'Executive Dashboard';
  let categoryLabel = 'Übersicht';

  for (const cat of NAV_CATEGORIES) {
    const item = cat.items.find((i) => i.id === activeView);
    if (item) {
      currentTitle = item.label;
      categoryLabel = cat.label;
      break;
    }
  }

  const renderCurrentView = () => {
    // 0. Live Simulation View (Phase 3 Ebene B)
    if (activeView === 's-live-simulation') {
      return <LiveDashboardView />;
    }

    // 1. Standalone Prototyp UI Kit Views
    if (['overview', 'leads', 'sequences', 'settings'].includes(activeView)) {
      return <StandaloneKitView view={activeView as any} />;
    }

    // 2. Main Executive Overview
    if (['s-exec', 's-profil', 's-highlights', 's-daten'].includes(activeView)) {
      return <OverviewView activeSubView={activeView} />;
    }

    // 3. CRM Data Layer (Phase 2.1)
    if (['s-crm', 'crm', 's-leads', 's-companies', 's-deals', 's-activities'].includes(activeView)) {
      return <CRMView activeSubView={activeView} />;
    }

    // 4. Unternehmen
    if (['s-idee', 's-value', 's-historie', 's-standort'].includes(activeView)) {
      return <UnternehmenView activeSubView={activeView} />;
    }

    // 5. Produkt
    if (['s-funktion', 's-pricing', 's-perf', 's-roadmap', 's-integr'].includes(activeView)) {
      return <ProduktView activeSubView={activeView} />;
    }

    // 6. Markt
    if (['s-markt', 's-wettbewerb', 's-swot'].includes(activeView)) {
      return <MarktView activeSubView={activeView} />;
    }

    // 7. Kunden
    if (['s-icp', 's-persona', 's-empathy', 's-segmente', 's-top10', 's-cs'].includes(activeView)) {
      return <KundenView activeSubView={activeView} />;
    }

    // 8. Geschäftsmodell
    if (['s-bmc', 's-logik'].includes(activeView)) {
      return <GeschaeftsmodellView activeSubView={activeView} />;
    }

    // 9. Vertrieb
    if (['s-funnel', 's-sla', 's-kanaele', 's-mbudget', 's-brand', 's-content', 's-tools', 's-planung', 's-kampagne'].includes(activeView)) {
      return <VertriebView activeSubView={activeView} />;
    }

    // 10. Finanzen
    if (['s-guv', 's-bilanz', 's-unit', 's-budget'].includes(activeView)) {
      return <FinanzenView activeSubView={activeView} />;
    }

    // 11. Organisation
    if (['s-headcount', 's-hr', 's-team'].includes(activeView)) {
      return <OrganisationView activeSubView={activeView} />;
    }

    // 12. Strategie
    if (['s-okr', 's-bsc', 's-massnahmen', 's-treiber', 's-risiko'].includes(activeView)) {
      return <StrategieView activeSubView={activeView} />;
    }

    // 13. Recht
    if (['s-satzung', 's-gesellschafter', 's-handelsregister', 's-gf', 's-mietvertrag'].includes(activeView)) {
      return <RechtView activeSubView={activeView} />;
    }

    // 14. Projektkontext
    if (['s-projekt', 's-quellen'].includes(activeView)) {
      return <ProjektkontextView activeSubView={activeView} />;
    }

    // 15. Internal Resources
    if (['s-kampagne-internal', 's-resources', 'resources'].includes(activeView)) {
      return <InternalResourcesView />;
    }

    // Fallback Overview
    return <OverviewView activeSubView="s-exec" />;
  };

  return (
    <SimulationProvider>
      <Layout
        activeView={activeView}
        onSelectView={setActiveView}
        currentViewTitle={currentTitle}
        categoryLabel={categoryLabel}
      >
        {renderCurrentView()}
      </Layout>
    </SimulationProvider>
  );
}

export default App;
