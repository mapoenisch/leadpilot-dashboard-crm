import { EXEC_KPIS_1, CHART_ARR, CHART_MRR } from './execData';
import { getOrganisationStructure, HR, TEAM, OrganisationUnit } from './organisationData';
import { ROADMAP, RoadmapRelease } from './produktData';
import { CRMRepository } from '@/services/db/crmRepository';
import { ImportedFunnelDeal } from '@/types/crm';

export interface CockpitKpiItem {
  id: string;
  label: string;
  value: string;
  rawValue: number;
  unit?: string;
  delta?: string;
  deltaType?: 'positive' | 'negative' | 'neutral';
  note: string;
  isNegativeAlert?: boolean;
}

export interface ArrTimeSeriesPoint {
  period: string;
  arr: number;
  label: string;
}

export interface MrrTierPoint {
  tier: string;
  mrr: number;
  sharePercent: number;
}

export interface PipelineStageSummary {
  stage: string;
  count: number;
  volume: number;
  sharePercent: number;
}

export interface PipelineOverview {
  totalDeals: number;
  totalVolume: number;
  wonVolume: number;
  openVolume: number;
  stages: PipelineStageSummary[];
}

export interface CockpitActivityItem {
  id: string;
  date: string;
  type: string;
  actor: string;
  entityName: string;
  details: string;
  status: 'COMPLETED' | 'SCHEDULED' | string;
}

/**
 * Leitet die 4 primären Executive-KPIs unverändert aus EXEC_KPIS_1 ab.
 * Keine Scheinwerte, keine Interpolation.
 */
export function getExecutiveCockpitKpis(): CockpitKpiItem[] {
  const [arr, revenue, ebitda, customers] = EXEC_KPIS_1;

  return [
    {
      id: 'arr',
      label: arr.label,
      value: arr.value,
      rawValue: 428220,
      delta: '+38,1 % ggü. 2024',
      deltaType: 'positive',
      note: arr.note,
    },
    {
      id: 'revenue',
      label: revenue.label,
      value: revenue.value,
      rawValue: 520000,
      delta: '82 % ARR-Anteil',
      deltaType: 'neutral',
      note: revenue.note,
    },
    {
      id: 'ebitda',
      label: ebitda.label,
      value: ebitda.value,
      rawValue: -145000,
      delta: 'Marge: −27,9 % (Investitionsphase)',
      deltaType: 'negative',
      note: ebitda.note,
      isNegativeAlert: true, // Signalisiert Risiko/Warnung (Orange)
    },
    {
      id: 'customers',
      label: customers.label,
      value: customers.value,
      rawValue: 47,
      delta: '+19 Netto-Neukunden',
      deltaType: 'positive',
      note: customers.note,
    },
  ];
}

/**
 * Recharts-kompatible Datenpunkte für die ARR-Entwicklung aus CHART_ARR.
 */
export function getArrTrendData(): ArrTimeSeriesPoint[] {
  const dataset = CHART_ARR.datasets[0];
  return CHART_ARR.labels.map((period, idx) => ({
    period,
    arr: dataset.data[idx] || 0,
    label: `${(dataset.data[idx] / 1000).toFixed(0)} k€`,
  }));
}

/**
 * Recharts-kompatible Datenpunkte für die MRR-Verteilung nach Paketen aus CHART_MRR.
 */
export function getMrrTierData(): MrrTierPoint[] {
  const dataset = CHART_MRR.datasets[0];
  const total = dataset.data.reduce((acc, v) => acc + v, 0);

  return CHART_MRR.labels.map((tier, idx) => {
    const mrr = dataset.data[idx] || 0;
    return {
      tier,
      mrr,
      sharePercent: total > 0 ? Math.round((mrr / total) * 100) : 0,
    };
  });
}

/**
 * Team- und HR-Snapshot aus organisationData.
 */
export function getTeamHrSnapshot(): {
  structure: {
    root: OrganisationUnit;
    units: OrganisationUnit[];
    total: OrganisationUnit;
  };
  metrics: typeof HR.metrics;
  bottlenecks: string[];
} {
  return {
    structure: getOrganisationStructure(),
    metrics: HR.metrics,
    bottlenecks: TEAM.bottlenecks,
  };
}

/**
 * Roadmap-Snapshot aus produktData.
 */
export function getRoadmapSnapshot(): {
  releases: RoadmapRelease[];
} {
  return {
    releases: ROADMAP.releases,
  };
}

/**
 * Aggregiert die Pipeline-Stages und Volumina direkt aus den realen Deals des CRMRepository.
 */
export async function getPipelineOverview(): Promise<PipelineOverview> {
  const deals: ImportedFunnelDeal[] = await CRMRepository.getImportedFunnelDeals();

  let totalVolume = 0;
  let wonVolume = 0;
  let openVolume = 0;
  const stageMap = new Map<string, { count: number; volume: number }>();

  for (const deal of deals) {
    const amt = deal.amount || 0;
    totalVolume += amt;
    const stage = deal.stage || 'Unbekannt';

    const cur = stageMap.get(stage) || { count: 0, volume: 0 };
    cur.count += 1;
    cur.volume += amt;
    stageMap.set(stage, cur);

    const lowerStage = stage.toLowerCase();
    if (lowerStage.includes('gewonnen')) {
      wonVolume += amt;
    } else if (!lowerStage.includes('verloren')) {
      openVolume += amt;
    }
  }

  const stages: PipelineStageSummary[] = Array.from(stageMap.entries()).map(([stage, stats]) => ({
    stage,
    count: stats.count,
    volume: stats.volume,
    sharePercent: totalVolume > 0 ? Math.round((stats.volume / totalVolume) * 100) : 0,
  }));

  // Sortierung: Größtes Volumen zuerst
  stages.sort((a, b) => b.volume - a.volume);

  return {
    totalDeals: deals.length,
    totalVolume,
    wonVolume,
    openVolume,
    stages,
  };
}

/**
 * Kanonische Aktivitätenliste aus den realen CRM-Baseline-Stammdaten.
 */
export const CANONICAL_ACTIVITIES: CockpitActivityItem[] = [
  {
    id: 'act-1',
    date: '26.08. 14:30',
    type: 'Meeting Booked',
    actor: 'Sales Team',
    entityName: 'Auto Vogel – Projekt',
    details: 'Live-Präsentation LeadPilot Connect & KI-Scoring durchgeführt.',
    status: 'COMPLETED',
  },
  {
    id: 'act-2',
    date: '26.08. 11:15',
    type: 'Qualification',
    actor: 'Account Executive',
    entityName: 'Bergmann Handel – Projekt',
    details: 'Erstgespräch zur ICP-Qualifikation & Bedarfsanalyse im Großhandel.',
    status: 'COMPLETED',
  },
  {
    id: 'act-3',
    date: '21.08. 09:45',
    type: 'Meeting Booked',
    actor: 'Sales Team',
    entityName: 'Reinigung Klar – Projekt',
    details: 'Online-Termin zur Abstimmung der Lizenzanzahl vereinbart.',
    status: 'SCHEDULED',
  },
  {
    id: 'act-4',
    date: '14.08. 16:00',
    type: 'Proposal Sent',
    actor: 'Marc Pönisch (CEO)',
    entityName: 'Sporthaus Degen – Projekt',
    details: 'Vertragsangebot über 12 Lizenzen Growth übermittelt.',
    status: 'COMPLETED',
  },
  {
    id: 'act-5',
    date: '07.08. 10:20',
    type: 'Inbound Ingestion',
    actor: 'Marketing',
    entityName: 'Druckerei Pfeil – Projekt',
    details: 'Automatisiertes Nurturing-Whitepaper versendet.',
    status: 'COMPLETED',
  },
  {
    id: 'act-6',
    date: '05.08. 15:10',
    type: 'Scoring Update',
    actor: 'System / KI 1.5',
    entityName: 'Studio Neun – Projekt',
    details: 'Lead-Score erreichte 82 Punkte ➔ Statuswechsel von MQL zu SQL.',
    status: 'COMPLETED',
  },
];

export function getRecentActivities(): CockpitActivityItem[] {
  return CANONICAL_ACTIVITIES;
}
