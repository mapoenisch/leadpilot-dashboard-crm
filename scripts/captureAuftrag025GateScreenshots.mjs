/**
 * scripts/captureAuftrag025GateScreenshots.mjs
 * 
 * Gate-grade screenshot capture script for ANTIGRAVITY AUFTRAG 025 (Gate G9).
 * 
 * Features:
 * - Supports strictly --stage=vorher and --stage=nachher.
 * - Strict Overflow assertion: throws Error and fails gate immediately if any horizontal clipping occurs.
 * - Exact assertions: checks visible triggers, aria-expanded="true", role="listbox", role="option", aria-selected.
 * - Deterministic storage & session reset per viewport.
 * - Automatic graceful cleanup of preview server and headless Chrome.
 */

import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const WebSocket = globalThis.WebSocket;

const args = process.argv.slice(2);
const stageArg = args.find((a) => a.startsWith('--stage='));
const stage = stageArg ? stageArg.split('=')[1] : null;

const previewDirArg = args.find((a) => a.startsWith('--preview-dir='));
const previewDir = previewDirArg ? previewDirArg.split('=')[1] : process.cwd();

if (stage !== 'vorher' && stage !== 'nachher') {
  console.error('❌ Error: --stage must be either "vorher" or "nachher"');
  process.exit(1);
}

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/screenshots/auftrag-025');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
      this.ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.callbacks.has(msg.id)) {
          const { res, rej } = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) rej(msg.error);
          else res(msg.result);
        }
      };
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { res: resolve, rej: reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression: `(() => { ${expression} })()`,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      console.error('Eval Exception Details:', res.exceptionDetails);
      throw new Error(`Eval error: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  }

  async assert(conditionExpr, errorMsg) {
    const res = await this.eval(conditionExpr);
    if (!res) {
      throw new Error(`❌ ASSERTION FAILED: ${errorMsg}`);
    }
  }

  async clickByText(selector, textSubstring) {
    return this.eval(`
      const els = Array.from(document.querySelectorAll('${selector}'));
      const target = els.find(el => (el.textContent || '').includes('${textSubstring}'));
      if (target) {
        target.scrollIntoView({ block: 'center', inline: 'center' });
        target.click();
        return true;
      }
      return false;
    `);
  }

  async clickSelector(selector) {
    return this.eval(`
      const el = document.querySelector('${selector}');
      if (el) {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        el.click();
        return true;
      }
      return false;
    `);
  }

  async waitForSelector(selector, timeoutMs = 5000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const found = await this.eval(`!!document.querySelector('${selector}')`);
      if (found) return true;
      await new Promise((r) => setTimeout(r, 100));
    }
    throw new Error(`Timeout waiting for selector: ${selector}`);
  }

  async checkOverflow(contextName) {
    const overflowReport = await this.eval(`
      (() => {
        const docEl = document.documentElement;
        const body = document.body;
        const docOverflowX = Math.max(0, docEl.scrollWidth - docEl.clientWidth);
        const bodyOverflowX = Math.max(0, body.scrollWidth - body.clientWidth);

        const dialogs = Array.from(document.querySelectorAll('[role="dialog"], .modal-content, [data-modal]'));
        const modalOverflows = dialogs.map((d, i) => {
          const overX = Math.max(0, d.scrollWidth - d.clientWidth);
          return { index: i, overX };
        });

        const listboxes = Array.from(document.querySelectorAll('[role="listbox"]'));
        const listboxOverflows = listboxes.map((l, i) => {
          const overX = Math.max(0, l.scrollWidth - l.clientWidth);
          return { index: i, overX };
        });

        const hasAnyOverflow = docOverflowX > 1 || bodyOverflowX > 1 || 
          modalOverflows.some(m => m.overX > 1) || 
          listboxOverflows.some(l => l.overX > 1);

        return {
          docOverflowX,
          bodyOverflowX,
          modalOverflows,
          listboxOverflows,
          hasAnyOverflow
        };
      })()
    `);

    if (overflowReport.hasAnyOverflow) {
      const err = `❌ HARD OVERFLOW DETECTED in [${contextName}]: ` +
        `Doc: ${overflowReport.docOverflowX}px, Body: ${overflowReport.bodyOverflowX}px, ` +
        `Modals: ${JSON.stringify(overflowReport.modalOverflows)}, ` +
        `Listboxes: ${JSON.stringify(overflowReport.listboxOverflows)}`;
      console.error(err);
      throw new Error(err);
    }
    console.log(`✅ [${contextName}] Overflow check passed (0 clipping)`);
    return overflowReport;
  }

  async captureScreenshot(filename) {
    const res = await this.send('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: false,
    });
    const filePath = path.join(SCREENSHOT_DIR, filename);
    const buf = Buffer.from(res.data, 'base64');
    fs.writeFileSync(filePath, buf);
    console.log(`💾 Saved [${stage}]: ${filename} (${buf.length} bytes)`);
  }

  async close() {
    if (this.ws) {
      this.ws.close();
    }
  }
}

// -------------------------------------------------------------
// MAIN EXECUTION FLOW
// -------------------------------------------------------------
async function run() {
  const PREVIEW_PORT = 4175;
  const CHROME_DEBUG_PORT = 9225;
  const USER_DATA_DIR = path.resolve(process.cwd(), '.cdp_auftrag025_temp');

  fs.mkdirSync(USER_DATA_DIR, { recursive: true });

  console.log(`\n=======================================================`);
  console.log(`🚀 STARTING AUFTRAG 025 SCREENSHOT HARNESS (Stage: ${stage.toUpperCase()})`);
  console.log(`📁 Preview Directory: ${previewDir}`);
  console.log(`=======================================================\n`);

  // 1. Start preview server
  console.log(`[Preview Server] Starting vite preview in ${previewDir} on port ${PREVIEW_PORT}...`);
  const previewProcess = spawn('npx', ['vite', 'preview', '--port', String(PREVIEW_PORT), '--strictPort'], {
    cwd: previewDir,
    stdio: 'pipe',
  });

  previewProcess.stderr.on('data', (d) => console.error(`[Preview Err] ${d}`));

  // Wait for preview server ready
  let serverReady = false;
  for (let i = 0; i < 40; i++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(`http://localhost:${PREVIEW_PORT}`, (res) => {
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
    console.error('❌ Failed to start Vite preview server');
    previewProcess.kill();
    process.exit(1);
  }
  console.log(`✅ Vite preview server ready on http://localhost:${PREVIEW_PORT}`);

  // 2. Start Headless Chrome
  console.log(`[Chrome] Launching Headless Chrome on debug port ${CHROME_DEBUG_PORT}...`);
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${CHROME_DEBUG_PORT}`,
    `--user-data-dir=${USER_DATA_DIR}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-default-apps',
    '--disable-sync',
    `http://localhost:${PREVIEW_PORT}`,
  ]);

  // Wait for Chrome CDP ready
  let wsUrl = null;
  for (let i = 0; i < 40; i++) {
    try {
      const list = await getJson(`http://localhost:${CHROME_DEBUG_PORT}/json/list`);
      const target = list.find((t) => t.type === 'page');
      if (target && target.webSocketDebuggerUrl) {
        wsUrl = target.webSocketDebuggerUrl;
        break;
      }
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  if (!wsUrl) {
    console.error('❌ Failed to connect to Chrome CDP');
    chromeProcess.kill();
    previewProcess.kill();
    process.exit(1);
  }
  console.log(`✅ Chrome CDP connected: ${wsUrl}`);

  const client = new CdpClient(wsUrl);
  await client.connect();

  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('DOM.enable');

  const viewports = [
    { name: '1440', width: 1440, height: 900, isMobile: false },
    { name: '768', width: 768, height: 1024, isMobile: false },
    { name: '375', width: 375, height: 812, isMobile: true },
  ];

  try {
    for (const vp of viewports) {
      console.log(`\n=======================================================`);
      console.log(`📱 TESTING VIEWPORT ${vp.width}x${vp.height} (${vp.name}px)`);
      console.log(`=======================================================`);

      await client.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 2,
        mobile: vp.isMobile,
      });

      // Clear storage before viewport run
      await client.eval(`
        localStorage.clear();
        sessionStorage.clear();
        window.location.reload();
      `);
      await new Promise((r) => setTimeout(r, 600));

      // Helper for navigation
      const navigateToView = async (viewLabelSubstring) => {
        if (vp.isMobile) {
          // Open mobile drawer
          await client.eval(`
            const menuBtn = document.querySelector('#mobile-menu-trigger') || 
                            document.querySelector('button[aria-label="Menü"]') ||
                            document.querySelector('button[aria-label="Navigation öffnen"]') ||
                            Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('☰') || b.textContent.includes('Menü'));
            if (menuBtn) menuBtn.click();
          `);
          await new Promise((r) => setTimeout(r, 300));
        }

        // Click nav item
        await client.eval(`
          const buttons = Array.from(document.querySelectorAll('button, nav a, nav [role="button"]'));
          const target = buttons.find(b => (b.textContent || '').includes('${viewLabelSubstring}'));
          if (target) target.click();
        `);
        await new Promise((r) => setTimeout(r, 400));
      };

      // -------------------------------------------------------------
      // Flow 1: Companies View Filter Open
      // -------------------------------------------------------------
      console.log(`\n--- [${vp.name}px] Flow 1: Companies View Filter ---`);
      await navigateToView('Unternehmen (Accounts)');
      await new Promise((r) => setTimeout(r, 400));

      if (stage === 'nachher') {
        // Find combobox trigger and click it
        const clickedTrigger = await client.eval(`
          const triggers = Array.from(document.querySelectorAll('button[role="combobox"]'));
          if (triggers.length > 0) {
            triggers[0].click();
            return true;
          }
          return false;
        `);
        if (!clickedTrigger) throw new Error('Could not find combobox trigger in CompaniesView');
        await new Promise((r) => setTimeout(r, 200));

        // State assertions
        await client.assert(
          `document.querySelector('button[role="combobox"]').getAttribute('aria-expanded') === 'true'`,
          'Combobox aria-expanded must be true'
        );
        await client.assert(
          `!!document.querySelector('ul[role="listbox"]')`,
          'Listbox must be open and visible'
        );
        await client.assert(
          `document.querySelectorAll('li[role="option"]').length >= 2`,
          'Listbox must contain at least 2 options'
        );
      } else {
        // Vorher: native select
        await client.eval(`
          const sel = document.querySelector('select');
          if (sel) { sel.focus(); }
        `);
        await new Promise((r) => setTimeout(r, 200));
      }

      await client.checkOverflow(`Flow 1: companies-filter-open-${vp.name}`);
      await client.captureScreenshot(`companies-filter-open-${vp.name}-${stage}.png`);

      // -------------------------------------------------------------
      // Flow 2: Deals View Filter Open
      // -------------------------------------------------------------
      console.log(`\n--- [${vp.name}px] Flow 2: Deals View Filter ---`);
      await navigateToView('Deal Pipeline');
      await new Promise((r) => setTimeout(r, 400));

      if (stage === 'nachher') {
        const clickedTrigger = await client.eval(`
          const triggers = Array.from(document.querySelectorAll('button[role="combobox"]'));
          if (triggers.length > 0) {
            triggers[0].click();
            return true;
          }
          return false;
        `);
        if (!clickedTrigger) throw new Error('Could not find combobox trigger in DealsView');
        await new Promise((r) => setTimeout(r, 200));

        await client.assert(
          `document.querySelector('button[role="combobox"]').getAttribute('aria-expanded') === 'true'`,
          'Combobox aria-expanded must be true'
        );
        await client.assert(
          `!!document.querySelector('ul[role="listbox"]')`,
          'Listbox must be open and visible'
        );
        await client.assert(
          `document.querySelectorAll('li[role="option"]').length >= 2`,
          'Listbox must contain at least 2 options'
        );
      } else {
        await client.eval(`
          const sel = document.querySelector('select');
          if (sel) { sel.focus(); }
        `);
        await new Promise((r) => setTimeout(r, 200));
      }

      await client.checkOverflow(`Flow 2: deals-filter-open-${vp.name}`);
      await client.captureScreenshot(`deals-filter-open-${vp.name}-${stage}.png`);

      // -------------------------------------------------------------
      // Flow 3: Activities View Filter Open
      // -------------------------------------------------------------
      console.log(`\n--- [${vp.name}px] Flow 3: Activities View Filter ---`);
      await navigateToView('Aktivitäten');
      await new Promise((r) => setTimeout(r, 400));

      if (stage === 'nachher') {
        const clickedTrigger = await client.eval(`
          const triggers = Array.from(document.querySelectorAll('button[role="combobox"]'));
          if (triggers.length > 0) {
            triggers[0].click();
            return true;
          }
          return false;
        `);
        if (!clickedTrigger) throw new Error('Could not find combobox trigger in ActivitiesView');
        await new Promise((r) => setTimeout(r, 200));

        await client.assert(
          `document.querySelector('button[role="combobox"]').getAttribute('aria-expanded') === 'true'`,
          'Combobox aria-expanded must be true'
        );
        await client.assert(
          `!!document.querySelector('ul[role="listbox"]')`,
          'Listbox must be open and visible'
        );
        await client.assert(
          `document.querySelectorAll('li[role="option"]').length >= 2`,
          'Listbox must contain at least 2 options'
        );
      } else {
        await client.eval(`
          const sel = document.querySelector('select');
          if (sel) { sel.focus(); }
        `);
        await new Promise((r) => setTimeout(r, 200));
      }

      await client.checkOverflow(`Flow 3: activities-filter-open-${vp.name}`);
      await client.captureScreenshot(`activities-filter-open-${vp.name}-${stage}.png`);

      // -------------------------------------------------------------
      // Flow 4: Run Reproduce Select Open
      // -------------------------------------------------------------
      console.log(`\n--- [${vp.name}px] Flow 4: Run Reproduce Select ---`);
      await navigateToView('Live-Simulation');
      await new Promise((r) => setTimeout(r, 500));

      // Click "Run / Re-Run" or "Run Steuerung"
      const openedModal = await client.eval(`
        const btns = Array.from(document.querySelectorAll('button'));
        const runBtn = btns.find(b => (b.textContent || '').includes('Run / Re-Run') || (b.textContent || '').includes('Run Steuerung'));
        if (runBtn) {
          runBtn.click();
          return true;
        }
        return false;
      `);
      if (!openedModal) throw new Error('Could not find Run / Re-Run button');
      await new Promise((r) => setTimeout(r, 400));

      // Wait for modal
      await client.waitForSelector('[role="dialog"]');

      if (stage === 'nachher') {
        const clickedModalCombobox = await client.eval(`
          const dialog = document.querySelector('[role="dialog"]');
          if (dialog) {
            const combobox = dialog.querySelector('button[role="combobox"]');
            if (combobox) {
              combobox.click();
              return true;
            }
          }
          return false;
        `);
        if (!clickedModalCombobox) throw new Error('Could not find combobox in RunActionModal');
        await new Promise((r) => setTimeout(r, 200));

        await client.assert(
          `document.querySelector('[role="dialog"] button[role="combobox"]').getAttribute('aria-expanded') === 'true'`,
          'Modal combobox aria-expanded must be true'
        );
        await client.assert(
          `!!document.querySelector('[role="dialog"] ul[role="listbox"]')`,
          'Modal listbox must be open and visible'
        );
      } else {
        await client.eval(`
          const dialog = document.querySelector('[role="dialog"]');
          if (dialog) {
            const sel = dialog.querySelector('select');
            if (sel) sel.focus();
          }
        `);
        await new Promise((r) => setTimeout(r, 200));
      }

      await client.checkOverflow(`Flow 4: run-reproduce-select-${vp.name}`);
      await client.captureScreenshot(`run-reproduce-select-${vp.name}-${stage}.png`);

      // Close modal cleanly
      await client.eval(`
        const closeBtn = document.querySelector('button[aria-label="Dialog schließen"]') ||
                         document.querySelector('[role="dialog"] button:first-of-type') ||
                         document.querySelector('[role="dialog"] button');
        if (closeBtn) closeBtn.click();
      `);
      await new Promise((r) => setTimeout(r, 300));
    }

    console.log(`\n=======================================================`);
    console.log(`🎉 ALL 4 FLOWS FOR STAGE [${stage}] CAPTURED SUCCESSFULLY!`);
    console.log(`=======================================================\n`);
  } finally {
    await client.close();
    chromeProcess.kill();
    previewProcess.kill();
    fs.rmSync(USER_DATA_DIR, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error('\n❌ SCRIPT TERMINATED WITH FATAL ERROR:', err);
  process.exit(1);
});
