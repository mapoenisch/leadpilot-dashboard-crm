import { DeterministicRNG } from './prng';
import { SimulationEngine, TickInput, TickOutput } from './engine';
import { SimulationClock, SimulationEventRules } from './eventRules';
import { parameterRegistry, V1_PARAMETER_DEFINITIONS } from './parameterRegistry';
import { PreflightValidator } from './preflightValidator';
import { KPIRegistry } from './kpiRegistry';
import { GoalTargetEvaluator } from './goalTargetEvaluator';
import { GoalTarget } from '../types/kpi';
import { systemContext } from './systemContext';
import { BASELINE_PERIOD_START } from './constants';
import {
  DEFAULT_BASE_2026_PARAMETERS,
  DEFAULT_BASE_2026_SCENARIO_ID,
  DEFAULT_BASE_2026_VERSION_ID,
  ScenarioRepository,
  scenarioRepository,
} from './scenarioRepository';
import { MonteCarloAggregator } from './monteCarloAggregator';
import { SnapshotPruningManager } from './snapshotPruningManager';
import { BaselineSnapshotService } from '../services/data/baselineSnapshotService';
import { dataSourceRegistry } from '../services/data';
import { DataSourceError } from '../types/dataSource';
import { ISnapshotRepository } from '../services/db/ISnapshotRepository';
import { ScenarioAggregationResult, TimeSeriesPoint } from '../types/aggregation';
import { EffectiveParameterResolver } from './effectiveParameterResolver';
import { Measure, MeasureConflict, MeasureKpiDelta } from '../types/measure';
import {
  ParameterDiffItem,
  KPIComparisonItem,
  RunManifest,
  RunOptions,
  Scenario,
  ScenarioError,
  ScenarioParameters,
  ScenarioVersion,
  SimulationRun,
  VersionComparisonResult,
} from '../types/scenario';
import {
  SimulationActivity,
  SimulationDeal,
  SimulationEvent,
  SimulationLead,
  SimulationMetrics,
  SimulationOpportunity,
  SimulationState,
} from '../types/simulation';

export interface RunExecutionResult {
  run: SimulationRun;
  state: SimulationState;
  leads: SimulationLead[];
  opportunities: SimulationOpportunity[];
  deals: SimulationDeal[];
  activities: SimulationActivity[];
  events: SimulationEvent[];
}

export class ScenarioService {
  private static instance: ScenarioService;
  private repo: ScenarioRepository;
  private snapshotRepo?: ISnapshotRepository;

  private constructor(repo = ScenarioRepository.getInstance(), snapshotRepo?: ISnapshotRepository) {
    this.repo = repo;
    this.snapshotRepo = snapshotRepo;
  }

  public static getInstance(): ScenarioService {
    if (!ScenarioService.instance) {
      ScenarioService.instance = new ScenarioService();
    }
    return ScenarioService.instance;
  }

  public setSnapshotRepository(snapshotRepo: ISnapshotRepository): void {
    this.snapshotRepo = snapshotRepo;
  }

  public async pruneCompletedRun(runId: string, snapshotRepo?: ISnapshotRepository, targetTicks = 365) {
    const repo = snapshotRepo || this.snapshotRepo;
    if (!repo) return null;
    return SnapshotPruningManager.pruneRunSnapshots(runId, repo, targetTicks);
  }

  /**
   * Creates a new Scenario along with its initial ScenarioVersion (v1).
   * Validates parameters against ParameterRegistry before creation.
   */
  public createScenario(
    name: string,
    description?: string,
    parameters?: Partial<ScenarioParameters>,
    parentScenarioId?: string
  ): { scenario: Scenario; version: ScenarioVersion } {
    const scenarioId = systemContext.nextScenarioId();
    const versionId = `ver-${scenarioId}-v1`;
    const nowIso = systemContext.now();

    const mergedParams: ScenarioParameters = {
      ...DEFAULT_BASE_2026_PARAMETERS,
      ...parameters,
    };

    const validation = parameterRegistry.validateAllParameters(mergedParams);
    if (!validation.valid) {
      throw new ScenarioError('VALIDATION_ERROR', `Parameter-Validierung fehlgeschlagen: ${validation.errors.join('; ')}`);
    }

    const version: ScenarioVersion = {
      id: versionId,
      scenarioId,
      versionNumber: 1,
      parameters: Object.freeze(JSON.parse(JSON.stringify(validation.normalizedParams))),
      createdAt: nowIso,
      description: description || 'Initialversion v1',
    };

    const scenario: Scenario = {
      id: scenarioId,
      name,
      description,
      status: 'ACTIVE',
      createdAt: nowIso,
      updatedAt: nowIso,
      currentVersionId: versionId,
      isProtected: false,
      parentScenarioId,
    };

    this.repo.saveVersion(version);
    this.repo.saveScenario(scenario);

    return { scenario, version };
  }

  /**
   * Creates a new immutable ScenarioVersion (e.g. v2) for an existing scenario.
   * Past versions remain 100% immutable.
   */
  public createScenarioVersion(
    scenarioId: string,
    parameters: Partial<ScenarioParameters>,
    description?: string
  ): ScenarioVersion {
    const scenario = this.repo.getScenario(scenarioId);
    if (!scenario) {
      throw new ScenarioError('NOT_FOUND', `Szenario "${scenarioId}" wurde nicht gefunden.`);
    }

    const existingVersions = this.repo.getVersionsByScenario(scenarioId);
    const nextVersionNum = existingVersions.length + 1;
    const versionId = `ver-${scenarioId}-v${nextVersionNum}`;
    const nowIso = systemContext.now();

    const latestVersion = existingVersions[existingVersions.length - 1];
    const baseParams = latestVersion ? latestVersion.parameters : DEFAULT_BASE_2026_PARAMETERS;
    const mergedParams: ScenarioParameters = {
      ...baseParams,
      ...parameters,
    };

    const validation = parameterRegistry.validateAllParameters(mergedParams);
    if (!validation.valid) {
      throw new ScenarioError('VALIDATION_ERROR', `Parameter-Validierung fehlgeschlagen: ${validation.errors.join('; ')}`);
    }

    const newVersion: ScenarioVersion = {
      id: versionId,
      scenarioId,
      versionNumber: nextVersionNum,
      parameters: Object.freeze(JSON.parse(JSON.stringify(validation.normalizedParams))),
      createdAt: nowIso,
      description: description || `Version v${nextVersionNum}`,
    };

    this.repo.saveVersion(newVersion);

    scenario.currentVersionId = versionId;
    scenario.updatedAt = nowIso;
    this.repo.saveScenario(scenario);

    return newVersion;
  }

  /**
   * Executes a SimulationRun for a given ScenarioVersion using strictly SimulationEngine.executeTick().
   * Runs Preflight Validation before execution and blocks if preflight fails.
   */
  public async runScenarioVersion(
    versionId: string,
    seedOverride?: number,
    targetTicks = 50,
    opts?: RunOptions
  ): Promise<RunExecutionResult> {
    const version = this.repo.getVersion(versionId);
    if (!version) {
      throw new ScenarioError('NOT_FOUND', `Szenarioversion "${versionId}" wurde nicht gefunden.`);
    }

    const seed = seedOverride ?? systemContext.newRunSeed();

    // Run side-effect-free Preflight Validation
    const preflight = PreflightValidator.validateRun(versionId, seed, this.repo, parameterRegistry);
    if (!preflight.valid) {
      const errorMsg = preflight.errors.map((e) => e.message).join('; ');
      // Check if max runs limit was exceeded to preserve ScenarioError code
      const isMaxRuns = preflight.errors.some((e) => e.code === 'MAX_RUNS_EXCEEDED');
      throw new ScenarioError(isMaxRuns ? 'MAX_RUNS_EXCEEDED' : 'VALIDATION_ERROR', `Preflight-Validierung fehlgeschlagen: ${errorMsg}`);
    }

    const nowIso = systemContext.now();
    let baselineVersion: string;
    let resolvedSourceId: string;

    if (opts?.baselineVersion) {
      baselineVersion = opts.baselineVersion;
      if (BaselineSnapshotService.has(baselineVersion)) {
        resolvedSourceId = BaselineSnapshotService.get(baselineVersion).sourceId;
      } else {
        // Attempt reconstruction from matching versioned file source
        let matchingSourceId: string | null = null;
        if (dataSourceRegistry.list().some((s) => s.id === baselineVersion)) {
          matchingSourceId = baselineVersion;
        } else if (dataSourceRegistry.list().some((s) => s.id === `baseline-file:${baselineVersion}`)) {
          matchingSourceId = `baseline-file:${baselineVersion}`;
        }

        if (matchingSourceId) {
          const captured = await BaselineSnapshotService.capture(
            matchingSourceId,
            baselineVersion,
            BASELINE_PERIOD_START,
            nowIso
          );
          resolvedSourceId = captured.sourceId;
        } else {
          throw new DataSourceError(
            'UNKNOWN_SOURCE',
            `Baseline-Version "${baselineVersion}" ist weder im Speicher noch als Dateiquelle verfügbar.`
          );
        }
      }
    } else {
      const sourceId = opts?.dataSourceId ?? dataSourceRegistry.getActive().info.id;
      resolvedSourceId = sourceId;
      const generatedVersion = `baseline-${sourceId}-${nowIso.slice(0, 10)}`;
      if (BaselineSnapshotService.has(generatedVersion)) {
        baselineVersion = generatedVersion;
      } else {
        const captured = await BaselineSnapshotService.capture(
          sourceId,
          generatedVersion,
          BASELINE_PERIOD_START,
          nowIso
        );
        baselineVersion = captured.version;
      }
    }

    const rng = new DeterministicRNG(seed);
    const initialRngState = rng.getState();
    const runId = systemContext.nextRunId(seed, version.versionNumber);
    const correlationId = opts?.correlationId ?? systemContext.nextCorrelationId();

    // 1. Freeze measures & Create immutable RunManifest
    const measures = Object.freeze(
      (opts?.measures ?? []).map((m) =>
        Object.freeze({
          ...m,
          changes: m.changes.map((c) => Object.freeze({ ...c })),
        })
      )
    );

    const manifest: RunManifest = Object.freeze({
      runId,
      scenarioId: version.scenarioId,
      scenarioVersionId: version.id,
      seed,
      initialRngState,
      modelVersion: '1.0.0-v1',
      schemaVersion: '1.0.0',
      baselineVersion,
      dataSourceId: resolvedSourceId,
      createdAt: nowIso,
      simulationStartDate: opts?.simulationStartDate ?? BASELINE_PERIOD_START,
      targetTicks,
      parameters: Object.freeze(JSON.parse(JSON.stringify(version.parameters))),
      correlationId,
      measures,
    });

    // 2. Prepare initial state & domain collections
    const initialMetrics = SimulationEventRules.recalculateMetrics([], [], []);
    const simulatedDate = SimulationClock.formatSimulatedDate(0);
    
    let currentState: SimulationState = {
      isRunning: true,
      tickCount: 0,
      dayIndex: 0,
      simulatedDate,
      seed,
      speed: 1,
      intervalMs: 12000,
      lastTickTimestamp: `${simulatedDate} (Tick #0)`,
      simulatedAt: simulatedDate,
      metrics: initialMetrics,
      totalLeadsGenerated: 0,
      totalDealsWon: 0,
      currentARR: initialMetrics.liveARR,
    };

    let leads: SimulationLead[] = [];
    let opportunities: SimulationOpportunity[] = [];
    let deals: SimulationDeal[] = [];
    let activities: SimulationActivity[] = [];
    let events: SimulationEvent[] = [];

    const timeSeries: TimeSeriesPoint[] = [
      {
        tick: 0,
        dayIndex: 0,
        simulatedDate,
        metrics: {
          arr: initialMetrics.liveARR,
          mrr: initialMetrics.liveMRR,
          customers: initialMetrics.liveCustomers,
          wonDeals: initialMetrics.liveWonDeals,
        },
      },
    ];

    // 3. Execute ticks using strictly SimulationEngine.executeTick() with EffectiveParameterResolver
    const resolver = new EffectiveParameterResolver(manifest.parameters, measures);
    let queueEntries: any[] = [];
    let csQueueEntries: any[] = [];

    for (let i = 0; i < targetTicks; i++) {
      const eff = resolver.at(i);
      const output: TickOutput = SimulationEngine.executeTick({
        state: currentState,
        rng,
        leads,
        opportunities,
        deals,
        activities,
        salesRepCount: eff.salesRepCount,
        csRepCount: eff.csRepCount,
        churnRateMonthly: eff.churnRateMonthly,
        marketingBudgetYearly: eff.marketingBudgetYearly,
        channelMix: eff.channelMix,
        trialToPaidConversion: eff.trialToPaidConversion,
        salesCycleDays: eff.salesCycleDays,
        discountPercent: eff.discountPercent,
        queueEntries,
        csQueueEntries,
      });

      currentState = output.state;
      leads = output.leads;
      opportunities = output.opportunities;
      deals = output.deals;
      activities = output.activities;
      if (output.queueEntries) queueEntries = output.queueEntries;
      if (output.csQueueEntries) csQueueEntries = output.csQueueEntries;
      
      for (const evt of output.newEvents) {
        if (evt.correlationId === undefined) evt.correlationId = correlationId;
        events.unshift(evt);
      }

      timeSeries.push({
        tick: currentState.tickCount,
        dayIndex: currentState.dayIndex,
        simulatedDate: currentState.simulatedDate,
        metrics: {
          arr: currentState.metrics?.liveARR ?? 0,
          mrr: currentState.metrics?.liveMRR ?? 0,
          customers: currentState.metrics?.liveCustomers ?? 0,
          wonDeals: currentState.metrics?.liveWonDeals ?? 0,
          ebitda: currentState.metrics?.financialMetrics?.ebitda ?? 0,
          netRevenue: currentState.metrics?.financialMetrics?.netRevenue ?? 0,
          netCashFlow: currentState.metrics?.financialMetrics?.netCashFlow ?? 0,
          cumulativeCashFlow: currentState.metrics?.financialMetrics?.cumulativeCashFlow ?? 0,
        },
      });
    }

    currentState.isRunning = false;
    const completedAtIso = systemContext.now();

    // 4. Construct SimulationRun object
    const run: SimulationRun = {
      runId,
      scenarioId: version.scenarioId,
      scenarioVersionId: version.id,
      seed,
      rngState: rng.getState(),
      modelVersion: manifest.modelVersion,
      schemaVersion: manifest.schemaVersion,
      baselineVersion: manifest.baselineVersion,
      status: 'COMPLETED',
      startedAt: nowIso,
      completedAt: completedAtIso,
      manifest,
      finalState: Object.freeze(JSON.parse(JSON.stringify(currentState))),
      finalMetrics: currentState.metrics ? Object.freeze(JSON.parse(JSON.stringify(currentState.metrics))) : undefined,
      timeSeries,
      correlationId,
      measures,
    };

    // Save run to repository if persistence enabled
    const shouldPersist = opts?.persist !== false;
    if (shouldPersist) {
      this.repo.saveRun(run);

      // If snapshot repository is registered, trigger deterministic post-run pruning
      if (this.snapshotRepo) {
        SnapshotPruningManager.pruneRunSnapshots(runId, this.snapshotRepo, targetTicks).catch(() => {});
      }
    }

    return {
      run,
      state: currentState,
      leads,
      opportunities,
      deals,
      activities,
      events,
    };
  }

  /**
   * Re-Run protocol ("Erneut ausführen")
   */
  public async reRun(versionId: string, targetTicks = 50, opts?: RunOptions): Promise<RunExecutionResult> {
    const newSeed = systemContext.newRunSeed();
    return this.runScenarioVersion(versionId, newSeed, targetTicks, opts);
  }

  /**
   * Reproduce protocol ("Reproduzieren")
   */
  public async reproduce(existingRunId: string, targetTicks = 50): Promise<RunExecutionResult> {
    const existingRun = this.repo.getRun(existingRunId);
    if (!existingRun) {
      throw new ScenarioError('NOT_FOUND', `Ergebnislauf "${existingRunId}" wurde nicht gefunden.`);
    }

    const { seed, scenarioVersionId } = existingRun.manifest;
    return this.runScenarioVersion(scenarioVersionId, seed, targetTicks, {
      simulationStartDate: existingRun.manifest.simulationStartDate,
      baselineVersion: existingRun.manifest.baselineVersion,
      correlationId: existingRun.manifest.correlationId,
      dataSourceId: existingRun.manifest.dataSourceId,
      measures: existingRun.manifest.measures ? [...existingRun.manifest.measures] : undefined,
    });
  }

  /**
   * Side-effect-free measure impact preview ("Wirkungsvorschau", Decisions 1474–1573).
   * Runs two parallel simulations with the same seed (Base vs. With-Measures) without persisting runs.
   */
  public async previewMeasures(
    baseVersionId: string,
    measures: Measure[],
    targetTicks = 50,
    opts?: RunOptions
  ): Promise<{
    base: RunExecutionResult;
    withMeasures: RunExecutionResult;
    kpiDeltas: MeasureKpiDelta[];
    conflicts: MeasureConflict[];
  }> {
    const version = this.repo.getVersion(baseVersionId);
    if (!version) {
      throw new ScenarioError('NOT_FOUND', `Szenarioversion "${baseVersionId}" wurde nicht gefunden.`);
    }

    const seed = opts?.seed ?? systemContext.newRunSeed();
    const base = await this.runScenarioVersion(baseVersionId, seed, targetTicks, { ...opts, measures: [], persist: false });
    const withMeasures = await this.runScenarioVersion(baseVersionId, seed, targetTicks, { ...opts, measures, persist: false });

    const kpiDeltas = this.diffFinalMetrics(base.run.finalMetrics, withMeasures.run.finalMetrics);
    const conflicts = new EffectiveParameterResolver(version.parameters, measures).detectConflicts();

    return { base, withMeasures, kpiDeltas, conflicts };
  }

  private diffFinalMetrics(
    baseMetrics?: Readonly<SimulationMetrics>,
    withMetrics?: Readonly<SimulationMetrics>
  ): MeasureKpiDelta[] {
    const baseArr = baseMetrics?.liveARR ?? 0;
    const withArr = withMetrics?.liveARR ?? 0;
    const baseMrr = baseMetrics?.liveMRR ?? 0;
    const withMrr = withMetrics?.liveMRR ?? 0;
    const baseCust = baseMetrics?.liveCustomers ?? 0;
    const withCust = withMetrics?.liveCustomers ?? 0;
    const baseCash = baseMetrics?.financialMetrics?.cumulativeCashFlow ?? 0;
    const withCash = withMetrics?.financialMetrics?.cumulativeCashFlow ?? 0;
    const baseEbitda = baseMetrics?.financialMetrics?.ebitda ?? 0;
    const withEbitda = withMetrics?.financialMetrics?.ebitda ?? 0;

    const createDelta = (
      kpiId: 'liveARR' | 'liveMRR' | 'liveCustomers' | 'liveCash' | 'liveEBITDA',
      label: string,
      unit: string,
      baseVal: number,
      withVal: number
    ): MeasureKpiDelta => {
      const delta = withVal - baseVal;
      const deltaPercent = baseVal !== 0 ? parseFloat(((delta / Math.abs(baseVal)) * 100).toFixed(1)) : 0;
      return { kpiId, label, unit, baseValue: baseVal, withMeasuresValue: withVal, delta, deltaPercent };
    };

    return [
      createDelta('liveARR', 'ARR (jährlich)', '€', baseArr, withArr),
      createDelta('liveMRR', 'MRR (monatlich)', '€', baseMrr, withMrr),
      createDelta('liveCustomers', 'Aktive Kunden', 'Kunden', baseCust, withCust),
      createDelta('liveCash', 'Kumulierter Cash Flow', '€', baseCash, withCash),
      createDelta('liveEBITDA', 'EBITDA (operatives Ergebnis)', '€', baseEbitda, withEbitda),
    ];
  }

  /**
   * Deletes a scenario if it is not protected.
   */
  public deleteScenario(scenarioId: string): void {
    this.repo.deleteScenario(scenarioId);
  }

  /**
   * Aggregates completed runs for a specific scenario version using MonteCarloAggregator.
   * Returns a deterministic baseline initial state if 0 completed runs exist.
   */
  public getScenarioAggregation(scenarioVersionId: string): ScenarioAggregationResult {
    const runs = this.repo.getRunsByVersion(scenarioVersionId);
    const completedRuns = runs.filter((r) => r.status === 'COMPLETED' && r.finalMetrics);

    if (completedRuns.length === 0) {
      const version = this.repo.getVersion(scenarioVersionId);
      const scenarioId = version ? version.scenarioId : DEFAULT_BASE_2026_SCENARIO_ID;
      const aggregatedAt = version ? version.createdAt : '2026-01-01T00:00:00.000Z';

      const createBaselineStats = (val: number) => ({
        median: val,
        p10: val,
        p90: val,
        mean: val,
        stdDev: 0,
        min: val,
        max: val,
      });

      return {
        scenarioId,
        scenarioVersionId,
        runCount: runs.length,
        validRunCount: 0,
        aggregatedAt,
        metrics: {
          arr: createBaselineStats(411840),
          mrr: createBaselineStats(34320),
          customers: createBaselineStats(66),
          wonDeals: createBaselineStats(0),
        },
      };
    }

    return MonteCarloAggregator.aggregateRuns(completedRuns);
  }

  /**
   * Queries all scenarios from repository.
   */
  public getScenarios(): Scenario[] {
    return this.repo.getAllScenarios();
  }

  /**
   * Queries a specific scenario by ID.
   */
  public getScenario(scenarioId: string): Scenario | undefined {
    return this.repo.getScenario(scenarioId) || undefined;
  }

  /**
   * Queries all versions for a scenario.
   */
  public getVersionsForScenario(scenarioId: string): ScenarioVersion[] {
    return this.repo.getVersionsByScenario(scenarioId);
  }

  /**
   * Queries a specific ScenarioVersion by ID.
   */
  public getVersion(versionId: string): ScenarioVersion | undefined {
    return this.repo.getVersion(versionId) || undefined;
  }

  /**
   * Queries all runs for a scenario version.
   */
  public getRunsForVersion(versionId: string): SimulationRun[] {
    return this.repo.getRunsByVersion(versionId);
  }

  /**
   * Queries all simulation runs.
   */
  public getAllRuns(): SimulationRun[] {
    return this.repo.getAllRuns();
  }

  /**
   * Queries a single simulation run by ID.
   */
  public getRun(runId: string): SimulationRun | undefined {
    return this.repo.getRun(runId) || undefined;
  }

  /**
   * Compares two ScenarioVersions side-by-side (Entscheidungen 1637-1648).
   * Computes Parameter-Diff, KPI-Diff, Directionality & GoalTarget Evaluations deterministically.
   */
  public compareVersions(
    versionIdA: string,
    versionIdB: string,
    targets?: Record<string, GoalTarget>
  ): VersionComparisonResult {
    const versionA = this.repo.getVersion(versionIdA);
    const versionB = this.repo.getVersion(versionIdB);

    if (!versionA || !versionB) {
      throw new ScenarioError(
        'NOT_FOUND',
        `Eine oder beide ScenarioVersions (${versionIdA}, ${versionIdB}) wurden nicht gefunden.`
      );
    }

    // 1. Parameter Diff using V1_PARAMETER_DEFINITIONS
    const parameterDiffs: ParameterDiffItem[] = [];
    const paramKeys = Object.keys(V1_PARAMETER_DEFINITIONS) as (keyof ScenarioParameters)[];

    for (const key of paramKeys) {
      const def = V1_PARAMETER_DEFINITIONS[key];
      const valA = versionA.parameters[key];
      const valB = versionB.parameters[key];

      let hasChanged = false;
      let delta: number | undefined = undefined;
      let deltaPercent: number | undefined = undefined;
      let formattedValueA = '';
      let formattedValueB = '';

      if (typeof valA === 'number' && typeof valB === 'number') {
        hasChanged = valA !== valB;
        delta = parseFloat((valB - valA).toFixed(2));
        deltaPercent = valA !== 0 ? parseFloat(((delta / Math.abs(valA)) * 100).toFixed(1)) : 0;
        formattedValueA = `${valA.toLocaleString('de-DE')} ${def.unit}`;
        formattedValueB = `${valB.toLocaleString('de-DE')} ${def.unit}`;
      } else if (typeof valA === 'object' && typeof valB === 'object') {
        const strA = JSON.stringify(valA);
        const strB = JSON.stringify(valB);
        hasChanged = strA !== strB;
        formattedValueA = Object.entries(valA || {})
          .map(([k, v]) => `${k}: ${v}%`)
          .join(', ');
        formattedValueB = Object.entries(valB || {})
          .map(([k, v]) => `${k}: ${v}%`)
          .join(', ');
      } else {
        hasChanged = valA !== valB;
        formattedValueA = String(valA ?? '');
        formattedValueB = String(valB ?? '');
      }

      parameterDiffs.push({
        key,
        label: def.label,
        unit: def.unit,
        valueA: valA,
        valueB: valB,
        hasChanged,
        delta,
        deltaPercent,
        formattedValueA,
        formattedValueB,
      });
    }

    // 2. KPI Diff using GoalTargetEvaluator & KPIRegistry
    const aggA = this.getScenarioAggregation(versionIdA);
    const aggB = this.getScenarioAggregation(versionIdB);
    const hasRunsA = aggA.validRunCount > 0;
    const hasRunsB = aggB.validRunCount > 0;

    const kpisToCompare = [
      { id: 'liveARR', baseline: 411840, valA: aggA.metrics.arr.median, valB: aggB.metrics.arr.median },
      { id: 'liveMRR', baseline: 34320, valA: aggA.metrics.mrr.median, valB: aggB.metrics.mrr.median },
      { id: 'liveCustomers', baseline: 66, valA: aggA.metrics.customers.median, valB: aggB.metrics.customers.median },
      { id: 'liveWonDeals', baseline: 0, valA: aggA.metrics.wonDeals.median, valB: aggB.metrics.wonDeals.median },
    ];

    const kpiComparisons: KPIComparisonItem[] = kpisToCompare.map((item) => {
      const kpiDef = KPIRegistry.getKPI(item.id);
      const defaultTargetValue =
        item.id === 'liveARR'
          ? 500000
          : item.id === 'liveMRR'
          ? 41666
          : item.id === 'liveCustomers'
          ? 80
          : 15;
      const target = targets?.[item.id] || { kpiId: item.id, targetValue: defaultTargetValue };

      const comparisonAB =
        hasRunsA && hasRunsB
          ? GoalTargetEvaluator.computeBaselineComparison(item.id, item.valB, item.valA)
          : undefined;
      const comparisonBaselineA = hasRunsA
        ? GoalTargetEvaluator.computeBaselineComparison(item.id, item.valA, item.baseline)
        : undefined;
      const comparisonBaselineB = hasRunsB
        ? GoalTargetEvaluator.computeBaselineComparison(item.id, item.valB, item.baseline)
        : undefined;

      const goalEvaluationA = hasRunsA
        ? GoalTargetEvaluator.evaluateGoalTarget(item.id, item.valA, target)
        : undefined;
      const goalEvaluationB = hasRunsB
        ? GoalTargetEvaluator.evaluateGoalTarget(item.id, item.valB, target)
        : undefined;

      return {
        kpiId: item.id,
        label: kpiDef.label,
        unit: kpiDef.unit,
        direction: kpiDef.direction,
        baselineValue: item.baseline,
        valueA: item.valA,
        valueB: item.valB,
        hasResultA: hasRunsA,
        hasResultB: hasRunsB,
        comparisonAB,
        comparisonBaselineA,
        comparisonBaselineB,
        goalEvaluationA,
        goalEvaluationB,
      };
    });

    // 3. Structured Summary Explanation
    const changedParams = parameterDiffs.filter((p) => p.hasChanged);
    const arrComp = kpiComparisons.find((k) => k.kpiId === 'liveARR')?.comparisonAB;

    let summaryExplanation = '';
    if (!hasRunsA && !hasRunsB) {
      summaryExplanation = `Vergleich v${versionA.versionNumber} ➔ v${versionB.versionNumber}: ${
        changedParams.length === 0 ? 'Keine Parameterunterschiede' : `${changedParams.length} Parameter geändert (${changedParams.map((p) => p.label).join(', ')})`
      }. Beide Versionen wurden noch nicht simuliert (0 Runs).`;
    } else if (hasRunsA && !hasRunsB) {
      summaryExplanation = `Vergleich v${versionA.versionNumber} ➔ v${versionB.versionNumber}: ${
        changedParams.length === 0 ? 'Keine Parameterunterschiede' : `${changedParams.length} Parameter geändert (${changedParams.map((p) => p.label).join(', ')})`
      }. Version ${versionB.versionNumber} wurde noch nicht simuliert (Simulation ausstehend).`;
    } else if (!hasRunsA && hasRunsB) {
      summaryExplanation = `Vergleich v${versionA.versionNumber} ➔ v${versionB.versionNumber}: ${
        changedParams.length === 0 ? 'Keine Parameterunterschiede' : `${changedParams.length} Parameter geändert (${changedParams.map((p) => p.label).join(', ')})`
      }. Version ${versionA.versionNumber} besitzt noch keine Simulationsläufe.`;
    } else {
      summaryExplanation =
        changedParams.length === 0
          ? `Keine Parameterunterschiede zwischen Version ${versionA.versionNumber} und Version ${versionB.versionNumber}.`
          : `Vergleich v${versionA.versionNumber} ➔ v${versionB.versionNumber}: ${
              changedParams.length
            } Parameter geändert (${changedParams.map((p) => p.label).join(', ')}). ARR-Differenz: ${
              arrComp?.absoluteDelta && arrComp.absoluteDelta > 0 ? '+' : ''
            }${arrComp?.absoluteDelta.toLocaleString('de-DE')} € (${arrComp?.percentChange}%).`;
    }

    return {
      versionA,
      versionB,
      hasRunsA,
      hasRunsB,
      validRunCountA: aggA.validRunCount,
      validRunCountB: aggB.validRunCount,
      parameterDiffs,
      kpiComparisons,
      summaryExplanation,
    };
  }
}

export const scenarioService: ScenarioService = ScenarioService.getInstance();
