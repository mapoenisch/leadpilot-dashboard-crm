import { systemContext } from '../systemContext';
import { ScenarioRepository } from '../scenarioRepository';
import { ScenarioService } from '../scenarioService';

export async function runReproducibilityTest(): Promise<{ success: boolean; log: string[] }> {
  const log: string[] = [];
  let ok = true;

  log.push('=== STARTING AUFTRAG 015 TEST SUITE (GOLDEN RUN DETERMINISTIC REPRODUCIBILITY) ===');

  try {
    systemContext.__overrideForTest({
      now: () => '2026-01-01T00:00:00.000Z',
      nextScenarioId: () => 'scen-fixed',
      nextRunId: (s, v) => `run-fixed-s${s}-v${v}`,
      nextCorrelationId: () => 'corr-fixed',
      newRunSeed: () => 777001,
    });

    const repo = ScenarioRepository.getInstance();
    repo.resetToDefaults();
    const svc = ScenarioService.getInstance();

    const { scenario, version } = svc.createScenario('Golden', 'reproducibility');
    const A = await svc.runScenarioVersion(version.id, 777001, 120);
    const B = await svc.runScenarioVersion(version.id, 777001, 120);

    // 1) Manifeste identisch (alle Quellen injiziert -> byte-gleich)
    ok = assert(log, 'Manifest identical across repeated runs', JSON.stringify(A.run.manifest) === JSON.stringify(B.run.manifest)) && ok;

    // 2) Event-Stream identisch (id, type, correlationId, Reihenfolge)
    const sig = (r: typeof A) => r.events.map((e) => `${e.id}|${e.type}|${e.correlationId}`).join('\n');
    ok = assert(log, 'Event-Stream identical (id, type, correlationId, sequence)', sig(A) === sig(B)) && ok;

    // 3) End-Snapshot / RNG-State identisch
    ok = assert(log, 'End RNG-State identical across runs', A.run.rngState === B.run.rngState) && ok;
    ok = assert(log, 'Final Metrics identical across runs', JSON.stringify(A.run.finalMetrics) === JSON.stringify(B.run.finalMetrics)) && ok;

    // 4) simulationStartDate stammt NICHT aus der Wall-Clock
    ok = assert(log, 'simulationStartDate deterministic (2026-01-01)', A.run.manifest.simulationStartDate === '2026-01-01') && ok;

    // 5) BaselineVersion in Manifest verankert & reproduce bindet Original-Baseline (Auftrag 016)
    ok = assert(log, 'manifest.baselineVersion vorhanden & identisch', Boolean(A.run.manifest.baselineVersion) && A.run.manifest.baselineVersion === B.run.manifest.baselineVersion) && ok;

    const repro = await svc.reproduce(A.run.runId, 120);
    ok = assert(log, 'reproduce() bindet unverändert die Original-BaselineVersion', repro.run.manifest.baselineVersion === A.run.manifest.baselineVersion) && ok;
  } catch (err: any) {
    log.push(`❌ Unexpected error in Reproducibility Test: ${err.message}`);
    ok = false;
  } finally {
    systemContext.__resetForTest();
  }

  log.push('\n=================================================================');
  if (ok) {
    log.push('🎉 ALL AUFTRAG 015 REPRODUCIBILITY TESTS PASSED SUCCESSFULLY!\n');
  } else {
    log.push('⚠️ SOME TESTS FAILED IN AUFTRAG 015 REPRODUCIBILITY TEST SUITE.\n');
  }

  return { success: ok, log };
}

function assert(log: string[], name: string, cond: boolean): boolean {
  log.push(`${cond ? '✅' : '❌'} ${name}`);
  return cond;
}
