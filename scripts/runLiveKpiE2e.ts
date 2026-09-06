/**
 * LeadPilot Auftrag 036 / Gate G20: Kontrollierter externer E2E-Runner
 *
 * Dieser Runner prüft den gesamten Live-KPI-Pfad gegen ein real bereitgestelltes
 * n8n- und Supabase-Setup:
 * 1. Lokale Contract-Validierung jedes Payloads vor dem Versand (G18-Konformität).
 * 2. Webhook-Ingest via HTTP POST an n8n.
 * 3. Automatische Trigger-Projektion in public.live_kpi_public_feed.
 * 4. Öffentlicher Lesezugriff via Supabase REST API (anon key).
 * 5. Idempotenz bei Duplikaten (Verifikation unveränderter Feed-Zeilenzahl).
 * 6. Strikte Nicht-Projektion bei Rejections (Verifikation unveränderter Feed-Zeilenzahl).
 * 7. Deterministisches Tie-Breaking bei High-Frequency Events mit gleichem occurred_at.
 *
 * SICHERHEIT:
 * - Keine Secrets oder URLs im Quellcode.
 * - Läuft NUR bei expliziter Aktivierung durch Umgebungsvariablen.
 * - Ohne Umgebungsvariablen wird SKIPPED_NOT_CONFIGURED gemeldet.
 * - Bei Fehlern werden keine rohen Remote-Antworten in die Logs geschrieben.
 */

import http from 'http';
import https from 'https';
import { validateLiveKpiEvent } from '../src/services/liveKpi/liveKpiContract.js';

console.log('=======================================================');
console.log('🌐 AUFTRAG 036 / GATE G20: EXTERNER E2E REALTIME RUNNER');
console.log('=======================================================\n');

const isEnabled = process.env.LIVE_KPI_E2E_ENABLE === 'true';
const n8nWebhookUrl = process.env.LIVE_KPI_E2E_N8N_WEBHOOK_URL;
const supabaseUrl = process.env.LIVE_KPI_E2E_SUPABASE_URL;
const supabaseAnonKey = process.env.LIVE_KPI_E2E_SUPABASE_ANON_KEY;

function maskSecret(val: string | undefined): string {
  if (!val) return '(not set)';
  if (val.length <= 8) return '***';
  return `${val.substring(0, 4)}...${val.substring(val.length - 4)}`;
}

if (!isEnabled || !n8nWebhookUrl || !supabaseUrl || !supabaseAnonKey) {
  console.log('ℹ️  STATUS: SKIPPED_NOT_CONFIGURED');
  console.log('-------------------------------------------------------');
  console.log('Der externe End-to-End-Testlauf wurde übersprungen, da keine');
  console.log('vollständige externe Testumgebung konfiguriert ist.');
  console.log('');
  console.log('Status der Umgebungsvariablen:');
  console.log(`- LIVE_KPI_E2E_ENABLE:           ${isEnabled ? 'true' : 'false (benötigt: true)'}`);
  console.log(`- LIVE_KPI_E2E_N8N_WEBHOOK_URL:  ${maskSecret(n8nWebhookUrl)}`);
  console.log(`- LIVE_KPI_E2E_SUPABASE_URL:     ${maskSecret(supabaseUrl)}`);
  console.log(`- LIVE_KPI_E2E_SUPABASE_ANON_KEY: ${maskSecret(supabaseAnonKey)}`);
  console.log('');
  console.log('Zur Durchführung eines realen E2E-Laufs: Siehe Dokumentation in tools/n8n/README.md');
  console.log('Es wird kein Schein-Erfolg behauptet. Lokaler Preflight läuft separat über:');
  console.log('  npx tsx scripts/verifyLiveKpiE2e.ts');
  console.log('=======================================================\n');
  process.exit(0);
}

// Hilfsfunktion für HTTP/HTTPS-Requests
async function sendJson(urlStr: string, options: { method: string; headers?: Record<string, string>; body?: any }): Promise<{ status: number; data: any }> {
  return new Promise((resolve, reject) => {
    const url = new URL(urlStr);
    const isHttps = url.protocol === 'https:';
    const client = isHttps ? https : http;

    const bodyStr = options.body ? JSON.stringify(options.body) : '';
    const reqHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    if (bodyStr) {
      reqHeaders['Content-Length'] = Buffer.byteLength(bodyStr).toString();
    }

    const req = client.request(
      url,
      {
        method: options.method,
        headers: reqHeaders,
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () => {
          let parsed = null;
          try {
            parsed = JSON.parse(raw);
          } catch {
            parsed = raw;
          }
          resolve({ status: res.statusCode || 0, data: parsed });
        });
      }
    );

    req.on('error', reject);
    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

async function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ ${message}`);
}

async function runExternalSuite() {
  console.log('🚀 Starte realen End-to-End-Lauf gegen n8n und Supabase...');
  console.log(`- Ziel n8n Webhook: ${new URL(n8nWebhookUrl!).origin}/...`);
  console.log(`- Ziel Supabase:    ${new URL(supabaseUrl!).origin}`);

  const testRunId = `e2e-${Date.now()}`;
  const testKpiId = 'pipeline_coverage';
  const testSource = 'e2e-runner';

  const authHeaders = {
    apikey: supabaseAnonKey!,
    Authorization: `Bearer ${supabaseAnonKey}`,
  };

  // 1. Healthcheck: Supabase Public Feed abfragen
  console.log('\n[1/7] Healthcheck: Erreichbarkeit des öffentlichen Supabase-Feeds...');
  const pingRes = await sendJson(`${supabaseUrl}/rest/v1/live_kpi_public_feed?select=count`, {
    method: 'GET',
    headers: authHeaders,
  });
  assert(pingRes.status === 200, `Supabase Public Feed antwortet mit HTTP 200 (Status: ${pingRes.status})`);

  // Hilfsfunktion: Zähle Datensätze im Public Feed für dieses Test-Quellsystem
  async function getFeedCount(): Promise<number> {
    const res = await sendJson(
      `${supabaseUrl}/rest/v1/live_kpi_public_feed?source_system=eq.${testSource}&select=id`,
      {
        method: 'GET',
        headers: authHeaders,
      }
    );
    if (res.status === 200 && Array.isArray(res.data)) {
      return res.data.length;
    }
    return 0;
  }

  // 2. Valides Event vorbereiten, lokal validieren und über n8n einspeisen
  console.log('\n[2/7] Valides Event: Vorab-Vertragsprüfung & Webhook-Ingest...');
  const validEvent = {
    contractVersion: '1.0',
    provenance: 'live' as const,
    sourceSystem: testSource,
    eventId: `${testRunId}-valid-1`,
    correlationId: `${testRunId}-corr-1`,
    kpiId: testKpiId,
    value: 4.85,
    unit: 'x',
    occurredAt: new Date().toISOString(),
    qualityStatus: 'valid' as const,
  };

  // Vorab-Vertragsvalidierung
  const preValidation = validateLiveKpiEvent(validEvent);
  assert(preValidation.valid, `Valides Testevent entspricht dem G18-Vertrag (Fehler: ${preValidation.errorCode || 'keiner'})`);

  const initialFeedCount = await getFeedCount();

  const webhookRes = await sendJson(n8nWebhookUrl!, {
    method: 'POST',
    body: validEvent,
  });
  assert(
    webhookRes.status === 200 || webhookRes.status === 201,
    `n8n Webhook nimmt valides Event an (HTTP ${webhookRes.status})`
  );

  // 3. Verifizieren, dass das Event im Public Feed ankommt
  console.log('\n[3/7] Projektions-Assertion: Exakten Eintrag im Public Feed nachweisen...');
  let feedRow: any = null;
  for (let attempt = 1; attempt <= 10; attempt++) {
    await sleep(500);
    const feedRes = await sendJson(
      `${supabaseUrl}/rest/v1/live_kpi_public_feed?kpi_id=eq.${testKpiId}&source_system=eq.${testSource}&order=occurred_at.desc,ingested_at.desc&limit=1`,
      {
        method: 'GET',
        headers: authHeaders,
      }
    );
    if (feedRes.status === 200 && Array.isArray(feedRes.data) && feedRes.data.length > 0) {
      if (feedRes.data[0].value === 4.85) {
        feedRow = feedRes.data[0];
        break;
      }
    }
  }

  assert(feedRow !== null, 'Event wurde automatisch durch Trigger nach public.live_kpi_public_feed projiziert');
  assert(feedRow.kpi_id === testKpiId, `Feed kpi_id stimmt überein (${feedRow.kpi_id})`);
  assert(feedRow.value === 4.85, `Feed value stimmt überein (${feedRow.value})`);
  assert(feedRow.unit === 'x', `Feed unit stimmt überein (${feedRow.unit})`);
  assert(feedRow.quality_status === 'valid', `Feed quality_status stimmt überein (${feedRow.quality_status})`);
  assert(feedRow.source_system === testSource, `Feed source_system stimmt überein (${feedRow.source_system})`);

  const countAfterFirst = await getFeedCount();
  assert(countAfterFirst === initialFeedCount + 1, `Feed-Zähler um genau 1 erhöht (${countAfterFirst})`);

  // 4. Idempotenz bei Duplikat
  console.log('\n[4/7] Duplikat-Assertion: Unveränderte Feed-Zählung nachweisen...');
  const dupRes = await sendJson(n8nWebhookUrl!, {
    method: 'POST',
    body: validEvent,
  });
  assert(dupRes.status === 200 || dupRes.status === 201, `Duplikat-Einspeisung meldet Erfolg (HTTP ${dupRes.status})`);

  await sleep(1000);
  const countAfterDuplicate = await getFeedCount();
  assert(
    countAfterDuplicate === countAfterFirst,
    `Feed-Zeilenanzahl nach Duplikat exakt unverändert geblieben (${countAfterDuplicate})`
  );

  // 5. Rejection bei ungültigem Event
  console.log('\n[5/7] Rejection-Assertion: Ablehnung & unveränderten Feed nachweisen...');
  const invalidEvent = {
    ...validEvent,
    eventId: `${testRunId}-invalid-1`,
    occurredAt: '2026-09-06T12:00:00', // ungültig ohne Zeitzone
  };

  const invalidPreValidation = validateLiveKpiEvent(invalidEvent);
  assert(!invalidPreValidation.valid, 'Ungültiges Event wird vorab als nicht vertragskonform erkannt');
  assert(
    invalidPreValidation.errorCode === 'INVALID_TIMESTAMP',
    `Fehlercode ist INVALID_TIMESTAMP (erhalten: ${invalidPreValidation.errorCode})`
  );

  const rejRes = await sendJson(n8nWebhookUrl!, {
    method: 'POST',
    body: invalidEvent,
  });
  assert(
    rejRes.status === 422 || (typeof rejRes.data === 'object' && rejRes.data?.status === 'rejected'),
    `Rejection-Pfad durchlaufen (HTTP Status ${rejRes.status})`
  );

  await sleep(1000);
  const countAfterRejection = await getFeedCount();
  assert(
    countAfterRejection === countAfterFirst,
    `Public Feed bleibt nach Rejection absolut unverändert (${countAfterRejection})`
  );

  // 6. High-Frequency Zweier-Burst mit identischem occurred_at (Tie-Break-Nachweis)
  console.log('\n[6/7] Tie-Break-Assertion: Schneller Zweier-Burst mit gleichem occurred_at...');
  const sharedOccurredAt = new Date().toISOString();

  const burstA = {
    contractVersion: '1.0',
    provenance: 'live' as const,
    sourceSystem: testSource,
    eventId: `${testRunId}-burst-a`,
    correlationId: `${testRunId}-corr-burst-a`,
    kpiId: testKpiId,
    value: 5.10,
    unit: 'x',
    occurredAt: sharedOccurredAt,
    qualityStatus: 'valid' as const,
  };

  const burstB = {
    contractVersion: '1.0',
    provenance: 'live' as const,
    sourceSystem: testSource,
    eventId: `${testRunId}-burst-b`,
    correlationId: `${testRunId}-corr-burst-b`,
    kpiId: testKpiId,
    value: 5.30,
    unit: 'x',
    occurredAt: sharedOccurredAt, // EXAKT identischer Zeitstempel
    qualityStatus: 'valid' as const,
  };

  assert(validateLiveKpiEvent(burstA).valid, 'Burst A ist vertragskonform');
  assert(validateLiveKpiEvent(burstB).valid, 'Burst B ist vertragskonform');

  // Sende A, dann mit 200ms Abstand B
  const resA = await sendJson(n8nWebhookUrl!, { method: 'POST', body: burstA });
  assert(resA.status === 200 || resA.status === 201, 'Burst A erfolgreich eingespeist');
  await sleep(200);
  const resB = await sendJson(n8nWebhookUrl!, { method: 'POST', body: burstB });
  assert(resB.status === 200 || resB.status === 201, 'Burst B erfolgreich eingespeist');

  // Warte auf Trigger-Projektion und prüfe Endwert
  let latestBurstRow: any = null;
  for (let attempt = 1; attempt <= 10; attempt++) {
    await sleep(500);
    const feedRes = await sendJson(
      `${supabaseUrl}/rest/v1/live_kpi_public_feed?kpi_id=eq.${testKpiId}&source_system=eq.${testSource}&order=occurred_at.desc,ingested_at.desc&limit=1`,
      {
        method: 'GET',
        headers: authHeaders,
      }
    );
    if (feedRes.status === 200 && Array.isArray(feedRes.data) && feedRes.data.length > 0) {
      latestBurstRow = feedRes.data[0];
      if (latestBurstRow.value === 5.30) {
        break;
      }
    }
  }

  assert(latestBurstRow !== null, 'Burst-Eintrag in Projektion gefunden');
  assert(
    latestBurstRow.value === 5.30,
    `Deterministischer Tie-Break nach ingested_at erfolgreich: neuester Wert ist 5.30 (erhalten: ${latestBurstRow?.value})`
  );

  // 7. Client-Snapshot-Kompatibilität für useLiveKpi & LiveKpiCard
  console.log('\n[7/7] Client-Kompatibilitäts-Assertion: Snapshot-Format für useLiveKpi & LiveKpiCard...');
  assert(typeof latestBurstRow.kpi_id === 'string' && latestBurstRow.kpi_id === testKpiId, 'Snapshot kpiId ist string');
  assert(typeof latestBurstRow.value === 'number' && !isNaN(latestBurstRow.value), 'Snapshot value ist gültige Zahl');
  assert(typeof latestBurstRow.unit === 'string' && latestBurstRow.unit.length > 0, 'Snapshot unit ist string');
  assert(typeof latestBurstRow.occurred_at === 'string' && !isNaN(new Date(latestBurstRow.occurred_at).getTime()), 'Snapshot occurredAt ist gültiger Zeitstempel');
  assert(latestBurstRow.quality_status === 'valid' || latestBurstRow.quality_status === 'degraded', 'Snapshot qualityStatus ist valid|degraded');
  assert(typeof latestBurstRow.source_system === 'string', 'Snapshot sourceSystem ist string');
  assert(typeof latestBurstRow.ingested_at === 'string' && !isNaN(new Date(latestBurstRow.ingested_at).getTime()), 'Snapshot ingestedAt ist gültiger Zeitstempel');

  console.log('\n=======================================================');
  console.log('🎉 REALE EXTERNE END-TO-END VERIFIKATION ERFOLGREICH BELEGT!');
  console.log('=======================================================\n');
}

runExternalSuite().catch((err) => {
  // P2: Sanitierte Fehlerausgabe ohne interne Payload-Dumps
  console.error('\n❌ EXTERNER E2E RUNNER FEHLGESCHLAGEN:');
  console.error(`  Grund: ${err.message || 'Unerwarteter Verbindungsfehler'}`);
  process.exit(1);
});
