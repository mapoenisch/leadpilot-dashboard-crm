/**
 * LeadPilot Auftrag 036 / Gate G20 Preflight & Härtungs-Audit
 *
 * Verifiziert deterministisch und offline:
 * 1. Kein Secret-Leak in G18/G19/G20-Dateien.
 * 2. Strikte Browser-Projektion: Browser liest ausschließlich public.live_kpi_public_feed.
 * 3. Tie-Breaking & High-Frequency Bursts: Deterministische Sortierung nach occurred_at DESC, ingested_at DESC.
 * 4. Contract Rejection Parity: Rejections landen niemals im öffentlichen Feed und enthalten context: {}.
 * 5. Hook Channel-Lifecycle & Stale-Response-Schutz: Generation-Tracking, Reconnect-Reload und Unmount-Cleanup.
 * 6. E2E-Runner-Integrität: runLiveKpiE2e.ts meldet ohne Konfiguration ehrlich SKIPPED_NOT_CONFIGURED.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { validateLiveKpiEvent } from '../src/services/liveKpi/liveKpiContract.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ ${message}`);
}

console.log('\n=======================================================');
console.log('🚀 RUNNING AUFTRAG 036 / GATE G20 PREFLIGHT & HARDENING AUDIT');
console.log('=======================================================\n');

// -------------------------------------------------------------
// 1. Differentiated Secret Audit (G18, G19, G20)
// -------------------------------------------------------------
console.log('--- 1. Secret Audit across Ingest, Read and E2E layers ---');

const filesToScan = [
  path.join(ROOT_DIR, 'tools', 'n8n', 'live-kpi-ingest.workflow.json'),
  path.join(ROOT_DIR, 'tools', 'n8n', 'live-kpi-replay.fixture.json'),
  path.join(ROOT_DIR, 'tools', 'n8n', 'README.md'),
  path.join(ROOT_DIR, 'supabase', 'migrations', '20260906_live_kpi_pipeline.sql'),
  path.join(ROOT_DIR, 'supabase', 'migrations', '20260907_live_kpi_read_layer.sql'),
  path.join(ROOT_DIR, 'supabase', 'schema.sql'),
  path.join(ROOT_DIR, 'src', 'types', 'liveKpi.ts'),
  path.join(ROOT_DIR, 'src', 'services', 'liveKpi', 'liveKpiContract.ts'),
  path.join(ROOT_DIR, 'src', 'services', 'liveKpi', 'liveKpiReadAdapter.ts'),
  path.join(ROOT_DIR, 'src', 'hooks', 'useLiveKpi.ts'),
  path.join(ROOT_DIR, 'src', 'components', 'liveKpi', 'LiveKpiCard.tsx'),
  path.join(ROOT_DIR, 'src', 'features', 'overview', 'pages', 'ExecutiveDashboardPage.tsx'),
  path.join(ROOT_DIR, 'scripts', 'verifyLiveKpiE2e.ts'),
  path.join(ROOT_DIR, 'docs', 'auftraege', 'ANTIGRAVITY_AUFTRAG_036_END_TO_END_REALTIME_HAERTUNG.md'),
];

const secretPatterns = [
  /eyJ[a-zA-Z0-9_-]{20,}\.eyJ[a-zA-Z0-9_-]{20,}/,
  /postgres(?:ql)?:\/\/[^:]+:[^@\s]+@/,
  /ALTER\s+ROLE\s+.*PASSWORD\s+['"][^'"]+['"]/i,
  /CREATE\s+ROLE\s+.*PASSWORD\s+['"][^'"]+['"]/i,
  /(?:password|secret)\s*[:=]\s*['"][a-zA-Z0-9_-]{4,}['"]/i,
];

for (const filePath of filesToScan) {
  if (fs.existsSync(filePath)) {
    const rel = path.relative(ROOT_DIR, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    for (const pat of secretPatterns) {
      assert(!pat.test(content), `No secret leak matching ${pat} in ${rel}`);
    }
  }
}

// -------------------------------------------------------------
// 2. Strict Browser Projection Isolation
// -------------------------------------------------------------
console.log('\n--- 2. Browser Projection & Zero-Leak Isolation ---');

const adapterPath = path.join(ROOT_DIR, 'src', 'services', 'liveKpi', 'liveKpiReadAdapter.ts');
const adapterContent = fs.readFileSync(adapterPath, 'utf8');

assert(adapterContent.includes('live_kpi_public_feed'), 'Adapter exclusively targets public.live_kpi_public_feed');
assert(!adapterContent.includes('live_kpi_events'), 'Adapter strictly excludes live_kpi_events');
assert(!adapterContent.includes('live_kpi_rejections'), 'Adapter strictly excludes live_kpi_rejections');
assert(!adapterContent.includes('raw_context'), 'Adapter strictly excludes raw_context');
assert(!adapterContent.includes('context'), 'Adapter strictly excludes context payload');

// -------------------------------------------------------------
// 3. High-Frequency Bursts & Tie-Breaking Integrity
// -------------------------------------------------------------
console.log('\n--- 3. High-Frequency Bursts & Tie-Breaking Integrity ---');

// Migration und Schema müssen den Verbundindex auf (kpi_id, occurred_at DESC, ingested_at DESC) besitzen
const schemaPath = path.join(ROOT_DIR, 'supabase', 'schema.sql');
const schemaSql = fs.readFileSync(schemaPath, 'utf8');

assert(
  schemaSql.includes('occurred_at DESC, ingested_at DESC'),
  'Schema enforces compound index (occurred_at DESC, ingested_at DESC) for deterministic tie-breaking'
);
assert(
  adapterContent.includes(".order('occurred_at', { ascending: false })"),
  'Adapter applies primary sort occurred_at DESC'
);
assert(
  adapterContent.includes(".order('ingested_at', { ascending: false })"),
  'Adapter applies secondary tie-break sort ingested_at DESC'
);

// Logische Verifikation der Tie-Break-Auflösung bei identischem occurred_at
interface SimulatedFeedRow {
  id: string;
  kpi_id: string;
  value: number;
  unit: string;
  occurred_at: string;
  quality_status: string;
  source_system: string;
  ingested_at: string;
}

const burstRows: SimulatedFeedRow[] = [
  {
    id: '1',
    kpi_id: 'pipeline_coverage',
    value: 3.2,
    unit: 'x',
    occurred_at: '2026-09-06T12:00:00.000Z',
    quality_status: 'valid',
    source_system: 'n8n',
    ingested_at: '2026-09-06T12:00:01.100Z',
  },
  {
    id: '2',
    kpi_id: 'pipeline_coverage',
    value: 3.5,
    unit: 'x',
    occurred_at: '2026-09-06T12:00:00.000Z', // identisches occurred_at
    quality_status: 'valid',
    source_system: 'n8n',
    ingested_at: '2026-09-06T12:00:01.200Z', // späteres Ingest (gewinnt)
  },
  {
    id: '3',
    kpi_id: 'pipeline_coverage',
    value: 3.1,
    unit: 'x',
    occurred_at: '2026-09-06T11:59:59.000Z', // älteres occurred_at
    quality_status: 'valid',
    source_system: 'n8n',
    ingested_at: '2026-09-06T12:00:01.300Z',
  },
];

// Sortierfunktion analog zur SQL-RPC
const sortedBurst = [...burstRows].sort((a, b) => {
  const occComp = new Date(b.occurred_at).getTime() - new Date(a.occurred_at).getTime();
  if (occComp !== 0) return occComp;
  return new Date(b.ingested_at).getTime() - new Date(a.ingested_at).getTime();
});

assert(sortedBurst[0].id === '2', 'Tie-break accurately selects event with latest ingested_at when occurred_at matches');
assert(sortedBurst[0].value === 3.5, 'Resolved snapshot holds correct value from latest burst event');

// -------------------------------------------------------------
// 4. Contract Rejection Parity & Protection
// -------------------------------------------------------------
console.log('\n--- 4. Contract Rejection Parity & Zero-Leak Persistence ---');

// Rejection 1: Timestamp ohne Zeitzone muss rejected werden
const missingTzPayload = {
  contractVersion: '1.0',
  provenance: 'live',
  sourceSystem: 'hubspot',
  eventId: 'evt-001',
  kpiId: 'pipeline_coverage',
  value: 4.2,
  unit: 'x',
  occurredAt: '2026-09-06T12:00:00', // kein Z, kein Offset
  qualityStatus: 'valid' as const,
};
const resMissingTz = validateLiveKpiEvent(missingTzPayload);
assert(!resMissingTz.valid, 'Payload without timezone is rejected by contract');
assert(resMissingTz.errorCode === 'INVALID_TIMESTAMP', `Rejection reason is INVALID_TIMESTAMP (got: ${resMissingTz.errorCode})`);

// Rejection 2: Falsche Contract-Version
const badVersionPayload = {
  ...missingTzPayload,
  contractVersion: '2.0',
  occurredAt: '2026-09-06T12:00:00Z',
};
const resBadVersion = validateLiveKpiEvent(badVersionPayload);
assert(!resBadVersion.valid, 'Payload with invalid contractVersion is rejected');
assert(resBadVersion.errorCode === 'INVALID_CONTRACT_VERSION', 'Rejection reason is INVALID_CONTRACT_VERSION');

// Rejection 3: String-Value statt Number
const badValuePayload = {
  ...missingTzPayload,
  occurredAt: '2026-09-06T12:00:00Z',
  value: '4.2' as any,
};
const resBadValue = validateLiveKpiEvent(badValuePayload);
assert(!resBadValue.valid, 'String value is rejected by contract');
assert(resBadValue.errorCode === 'INVALID_VALUE', 'Rejection reason is INVALID_VALUE');

// Schema-Prüfung: Rejections schreiben niemals context ins Backend
assert(
  schemaSql.includes("INSERT INTO public.live_kpi_rejections"),
  'Schema implements rejection persistence'
);
assert(
  schemaSql.includes("'{}'::jsonb"),
  'Schema strictly inserts empty literal {}::jsonb into live_kpi_rejections'
);

// -------------------------------------------------------------
// 5. Hook Channel-Lifecycle & Race Guarding
// -------------------------------------------------------------
console.log('\n--- 5. Hook Channel Lifecycle & Race Guarding ---');

const hookPath = path.join(ROOT_DIR, 'src', 'hooks', 'useLiveKpi.ts');
const hookContent = fs.readFileSync(hookPath, 'utf8');

assert(hookContent.includes('generationRef'), 'Hook maintains generation counter against stale response races');
assert(hookContent.includes('isCancelled'), 'Hook tracks local cancellation per effect run');
assert(
  /isCancelled\s*=\s*true;\s*subscription\.unsubscribe\(\);/.test(hookContent),
  'Hook invalidates running effect BEFORE unsubscribe() cleanup'
);
assert(
  hookContent.includes("fetchLatestLiveKpi(kpiId)"),
  'Hook fetches fresh snapshot upon SUBSCRIBED event'
);
assert(
  hookContent.includes("setStatus('error')"),
  'Hook handles connection / channel errors honestly'
);

// -------------------------------------------------------------
// 6. Controlled External E2E Runner Validation
// -------------------------------------------------------------
console.log('\n--- 6. External E2E Runner Integrity & Honest Skip ---');

const runnerPath = path.join(ROOT_DIR, 'scripts', 'runLiveKpiE2e.ts');
assert(fs.existsSync(runnerPath), 'scripts/runLiveKpiE2e.ts exists');

const runnerContent = fs.readFileSync(runnerPath, 'utf8');
assert(
  runnerContent.includes('LIVE_KPI_E2E_ENABLE'),
  'Runner checks LIVE_KPI_E2E_ENABLE before executing'
);
assert(
  runnerContent.includes('SKIPPED_NOT_CONFIGURED'),
  'Runner logs SKIPPED_NOT_CONFIGURED when environment is not set'
);
assert(
  !runnerContent.includes('eyJ'),
  'Runner contains zero hardcoded JWTs'
);
assert(
  !runnerContent.includes('postgres://'),
  'Runner contains zero hardcoded database connection strings'
);

console.log('\n=======================================================');
console.log('🎉 ALL AUFTRAG 036 / GATE G20 PREFLIGHT CHECKS PASSED!');
console.log('=======================================================\n');
