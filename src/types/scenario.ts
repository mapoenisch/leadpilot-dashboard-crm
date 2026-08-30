import { ChannelMix } from './parameter';
import { SimulationMetrics, SimulationState } from './simulation';
import { TimeSeriesPoint } from './aggregation';

export interface ScenarioParameters {
  marketingBudgetYearly: number;        // e.g. 65.000 €/Jahr (30.000 - 150.000 €)
  channelMix: ChannelMix;                // 5 channels, auto-normalized to 100%
  trialToPaidConversion: number;        // e.g. 18 % (10 - 40 %)
  salesRepCount: number;                // e.g. 2 FTE (2 - 10 FTE)
  csRepCount: number;                   // e.g. 2 FTE (2 - 10 FTE)
  churnRateMonthly: number;             // e.g. 2.8 %/Monat (0.5 - 5.0 %/Monat) [BINDING!]
  salesCycleDays: number;               // e.g. 38 Tage (14 - 120 Tage)
  targetPackageFocus: 'Starter' | 'Growth' | 'Pro' | 'Balanced';
  winProbabilityMultiplier: number;     // e.g. 1.0 (0.5 - 2.0)
  discountPercent: number;              // e.g. 0 % (0 - 50 %)
}

export type ScenarioStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED';

export interface Scenario {
  id: string;
  name: string;
  description?: string;
  status: ScenarioStatus;
  createdAt: string;
  updatedAt: string;
  currentVersionId: string;
  isProtected: boolean;
  parentScenarioId?: string;
}

export interface ScenarioVersion {
  id: string;
  scenarioId: string;
  versionNumber: number;
  parameters: Readonly<ScenarioParameters>; // Full immutable parameter set
  createdAt: string;
  createdBy?: string;
  description?: string;
}

export type RunStatus = 'PREPARING' | 'RUNNING' | 'COMPLETED' | 'CANCELLED' | 'FAILED';

export interface RunManifest {
  readonly runId: string;
  readonly scenarioId: string;
  readonly scenarioVersionId: string;
  readonly seed: number;
  readonly initialRngState: number;
  readonly modelVersion: string;
  readonly schemaVersion: string;
  readonly baselineVersion: string;
  readonly createdAt: string;
  readonly simulationStartDate: string;
  readonly targetTicks: number;
  readonly parameters: Readonly<ScenarioParameters>;
}

export interface SimulationRun {
  runId: string;
  scenarioId: string;
  scenarioVersionId: string;
  seed: number;
  rngState: number;
  modelVersion: string;
  schemaVersion: string;
  baselineVersion: string;
  status: RunStatus;
  startedAt: string;
  completedAt?: string;
  manifest: Readonly<RunManifest>;
  finalState?: Readonly<SimulationState>;
  finalMetrics?: Readonly<SimulationMetrics>;
  timeSeries?: TimeSeriesPoint[];
  errorInfo?: string;
}

export class ScenarioError extends Error {
  constructor(public code: 'MAX_RUNS_EXCEEDED' | 'SCENARIO_PROTECTED_ERROR' | 'NOT_FOUND' | 'INVALID_VERSION' | 'VALIDATION_ERROR', message: string) {
    super(message);
    this.name = 'ScenarioError';
  }
}
