import { DeterministicRNG } from './prng';
import { SimulationEngine, TickInput, TickOutput } from './engine';
import { SimulationClock, SimulationEventRules } from './eventRules';
import { parameterRegistry } from './parameterRegistry';
import { PreflightValidator } from './preflightValidator';
import {
  DEFAULT_BASE_2026_PARAMETERS,
  DEFAULT_BASE_2026_SCENARIO_ID,
  DEFAULT_BASE_2026_VERSION_ID,
  ScenarioRepository,
  scenarioRepository,
} from './scenarioRepository';
import { MonteCarloAggregator } from './monteCarloAggregator';
import { SnapshotPruningManager } from './snapshotPruningManager';
import { ISnapshotRepository } from '../services/db/ISnapshotRepository';
import { ScenarioAggregationResult, TimeSeriesPoint } from '../types/aggregation';
import {
  RunManifest,
  Scenario,
  ScenarioError,
  ScenarioParameters,
  ScenarioVersion,
  SimulationRun,
} from '../types/scenario';
import {
  SimulationActivity,
  SimulationDeal,
  SimulationEvent,
  SimulationLead,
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
    const randomSeed = Math.floor(Math.random() * 899999) + 100000;
    const scenarioId = `scen-${randomSeed}`;
    const versionId = `ver-${scenarioId}-v1`;
    const nowIso = new Date().toISOString();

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
    const nowIso = new Date().toISOString();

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
  public runScenarioVersion(
    versionId: string,
    seedOverride?: number,
    targetTicks = 50
  ): RunExecutionResult {
    const version = this.repo.getVersion(versionId);
    if (!version) {
      throw new ScenarioError('NOT_FOUND', `Szenarioversion "${versionId}" wurde nicht gefunden.`);
    }

    const seed = seedOverride ?? Math.floor(Math.random() * 899999) + 100000;

    // Run side-effect-free Preflight Validation
    const preflight = PreflightValidator.validateRun(versionId, seed, this.repo, parameterRegistry);
    if (!preflight.valid) {
      const errorMsg = preflight.errors.map((e) => e.message).join('; ');
      // Check if max runs limit was exceeded to preserve ScenarioError code
      const isMaxRuns = preflight.errors.some((e) => e.code === 'MAX_RUNS_EXCEEDED');
      throw new ScenarioError(isMaxRuns ? 'MAX_RUNS_EXCEEDED' : 'VALIDATION_ERROR', `Preflight-Validierung fehlgeschlagen: ${errorMsg}`);
    }

    const rng = new DeterministicRNG(seed);
    const initialRngState = rng.getState();
    const runId = `run-s${seed}-v${version.versionNumber}-${Math.floor(Math.random() * 1000)}`;
    const nowIso = new Date().toISOString();

    // 1. Create immutable RunManifest
    const manifest: RunManifest = Object.freeze({
      runId,
      scenarioId: version.scenarioId,
      scenarioVersionId: version.id,
      seed,
      initialRngState,
      modelVersion: '1.0.0-v1',
      schemaVersion: '1.0.0',
      baselineVersion: 'Faktenblatt_v1.1',
      createdAt: nowIso,
      simulationStartDate: '01.01.2026',
      targetTicks,
      parameters: Object.freeze(JSON.parse(JSON.stringify(version.parameters))),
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

    // 3. Execute ticks using strictly SimulationEngine.executeTick()
    let queueEntries: any[] = [];
    let csQueueEntries: any[] = [];

    for (let i = 0; i < targetTicks; i++) {
      const output: TickOutput = SimulationEngine.executeTick({
        state: currentState,
        rng,
        leads,
        opportunities,
        deals,
        activities,
        salesRepCount: manifest.parameters.salesRepCount,
        csRepCount: manifest.parameters.csRepCount,
        churnRateMonthly: manifest.parameters.churnRateMonthly,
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
    const completedAtIso = new Date().toISOString();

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
    };

    // Save run to repository
    this.repo.saveRun(run);

    // If snapshot repository is registered, trigger deterministic post-run pruning
    if (this.snapshotRepo) {
      SnapshotPruningManager.pruneRunSnapshots(runId, this.snapshotRepo, targetTicks).catch(() => {});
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
  public reRun(versionId: string, targetTicks = 50): RunExecutionResult {
    const newSeed = Math.floor(Math.random() * 899999) + 100000;
    return this.runScenarioVersion(versionId, newSeed, targetTicks);
  }

  /**
   * Reproduce protocol ("Reproduzieren")
   */
  public reproduce(existingRunId: string, targetTicks = 50): RunExecutionResult {
    const existingRun = this.repo.getRun(existingRunId);
    if (!existingRun) {
      throw new ScenarioError('NOT_FOUND', `Ergebnislauf "${existingRunId}" wurde nicht gefunden.`);
    }

    const { seed, scenarioVersionId } = existingRun.manifest;
    return this.runScenarioVersion(scenarioVersionId, seed, targetTicks);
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
}

export const scenarioService: ScenarioService = ScenarioService.getInstance();
