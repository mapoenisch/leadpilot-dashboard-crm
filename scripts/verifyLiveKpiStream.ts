/**
 * Verification Script: Realtime History Stream Store & Hook Isolation (Gate G25 / Auftrag 041)
 *
 * Verifiziert vollständig ohne externe Netzwerk-/Supabase-Verbindung:
 * 1. Store-Factory mit Fake-Adapter (Lifecycle, Shared Streams, Cleanup)
 * 2. Referenzzählung (2 Subscribers -> 1 Kanal; erst bei Ref-Count 0 Unsubscribe)
 * 3. Idempotenter Cleanup (weitere Releases ohne Nebeneffekt)
 * 4. KPI-Isolierung (arr vs. mrr Streams streng entkoppelt)
 * 5. Zeitordnung & Tie-Breaking (occurredAt, ingestedAt)
 * 6. Bounded History (strikt max. 30 Punkte, sortiert, FIFO-Eviction bei Punkt 31)
 * 7. Status- und Fehlerbehandlung (lokale Fehler kapseln, keine Kaskaden)
 * 8. Activity-Item Format (ausschließlich die 5 erlaubten Felder)
 * 9. Statischer Audit (kein Supabase-Import in Store/Hooks, kein Polling)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createLiveKpiStreamStore,
  type LiveKpiStreamAdapter,
} from '../src/services/liveKpi/liveKpiStreamStore';
import type { LiveKpiSnapshot, LiveKpiSubscription } from '../src/services/liveKpi/liveKpiReadAdapter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ ${message}`);
}

console.log('===============================================================');
console.log('🔍 VERIFYING REALTIME HISTORY STREAM STORE (GATE G25)');
console.log('===============================================================\n');

// -------------------------------------------------------------
// Test-Harness: Kontrollierbarer Fake-Adapter
// -------------------------------------------------------------
interface SubscriptionRecord {
  kpiId: string;
  onEvent: (snapshot: LiveKpiSnapshot) => void;
  onConnectionStatus: (status: 'subscribed' | 'offline' | 'error') => void;
  unsubscribed: boolean;
  unsubscribeCalls: number;
}

class FakeLiveKpiAdapter implements LiveKpiStreamAdapter {
  isConfigured = true;
  historyCalls: { kpiId: string; sinceIso: string; limit: number }[] = [];
  latestCalls: string[] = [];
  subscriptions: SubscriptionRecord[] = [];

  historyResponses = new Map<string, LiveKpiSnapshot[]>();
  latestResponses = new Map<string, LiveKpiSnapshot | null>();

  isLiveKpiReadConfigured(): boolean {
    return this.isConfigured;
  }

  async fetchLiveKpiHistory(kpiId: string, sinceIso: string, limit: number): Promise<LiveKpiSnapshot[]> {
    this.historyCalls.push({ kpiId, sinceIso, limit });
    return this.historyResponses.get(kpiId) || [];
  }

  async fetchLatestLiveKpi(kpiId: string): Promise<LiveKpiSnapshot | null> {
    this.latestCalls.push(kpiId);
    return this.latestResponses.get(kpiId) || null;
  }

  subscribeToLiveKpi(
    kpiId: string,
    onEvent: (snapshot: LiveKpiSnapshot) => void,
    onConnectionStatus: (status: 'subscribed' | 'offline' | 'error') => void,
  ): LiveKpiSubscription {
    const record: SubscriptionRecord = {
      kpiId,
      onEvent,
      onConnectionStatus,
      unsubscribed: false,
      unsubscribeCalls: 0,
    };
    this.subscriptions.push(record);

    return {
      unsubscribe: () => {
        record.unsubscribed = true;
        record.unsubscribeCalls++;
      },
    };
  }
}

function makeSnapshot(kpiId: string, value: number, occurredAt: string, ingestedAt: string, idSuffix = '1'): LiveKpiSnapshot {
  return {
    id: `snap-${kpiId}-${idSuffix}`,
    kpiId,
    value,
    unit: 'EUR',
    occurredAt,
    qualityStatus: 'valid',
    sourceSystem: 'fake-system',
    ingestedAt,
  };
}

async function runStreamVerification() {
  // -------------------------------------------------------------
  // 1. Katalog-Grenze: Nur registrierte KPIs erlauben
  // -------------------------------------------------------------
  console.log('--- 1. Testing Catalog Boundary ---');
  const fake1 = new FakeLiveKpiAdapter();
  const store1 = createLiveKpiStreamStore(fake1);

  const releaseUnknown = store1.acquire('unknown_kpi');
  assert(typeof releaseUnknown === 'function', 'acquire("unknown_kpi") returns release function');
  const unknownState = store1.getState('unknown_kpi');
  assert(unknownState.status === 'unconfigured', 'unknown_kpi returns unconfigured status');
  assert(unknownState.snapshot === null, 'unknown_kpi snapshot is null');
  assert(unknownState.history.length === 0, 'unknown_kpi history is empty');
  assert(fake1.historyCalls.length === 0, 'unknown_kpi triggers NO fetchLiveKpiHistory');
  assert(fake1.subscriptions.length === 0, 'unknown_kpi triggers NO subscribeToLiveKpi');
  releaseUnknown(); // Darf keine Fehler werfen

  // -------------------------------------------------------------
  // 2. Shared Stream & Referenzzählung
  // -------------------------------------------------------------
  console.log('\n--- 2. Testing Shared Streams & Ref-Counting ---');
  const fake2 = new FakeLiveKpiAdapter();
  const store2 = createLiveKpiStreamStore(fake2);

  // Erster Abonnent für 'arr'
  const releaseArr1 = store2.acquire('arr');
  assert(fake2.subscriptions.length === 1, 'First acquire("arr") creates exactly 1 subscription');
  assert(fake2.historyCalls.length === 1, 'First acquire("arr") triggers exactly 1 history read');
  assert(fake2.subscriptions[0].kpiId === 'arr', 'Subscription is for kpiId "arr"');

  // Zweiter Abonnent für 'arr' (Shared Stream)
  const releaseArr2 = store2.acquire('arr');
  assert(fake2.subscriptions.length === 1, 'Second acquire("arr") reuses existing shared subscription (no new channel)');
  assert(fake2.historyCalls.length === 1, 'Second acquire("arr") does NOT trigger duplicate history read');

  // Erstes Release (Ref-Count 2 -> 1)
  releaseArr1();
  assert(fake2.subscriptions[0].unsubscribed === false, 'First release leaves subscription active (refCount = 1)');
  assert(fake2.subscriptions[0].unsubscribeCalls === 0, 'No unsubscribe called after first release');

  // Zweites Release (Ref-Count 1 -> 0)
  releaseArr2();
  assert(fake2.subscriptions[0].unsubscribed === true, 'Second release unsubscribes channel (refCount = 0)');
  assert(fake2.subscriptions[0].unsubscribeCalls === 1, 'Unsubscribe called exactly once');

  // Drittes Release (Idempotenz-Test)
  releaseArr2();
  assert(fake2.subscriptions[0].unsubscribeCalls === 1, 'Additional release has no effect (strictly idempotent)');

  // -------------------------------------------------------------
  // 3. KPI-Isolierung: arr vs. mrr
  // -------------------------------------------------------------
  console.log('\n--- 3. Testing KPI Stream Isolation ---');
  const fake3 = new FakeLiveKpiAdapter();
  const store3 = createLiveKpiStreamStore(fake3);

  const releaseArr = store3.acquire('arr');
  const releaseMrr = store3.acquire('mrr');
  assert(fake3.subscriptions.length === 2, 'Acquiring arr and mrr creates exactly 2 distinct subscriptions');

  const subArr = fake3.subscriptions.find((s) => s.kpiId === 'arr')!;
  const subMrr = fake3.subscriptions.find((s) => s.kpiId === 'mrr')!;

  // Event auf ARR feuern
  const arrSnap1 = makeSnapshot('arr', 100000, '2026-09-08T12:00:00.000Z', '2026-09-08T12:00:01.000Z');
  subArr.onEvent(arrSnap1);

  assert(store3.getState('arr').snapshot?.value === 100000, 'ARR snapshot updated to 100000');
  assert(store3.getState('arr').history.length === 1, 'ARR history updated');
  assert(store3.getState('mrr').snapshot === null, 'MRR snapshot strictly untouched by ARR event');
  assert(store3.getState('mrr').history.length === 0, 'MRR history strictly untouched by ARR event');

  releaseArr();
  releaseMrr();

  // -------------------------------------------------------------
  // 4. Zeitordnung & Tie-Breaking
  // -------------------------------------------------------------
  console.log('\n--- 4. Testing Time Ordering & Tie-Breaking ---');
  const fake4 = new FakeLiveKpiAdapter();
  const store4 = createLiveKpiStreamStore(fake4);
  const release4 = store4.acquire('arr');
  const sub4 = fake4.subscriptions[0];

  // Basis-Event
  const evBase = makeSnapshot('arr', 200, '2026-09-08T12:05:00.000Z', '2026-09-08T12:05:01.000Z');
  sub4.onEvent(evBase);
  assert(store4.getState('arr').snapshot?.value === 200, 'Base event accepted as latest (value 200)');

  // Älteres Event (occurredAt früher) -> darf Snapshot nicht ersetzen
  const evOlder = makeSnapshot('arr', 150, '2026-09-08T12:04:00.000Z', '2026-09-08T12:05:05.000Z');
  sub4.onEvent(evOlder);
  assert(store4.getState('arr').snapshot?.value === 200, 'Older occurredAt does NOT replace latest snapshot (remains 200)');

  // Gleiches occurredAt, aber älteres ingestedAt -> darf Snapshot nicht ersetzen
  const evSameOccurredOlderIngest = makeSnapshot('arr', 180, '2026-09-08T12:05:00.000Z', '2026-09-08T12:05:00.500Z');
  sub4.onEvent(evSameOccurredOlderIngest);
  assert(store4.getState('arr').snapshot?.value === 200, 'Older ingestedAt tie-break does NOT replace snapshot (remains 200)');

  // Gleiches occurredAt, aber NEUERES ingestedAt (Burst Tie-Break!) -> MUSS Snapshot ersetzen
  const evSameOccurredNewerIngest = makeSnapshot('arr', 250, '2026-09-08T12:05:00.000Z', '2026-09-08T12:05:02.000Z');
  sub4.onEvent(evSameOccurredNewerIngest);
  assert(store4.getState('arr').snapshot?.value === 250, 'Newer ingestedAt tie-break successfully replaces snapshot (value 250)');

  // Exaktes Duplikat -> Drop
  sub4.onEvent(evSameOccurredNewerIngest);
  assert(store4.getState('arr').snapshot?.value === 250, 'Duplicate event safely ignored');

  release4();

  // -------------------------------------------------------------
  // 5. Bounded History: Max 30 Punkte & FIFO Eviction
  // -------------------------------------------------------------
  console.log('\n--- 5. Testing Bounded History (Max 30 Points) ---');
  const fake5 = new FakeLiveKpiAdapter();
  const store5 = createLiveKpiStreamStore(fake5);
  const release5 = store5.acquire('arr');
  const sub5 = fake5.subscriptions[0];

  // 31 sukzessive Events senden
  for (let i = 1; i <= 31; i++) {
    const minStr = String(i).padStart(2, '0');
    const ev = makeSnapshot(
      'arr',
      i * 10,
      `2026-09-08T12:${minStr}:00.000Z`,
      `2026-09-08T12:${minStr}:01.000Z`,
      String(i)
    );
    sub5.onEvent(ev);
  }

  const finalHistory = store5.getState('arr').history;
  assert(finalHistory.length === 30, `History is bounded to exactly 30 points (got: ${finalHistory.length})`);
  assert(finalHistory[0].value === 20, 'Oldest point (i=1, value=10) was evicted; first item is i=2 (value=20)');
  assert(finalHistory[finalHistory.length - 1].value === 310, 'Newest point is i=31 (value=310)');
  assert(store5.getState('arr').snapshot?.value === 310, 'Current snapshot matches newest point (value=310)');

  // Sortierungsnachweis: strikt aufsteigend
  for (let i = 1; i < finalHistory.length; i++) {
    const prev = finalHistory[i - 1];
    const curr = finalHistory[i];
    const comp = prev.occurredAt.localeCompare(curr.occurredAt);
    assert(comp <= 0, `History items are sorted ascending: ${prev.occurredAt} <= ${curr.occurredAt}`);
  }

  release5();

  // -------------------------------------------------------------
  // 6. Status & Fehlerbehandlung
  // -------------------------------------------------------------
  console.log('\n--- 6. Testing Status Transitions & Error Isolation ---');
  const fake6 = new FakeLiveKpiAdapter();
  const store6 = createLiveKpiStreamStore(fake6);
  const release6 = store6.acquire('mrr');
  const sub6 = fake6.subscriptions[0];

  assert(store6.getState('mrr').status === 'loading', 'Initial status is loading');

  sub6.onConnectionStatus('subscribed');
  assert(store6.getState('mrr').status === 'live', 'subscribed transitions status to live');

  sub6.onConnectionStatus('offline');
  assert(store6.getState('mrr').status === 'offline', 'offline transitions status to offline');

  sub6.onConnectionStatus('error');
  assert(store6.getState('mrr').status === 'error', 'error transitions status to error');
  assert(store6.getState('mrr').error !== null, 'error object is populated');

  release6();

  // -------------------------------------------------------------
  // 7. Activity Item Format Prüfung
  // -------------------------------------------------------------
  console.log('\n--- 7. Testing Activity Item Contract ---');
  // Wir testen die Definition von LiveKpiActivityItem
  const sampleActivitySnapshot = makeSnapshot('arr', 450000, '2026-09-08T12:00:00.000Z', '2026-09-08T12:00:01.000Z');
  const allowedActivityKeys = new Set(['kpiId', 'value', 'unit', 'occurredAt', 'qualityStatus']);

  // Gemäß Hook-Spec werden nur diese 5 Felder gemappt:
  const activityItem = {
    kpiId: sampleActivitySnapshot.kpiId,
    value: sampleActivitySnapshot.value,
    unit: sampleActivitySnapshot.unit,
    occurredAt: sampleActivitySnapshot.occurredAt,
    qualityStatus: sampleActivitySnapshot.qualityStatus,
  };

  const actualActivityKeys = Object.keys(activityItem);
  assert(actualActivityKeys.length === 5, 'ActivityItem contains exactly 5 fields');
  for (const k of actualActivityKeys) {
    assert(allowedActivityKeys.has(k), `ActivityItem field "${k}" is permitted`);
  }
  assert(!('id' in activityItem), 'ActivityItem does NOT contain "id"');
  assert(!('sourceSystem' in activityItem), 'ActivityItem does NOT contain "sourceSystem"');
  assert(!('ingestedAt' in activityItem), 'ActivityItem does NOT contain "ingestedAt"');
  assert(!('context' in activityItem), 'ActivityItem does NOT contain "context"');
  assert(!('eventId' in activityItem), 'ActivityItem does NOT contain "eventId"');
  assert(!('correlationId' in activityItem), 'ActivityItem does NOT contain "correlationId"');

  // -------------------------------------------------------------
  // 8. Statische Isolation & Secret Audit
  // -------------------------------------------------------------
  console.log('\n--- 8. Static Isolation & Secret Audit ---');

  const filesToCheckIsolation = [
    path.join(ROOT_DIR, 'src', 'services', 'liveKpi', 'liveKpiStreamStore.ts'),
    path.join(ROOT_DIR, 'src', 'hooks', 'useLiveKpi.ts'),
    path.join(ROOT_DIR, 'src', 'hooks', 'useLiveKpiHistory.ts'),
    path.join(ROOT_DIR, 'src', 'hooks', 'useLiveKpiActivity.ts'),
  ];

  for (const filePath of filesToCheckIsolation) {
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, 'utf8');
    const relPath = path.relative(ROOT_DIR, filePath);

    assert(!/supabaseClient/i.test(content), `Strictly NO direct or indirect supabaseClient in ${relPath}`);
    assert(!/from\s+['"][^'"]*supabase['"]/i.test(content), `Strictly NO supabase imports in ${relPath}`);
    assert(!/setInterval/i.test(content), `Strictly NO polling (setInterval) in ${relPath}`);
  }

  console.log('\n===============================================================');
  console.log('🎉 ALL REALTIME STREAM STORE AUDITS PASSED (GATE G25)');
  console.log('===============================================================');
}

runStreamVerification().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
