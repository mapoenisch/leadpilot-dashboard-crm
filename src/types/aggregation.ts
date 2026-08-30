export interface MetricStats {
  median: number;
  p10: number;
  p90: number;
  mean: number;
  stdDev: number;
  min: number;
  max: number;
}

export interface TimeSeriesPoint {
  tick: number;
  dayIndex: number;
  simulatedDate: string;
  metrics: {
    arr: number;
    mrr: number;
    customers: number;
    wonDeals: number;
  };
}

export interface SimulationRunResult {
  runId: string;
  scenarioId: string;
  scenarioVersionId: string;
  completedAt?: string;
  metrics: {
    arr: number;
    mrr: number;
    customers: number;
    wonDeals: number;
  };
  timeSeries?: TimeSeriesPoint[];
}

export interface AggregatedMetrics {
  arr: MetricStats;
  mrr: MetricStats;
  customers: MetricStats;
  wonDeals: MetricStats;
  timeSeries?: {
    tick: number;
    dayIndex: number;
    simulatedDate: string;
    metrics: {
      arr: MetricStats;
      mrr: MetricStats;
      customers: MetricStats;
      wonDeals: MetricStats;
    };
  }[];
}

export interface ScenarioAggregationResult {
  scenarioId: string;
  scenarioVersionId: string;
  runCount: number;
  validRunCount: number;
  metrics: AggregatedMetrics;
  aggregatedAt: string;
}

export type AggregationErrorCode =
  | 'NO_VALID_RUNS'
  | 'INCOMPATIBLE_SCENARIO_VERSION'
  | 'INCOMPATIBLE_MANIFEST_VERSION'
  | 'INCOMPATIBLE_TIMESERIES'
  | 'MAX_RUNS_EXCEEDED';

export class AggregationError extends Error {
  constructor(public code: AggregationErrorCode, message: string) {
    super(message);
    this.name = 'AggregationError';
  }
}
