import React from 'react';
import { APP_ROUTES, AppRouteId } from './routes';

// 1. Übersicht
import { ExecutiveDashboardPage } from '@/features/overview/pages/ExecutiveDashboardPage';
import { CompanyProfilePage } from '@/features/overview/pages/CompanyProfilePage';
import { YearHighlightsPage } from '@/features/overview/pages/YearHighlightsPage';
import { DataBasisPage } from '@/features/overview/pages/DataBasisPage';

// 2. CRM & Pipeline
import { LiveSimulationPage } from '@/features/crm/pages/LiveSimulationPage';
import { LeadsPage } from '@/features/crm/pages/LeadsPage';
import { CompaniesPage } from '@/features/crm/pages/CompaniesPage';
import { DealsPage } from '@/features/crm/pages/DealsPage';
import { ActivitiesPage } from '@/features/crm/pages/ActivitiesPage';

// 3. Unternehmen
import { IdeaPage } from '@/features/unternehmen/pages/IdeaPage';
import { ValuePropositionPage } from '@/features/unternehmen/pages/ValuePropositionPage';
import { HistoryPage } from '@/features/unternehmen/pages/HistoryPage';
import { LocationPage } from '@/features/unternehmen/pages/LocationPage';

// 4. Produkt
import { FeaturesPage } from '@/features/produkt/pages/FeaturesPage';
import { PricingPage } from '@/features/produkt/pages/PricingPage';
import { PerformancePage } from '@/features/produkt/pages/PerformancePage';
import { RoadmapPage } from '@/features/produkt/pages/RoadmapPage';

// 5. Markt & Wettbewerb
import { MarketOverviewPage } from '@/features/markt/pages/MarketOverviewPage';
import { CompetitionPage } from '@/features/markt/pages/CompetitionPage';
import { SwotPage } from '@/features/markt/pages/SwotPage';

// 6. Kunden & ICP
import { IcpPage } from '@/features/kunden/pages/IcpPage';
import { PersonaPage } from '@/features/kunden/pages/PersonaPage';
import { SegmentsPage } from '@/features/kunden/pages/SegmentsPage';
import { TopCustomersPage } from '@/features/kunden/pages/TopCustomersPage';

// 7. Vertrieb & Marketing
import { FunnelPage } from '@/features/vertrieb/pages/FunnelPage';
import { SlaPage } from '@/features/vertrieb/pages/SlaPage';
import { ChannelsPage } from '@/features/vertrieb/pages/ChannelsPage';
import { PlanningPage } from '@/features/vertrieb/pages/PlanningPage';

// 8. Finanzen
import { PnLPage } from '@/features/finanzen/pages/PnLPage';
import { BalanceSheetPage } from '@/features/finanzen/pages/BalanceSheetPage';
import { UnitEconomicsPage } from '@/features/finanzen/pages/UnitEconomicsPage';

// 9. Organisation & Team
import { HeadcountPage } from '@/features/organisation/pages/HeadcountPage';
import { HrPage } from '@/features/organisation/pages/HrPage';
import { TeamStructurePage } from '@/features/organisation/pages/TeamStructurePage';

// 10. Strategie 2026+
import { OkrsPage } from '@/features/strategie/pages/OkrsPage';
import { BalancedScorecardPage } from '@/features/strategie/pages/BalancedScorecardPage';
import { GrowthDriversPage } from '@/features/strategie/pages/GrowthDriversPage';

// 11. Internal Resources (Schutzbereich: unverändert direkt importiert)
import { InternalResourcesView } from '@/features/resources/InternalResourcesView';

// 12. Recht & Gründung
import { ArticlesPage } from '@/features/recht/pages/ArticlesPage';
import { ShareholdersPage } from '@/features/recht/pages/ShareholdersPage';
import { CommercialRegisterPage } from '@/features/recht/pages/CommercialRegisterPage';

export interface RoutePageEntry {
  id: AppRouteId;
  component: React.ComponentType;
}

export const ROUTE_PAGE_ENTRIES: readonly RoutePageEntry[] = [
  // 1. Übersicht
  { id: 's-exec', component: ExecutiveDashboardPage },
  { id: 's-profil', component: CompanyProfilePage },
  { id: 's-highlights', component: YearHighlightsPage },
  { id: 's-daten', component: DataBasisPage },

  // 2. CRM & Pipeline
  { id: 's-live-simulation', component: LiveSimulationPage },
  { id: 's-leads', component: LeadsPage },
  { id: 's-companies', component: CompaniesPage },
  { id: 's-deals', component: DealsPage },
  { id: 's-activities', component: ActivitiesPage },

  // 3. Unternehmen
  { id: 's-idee', component: IdeaPage },
  { id: 's-value', component: ValuePropositionPage },
  { id: 's-historie', component: HistoryPage },
  { id: 's-standort', component: LocationPage },

  // 4. Produkt
  { id: 's-funktion', component: FeaturesPage },
  { id: 's-pricing', component: PricingPage },
  { id: 's-perf', component: PerformancePage },
  { id: 's-roadmap', component: RoadmapPage },

  // 5. Markt & Wettbewerb
  { id: 's-markt', component: MarketOverviewPage },
  { id: 's-wettbewerb', component: CompetitionPage },
  { id: 's-swot', component: SwotPage },

  // 6. Kunden & ICP
  { id: 's-icp', component: IcpPage },
  { id: 's-persona', component: PersonaPage },
  { id: 's-segmente', component: SegmentsPage },
  { id: 's-top10', component: TopCustomersPage },

  // 7. Vertrieb & Marketing
  { id: 's-funnel', component: FunnelPage },
  { id: 's-sla', component: SlaPage },
  { id: 's-kanaele', component: ChannelsPage },
  { id: 's-planung', component: PlanningPage },

  // 8. Finanzen
  { id: 's-guv', component: PnLPage },
  { id: 's-bilanz', component: BalanceSheetPage },
  { id: 's-unit', component: UnitEconomicsPage },

  // 9. Organisation & Team
  { id: 's-headcount', component: HeadcountPage },
  { id: 's-hr', component: HrPage },
  { id: 's-team', component: TeamStructurePage },

  // 10. Strategie 2026+
  { id: 's-okr', component: OkrsPage },
  { id: 's-bsc', component: BalancedScorecardPage },
  { id: 's-treiber', component: GrowthDriversPage },

  // 11. Internal Resources
  { id: 's-kampagne-internal', component: InternalResourcesView },

  // 12. Recht & Gründung
  { id: 's-satzung', component: ArticlesPage },
  { id: 's-gesellschafter', component: ShareholdersPage },
  { id: 's-handelsregister', component: CommercialRegisterPage },
] as const;

// Dev-Guard: Validiert Vollständigkeit und Duplikate gegen APP_ROUTES
if (import.meta.env.DEV) {
  const seenIds = new Set<string>();
  for (const entry of ROUTE_PAGE_ENTRIES) {
    if (seenIds.has(entry.id)) {
      console.error(`[routePages.tsx] Doppelte ID in ROUTE_PAGE_ENTRIES gefunden: ${entry.id}`);
    }
    seenIds.add(entry.id);
  }

  for (const route of APP_ROUTES) {
    if (!seenIds.has(route.id)) {
      console.error(`[routePages.tsx] Fehlende Page-Komponente für Route-ID: ${route.id}`);
    }
  }

  if (ROUTE_PAGE_ENTRIES.length !== APP_ROUTES.length) {
    console.error(
      `[routePages.tsx] Anzahl der Page-Einträge (${ROUTE_PAGE_ENTRIES.length}) weicht von APP_ROUTES (${APP_ROUTES.length}) ab!`
    );
  }
}

export const ROUTE_PAGES: Record<AppRouteId, React.ComponentType> = Object.fromEntries(
  ROUTE_PAGE_ENTRIES.map((entry) => [entry.id, entry.component])
) as Record<AppRouteId, React.ComponentType>;
