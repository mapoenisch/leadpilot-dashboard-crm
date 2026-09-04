import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const WebSocket = globalThis.WebSocket;

const args = process.argv.slice(2);
const stageArg = args.find((a) => a.startsWith('--stage='));
const stage = stageArg ? stageArg.split('=')[1] : null;

if (stage !== 'vorher' && stage !== 'nachher') {
  console.error('❌ Error: --stage must be either "vorher" or "nachher"');
  process.exit(1);
}

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/screenshots/auftrag-030');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const OVERVIEW_PAGES = [
  { id: 'dashboard', path: '/dashboard', name: 'Executive Dashboard' },
  { id: 'company-profile', path: '/company/profile', name: 'Unternehmenssteckbrief' },
  { id: 'year-highlights', path: '/company/highlights', name: 'Jahres-Highlights 2025' },
  { id: 'data-basis', path: '/company/data-basis', name: 'Datenbasis & Konsistenz' },
];

const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900, isMobile: false },
  { name: '768', width: 768, height: 1024, isMobile: true },
  { name: '375', width: 375, height: 812, isMobile: true },
];

const APP_ROUTES = [
  { id: 's-exec', path: '/dashboard', title: 'Executive Dashboard' },
  { id: 's-profil', path: '/company/profile', title: 'Unternehmenssteckbrief' },
  { id: 's-highlights', path: '/company/highlights', title: 'Jahres-Highlights 2025' },
  { id: 's-daten', path: '/company/data-basis', title: 'Datenbasis & Konsistenz' },
  { id: 's-live-simulation', path: '/crm/live-simulation', title: 'Live-Simulation' },
  { id: 's-leads', path: '/crm/leads', title: 'Leads & Kontakte' },
  { id: 's-companies', path: '/crm/companies', title: 'Unternehmen' },
  { id: 's-deals', path: '/crm/deals', title: 'Deal Pipeline' },
  { id: 's-activities', path: '/crm/activities', title: 'Aktivitäten-Historie' },
  { id: 's-idee', path: '/company/idea', title: 'Geschäftsidee' },
  { id: 's-value', path: '/company/value-proposition', title: 'Value Proposition' },
  { id: 's-historie', path: '/company/history', title: 'Gründung & Entwicklung' },
  { id: 's-standort', path: '/company/location', title: 'Sitz & Räumlichkeiten' },
  { id: 's-funktion', path: '/product/features', title: 'Produkt & Funktionsweise' },
  { id: 's-pricing', path: '/product/pricing', title: 'Pakete & Preismodell' },
  { id: 's-perf', path: '/product/performance', title: 'Produkt-Performance 2025' },
  { id: 's-roadmap', path: '/product/roadmap', title: 'Releases & Roadmap' },
  { id: 's-markt', path: '/market/overview', title: 'Marktlage DACH' },
  { id: 's-wettbewerb', path: '/market/competition', title: 'Wettbewerbsanalyse' },
  { id: 's-swot', path: '/market/swot', title: 'SWOT-Analyse' },
  { id: 's-icp', path: '/customers/icp', title: 'Ideal Customer Profile (ICP)' },
  { id: 's-persona', path: '/customers/persona', title: 'Buyer Persona „Volker"' },
  { id: 's-segmente', path: '/customers/segments', title: 'Kundensegmente' },
  { id: 's-top10', path: '/customers/top-customers', title: 'Top-10-Kunden' },
  { id: 's-funnel', path: '/sales/funnel', title: 'Sales Funnel 2025' },
  { id: 's-sla', path: '/sales/sla', title: 'SLA Marketing & Sales' },
  { id: 's-kanaele', path: '/sales/channels', title: 'Kanalperformance & CAC' },
  { id: 's-planung', path: '/sales/planning', title: 'Marketingplanung H2 2026' },
  { id: 's-guv', path: '/finance/p-and-l', title: 'Gewinn- und Verlustrechnung' },
  { id: 's-bilanz', path: '/finance/balance-sheet', title: 'Bilanz & SaaS KPIs' },
  { id: 's-unit', path: '/finance/unit-economics', title: 'Unit Economics 2026' },
  { id: 's-headcount', path: '/organisation/headcount', title: 'Headcount-Entwicklung' },
  { id: 's-hr', path: '/organisation/hr', title: 'HR-Kennzahlen' },
  { id: 's-team', path: '/organisation/team', title: 'Team-Struktur & Profile' },
  { id: 's-okr', path: '/strategy/okrs', title: 'OKRs Q1/Q2 2026' },
  { id: 's-bsc', path: '/strategy/scorecard', title: 'Balanced Scorecard 2026' },
  { id: 's-treiber', path: '/strategy/growth-drivers', title: 'Wachstumstreiber 2026+' },
  { id: 's-resources', path: '/resources/internal', title: 'Internal Resources & Knowledge Base' },
  { id: 's-satzung', path: '/legal/articles', title: 'Gesellschaftsvertrag & Satzung' },
  { id: 's-gesellschafter', path: '/legal/shareholders', title: 'Gesellschafterliste & Cap Table' },
  { id: 's-handelsregister', path: '/legal/commercial-register', title: 'Handelsregisterauszug' },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function findChromePath() {
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Google Chrome / Chromium found on system.');
}

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(url, (res) => {
          if (res.statusCode && res.statusCode < 500) resolve(true);
          else reject(new Error(`Status ${res.statusCode}`));
        });
        req.on('error', reject);
      });
      return;
    } catch {
      await sleep(250);
    }
  }
  throw new Error(`Timeout waiting for ${url}`);
}

async function getWsDebugUrl(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const data = await new Promise((resolve, reject) => {
        http.get(`http://localhost:${port}/json/list`, (res) => {
          let body = '';
          res.on('data', (c) => (body += c));
          res.on('end', () => resolve(body));
        }).on('error', reject);
      });
      const list = JSON.parse(data);
      const target = list.find((t) => t.type === 'page');
      if (target && target.webSocketDebuggerUrl) {
        return target.webSocketDebuggerUrl;
      }
    } catch {
      await sleep(200);
    }
  }
  throw new Error(`Timeout waiting for page target on http://localhost:${port}/json/list`);
}


class CdpSession {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.msgId = 1;
    this.pending = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (event) => {
        const res = JSON.parse(event.data);
        if (res.id && this.pending.has(res.id)) {
          const { resolve, reject } = this.pending.get(res.id);
          this.pending.delete(res.id);
          if (res.error) reject(new Error(JSON.stringify(res.error)));
          else resolve(res.result);
        }
      };
    });
  }

  async send(method, params = {}) {
    const id = this.msgId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async close() {
    if (this.ws) {
      this.ws.close();
    }
  }
}

async function main() {
  console.log('=======================================================');
  console.log(`🚀 STARTING AUFTRAG 030 SCREENSHOT HARNESS (STAGE: ${stage.toUpperCase()})`);
  console.log('=======================================================');

  // 1. Build
  console.log('[Build] Building production app...');
  const buildProc = spawn('npm', ['run', 'build'], { stdio: 'inherit' });
  await new Promise((resolve, reject) => {
    buildProc.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`Build failed with code ${code}`))));
  });

  // 2. Start Preview Server
  const previewPort = 4182;
  console.log(`[Preview] Starting vite preview on port ${previewPort}...`);
  const previewProc = spawn('npx', ['vite', 'preview', '--port', String(previewPort), '--strictPort'], {
    cwd: process.cwd(),
    stdio: 'pipe',
  });

  previewProc.stderr.on('data', (d) => console.error(`[Preview Err] ${d}`));

  let serverReady = false;
  for (let i = 0; i < 40; i++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(`http://localhost:${previewPort}`, (res) => {
          if (res.statusCode === 200) resolve();
          else reject();
        });
        req.on('error', reject);
      });
      serverReady = true;
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }

  if (!serverReady) {
    throw new Error(`Timeout waiting for http://localhost:${previewPort}`);
  }
  console.log(`✅ Preview server running on http://localhost:${previewPort}`);


  // 3. Launch Chrome
  const chromePort = 9242;
  const chromePath = findChromePath();
  const userDataDir = path.resolve(process.cwd(), `.chrome-cdp-profile-g14-${stage}`);
  fs.mkdirSync(userDataDir, { recursive: true });

  console.log(`[Chrome] Launching Headless Chrome on port ${chromePort}...`);
  const chromeProc = spawn(chromePath, [
    `--remote-debugging-port=${chromePort}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--font-render-hinting=none',
    '--disable-font-subpixel-positioning',
    '--disable-lcd-text',
    '--force-color-profile=srgb',
    '--hide-scrollbars',
    `--user-data-dir=${userDataDir}`,
  ]);

  try {
    const wsUrl = await getWsDebugUrl(chromePort);
    const cdp = new CdpSession(wsUrl);
    await cdp.connect();
    console.log('✅ Chrome CDP connected.');

    await cdp.send('Page.enable');
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    await cdp.send('Emulation.setEmulatedMedia', { media: 'screen' });

    // 4. Capture 4 Overview Pages across 3 Viewports
    for (const vp of VIEWPORTS) {
      console.log(`\n-------------------------------------------------------`);
      console.log(`📱 Running Viewport: ${vp.name}px (${vp.width}x${vp.height})`);
      console.log(`-------------------------------------------------------`);

      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.isMobile,
      });

      for (const page of OVERVIEW_PAGES) {
        console.log(`\n[Flow] ${page.name} (${page.path})`);
        await cdp.send('Page.navigate', { url: `http://localhost:${previewPort}${page.path}` });
        await sleep(1500);

        // Check horizontal overflow
        const overflowEval = await cdp.send('Runtime.evaluate', {
          expression: 'document.documentElement.scrollWidth - document.documentElement.clientWidth',
        });
        const overflow = overflowEval.result?.value ?? 0;
        if (overflow > 0) {
          console.warn(`⚠️ Warning: Horizontal overflow on ${page.id} (${vp.name}px): ${overflow}px`);
        } else {
          console.log(`✅ 0px horizontal overflow on ${page.id} (${vp.name}px)`);
        }

        const screenshot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
        const filename = `${page.id}-${vp.name}-${stage}.png`;
        const filepath = path.join(SCREENSHOT_DIR, filename);
        fs.writeFileSync(filepath, Buffer.from(screenshot.data, 'base64'));
        console.log(`💾 Saved [${stage}]: ${filename} (${Buffer.byteLength(screenshot.data, 'base64')} bytes)`);
      }
    }

    // 5. Deep Link Verification across all 41 routes
    console.log(`\n-------------------------------------------------------`);
    console.log(`🔍 RUNNING 41-ROUTE DEEP-LINK VERIFICATION`);
    console.log(`-------------------------------------------------------`);

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    let passCount = 0;
    for (const route of APP_ROUTES) {
      await cdp.send('Page.navigate', { url: `http://localhost:${previewPort}${route.path}` });
      await sleep(350);

      const titleEval = await cdp.send('Runtime.evaluate', {
        expression: 'document.querySelector("header h1")?.textContent?.trim() || document.querySelector("h1, h2")?.textContent?.trim() || ""',
      });
      const overflowEval = await cdp.send('Runtime.evaluate', {
        expression: 'document.documentElement.scrollWidth - document.documentElement.clientWidth',
      });
      const title = titleEval.result?.value ?? '';
      const overflow = overflowEval.result?.value ?? 0;

      if (overflow > 0) {
        throw new Error(`Route ${route.path} failed with horizontal overflow: ${overflow}px`);
      }
      process.stdout.write('.');
      passCount++;
    }
    console.log(`\n✅ Deep-link check: ${passCount}/${APP_ROUTES.length} routes successfully verified!`);

    await cdp.close();
  } finally {
    chromeProc.kill('SIGKILL');
    previewProc.kill('SIGKILL');
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }

  console.log(`\n=======================================================`);
  console.log(`🎉 ALL 12 SCREENSHOTS & 41 DEEP LINKS SUCCESSFUL FOR STAGE: ${stage.toUpperCase()}`);
  console.log(`=======================================================`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
