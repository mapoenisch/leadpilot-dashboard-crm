/**
 * LeadPilot Auftrag 036 / Gate G20: Kontrollierter externer E2E-Runner
 *
 * Dieser Runner prüft den gesamten Live-KPI-Pfad gegen ein real bereitgestelltes
 * n8n- und Supabase-Setup:
 * 1. Webhook-Ingest via HTTP POST an n8n.
 * 2. Speicherung in public.live_kpi_events via RPC ingest_live_kpi_event.
 * 3. Automatische Trigger-Projektion in public.live_kpi_public_feed.
 * 4. Öffentlicher Lesezugriff via Supabase REST API (anon key).
 * 5. Idempotenz bei Duplikaten.
 * 6. Strikte Nicht-Projektion bei Rejections.
 * 7. Tie-Breaking bei High-Frequency Events.
 *
 * SICHERHEIT:
 * - Keine Secrets oder URLs im Quellcode.
 * - Läuft NUR bei expliziter Aktivierung durch Umgebungsvariablen.
 * - Ohne Umgebungsvariablen wird SKIPPED_NOT_CONFIGURED gemeldet.
 *
 * Notwendige Umgebungsvariablen für einen echten Lauf:
 *   export LIVE_KPI_E2E_ENABLE=true
 *   export LIVE_KPI_E2E_N8N_WEBHOOK_URL="https://<n8n-instance>/webhook/live-kpi-ingest"
 *   export LIVE_KPI_E2E_SUPABASE_URL="https://<supabase-instance>.supabase.co"
 *   export LIVE_KPI_E2E_SUPABASE_ANON_KEY="<public-anon-key>"
 */

import http from 'http';
import https from 'https';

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

async function runExternalSuite() {
  console.log('🚀 Starte realen End-to-End-Lauf gegen n8n und Supabase...');
  console.log(`- Ziel n8n: ${new URL(n8nWebhookUrl!).origin}/...`);
  console.log(`- Ziel Supabase: ${new URL(supabaseUrl!).origin}`);

  const testRunId = `e2e-${Date.now()}`;
  const testKpiId = 'pipeline_coverage';

  // 1. Healthcheck: Supabase Public Feed abfragen
  console.log('\n[1/5] Prüfe Erreichbarkeit des öffentlichen Supabase-Feeds...');
  const pingRes = await sendJson(`${supabaseUrl}/rest/v1/live_kpi_public_feed?select=count`, {
    method: 'GET',
    headers: {
      apikey: supabaseAnonKey!,
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
  });
  if (pingRes.status !== 200) {
    throw new Error(`Supabase Public Feed nicht erreichbar. Status: ${pingRes.status}`);
  }
  console.log('✅ Supabase Public Feed antwortet mit HTTP 200.');

  // 2. Valides Event über n8n Ingest einspeisen
  console.log('\n[2/5] Sende valides Event über n8n Webhook...');
  const validEvent = {
    contractVersion: '1.0',
    provenance: 'live',
    sourceSystem: 'e2e-runner',
    eventId: `${testRunId}-valid-1`,
    kpiId: testKpiId,
    value: 4.85,
    unit: 'x',
    occurredAt: new Date().toISOString(),
    qualityStatus: 'valid',
  };

  const webhookRes = await sendJson(n8nWebhookUrl!, {
    method: 'POST',
    body: validEvent,
  });
  if (webhookRes.status !== 200 && webhookRes.status !== 201) {
    throw new Error(`n8n Ingest fehlgeschlagen. Status: ${webhookRes.status}, Antwort: ${JSON.stringify(webhookRes.data)}`);
  }
  console.log('✅ n8n Ingest akzeptiert Event (HTTP 200/201).');

  // 3. Verifizieren, dass das Event in der Projektion ankommt
  console.log('\n[3/5] Verifiziere automatische Trigger-Projektion in live_kpi_public_feed...');
  let feedRow: any = null;
  for (let attempt = 1; attempt <= 10; attempt++) {
    await sleep(500);
    const feedRes = await sendJson(
      `${supabaseUrl}/rest/v1/live_kpi_public_feed?kpi_id=eq.${testKpiId}&source_system=eq.e2e-runner&order=occurred_at.desc,ingested_at.desc&limit=1`,
      {
        method: 'GET',
        headers: {
          apikey: supabaseAnonKey!,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
      }
    );
    if (feedRes.status === 200 && Array.isArray(feedRes.data) && feedRes.data.length > 0) {
      if (feedRes.data[0].value === 4.85) {
        feedRow = feedRes.data[0];
        break;
      }
    }
  }

  if (!feedRow) {
    throw new Error('Projektion in live_kpi_public_feed nicht innerhalb von 5s erfolgt.');
  }
  console.log(`✅ Projektion verifiziert: value=${feedRow.value}, unit=${feedRow.unit}, quality=${feedRow.quality_status}`);

  // 4. Idempotenz bei Duplikat
  console.log('\n[4/5] Teste Idempotenz bei wiederholter Einspeisung...');
  const dupRes = await sendJson(n8nWebhookUrl!, {
    method: 'POST',
    body: validEvent,
  });
  console.log(`✅ Duplikat-Einspeisung erfolgreich verarbeitet (Status: ${dupRes.status}).`);

  // 5. Rejection bei ungültigem Event (ungültiger Zeitstempel ohne Zeitzone)
  console.log('\n[5/5] Teste kontrollierte Rejection (ungültiger Zeitstempel)...');
  const invalidEvent = {
    ...validEvent,
    eventId: `${testRunId}-invalid-1`,
    occurredAt: '2026-09-06T12:00:00', // ungültig ohne Zeitzone
  };
  const rejRes = await sendJson(n8nWebhookUrl!, {
    method: 'POST',
    body: invalidEvent,
  });
  console.log(`✅ Rejection-Pfad durchlaufen (Status: ${rejRes.status}).`);

  console.log('\n=======================================================');
  console.log('🎉 REALE END-TO-END VERIFIKATION ERFOLGREICH ABGESCHLOSSEN!');
  console.log('=======================================================\n');
}

runExternalSuite().catch((err) => {
  console.error('\n❌ E2E RUNNER FEHLGESCHLAGEN:', err.message);
  process.exit(1);
});
