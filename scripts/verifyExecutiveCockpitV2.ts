import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

console.log('=======================================================');
console.log('🔍 AUDIT: AUFTRAG 037 / GATE G21 (EXECUTIVE COCKPIT V2)');
console.log('=======================================================');

let failed = false;
function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    failed = true;
  } else {
    console.log(`✅ ${message}`);
  }
}

// 1. Alle Cockpit-Kennzahlen stammen aus vorhandenen Datenquellen
console.log('\n--- 1. Datenquellen & Datenableitung ---');
const cockpitDataFile = path.resolve('src/domain/executiveCockpitData.ts');
assert(fs.existsSync(cockpitDataFile), 'src/domain/executiveCockpitData.ts exists');
const cockpitDataContent = fs.readFileSync(cockpitDataFile, 'utf-8');

assert(
  cockpitDataContent.includes("from './execData'") && cockpitDataContent.includes('EXEC_KPIS_1'),
  'Executive KPIs derive strictly from existing EXEC_KPIS_1 in execData'
);
assert(
  cockpitDataContent.includes('CHART_ARR') && cockpitDataContent.includes('CHART_MRR'),
  'Time series data derive strictly from existing CHART_ARR and CHART_MRR'
);
assert(
  cockpitDataContent.includes("from './organisationData'") && cockpitDataContent.includes('getOrganisationStructure'),
  'Team & HR structure derives strictly from organisationData'
);
assert(
  cockpitDataContent.includes("from './produktData'") && cockpitDataContent.includes('ROADMAP'),
  'Roadmap releases derive strictly from produktData'
);
assert(
  cockpitDataContent.includes('CRMRepository.getImportedFunnelDeals()'),
  'Pipeline deals aggregate strictly from existing CRMRepository.getImportedFunnelDeals()'
);

// 2. Keine neuen hartcodierten Geschäftskennzahlen oder erfundenen Reihen
console.log('\n--- 2. Keine Scheinwerte / Keine synthetischen Ersatzreihen ---');
assert(
  !cockpitDataContent.includes('Math.random()'),
  'No randomized or synthetic data generation in executiveCockpitData'
);
assert(
  cockpitDataContent.includes('isNegativeAlert: true'),
  'EBITDA explicitly flagged for risk/warning visualization (Orange)'
);

// 3. ExecutiveDashboardPage.tsx importiert nicht mehr SimpleChart
console.log('\n--- 3. ExecutiveDashboardPage.tsx Migration ---');
const execPageFile = path.resolve('src/features/overview/pages/ExecutiveDashboardPage.tsx');
const execPageContent = fs.readFileSync(execPageFile, 'utf-8');
assert(
  !execPageContent.includes('SimpleChart'),
  'ExecutiveDashboardPage.tsx strictly does NOT import or render SimpleChart'
);
assert(
  execPageContent.includes('ExecutiveCockpit'),
  'ExecutiveDashboardPage.tsx renders ExecutiveCockpit'
);

// 4. Die neuen Management-Charts sind responsive, nicht animiert und nicht geglättet
console.log('\n--- 4. Management-Chart-System Integrität ---');
const mgmtChartFile = path.resolve('src/components/ui/charts/ManagementChart.tsx');
assert(fs.existsSync(mgmtChartFile), 'ManagementChart.tsx exists');
const mgmtChartContent = fs.readFileSync(mgmtChartFile, 'utf-8');

assert(
  mgmtChartContent.includes('ResponsiveContainer'),
  'ManagementChart uses ResponsiveContainer for 100% responsive rendering'
);
assert(
  mgmtChartContent.includes('isAnimationActive={false}'),
  'ManagementChart explicitly disables Recharts animations (isAnimationActive={false})'
);
assert(
  mgmtChartContent.includes('type="linear"'),
  'ManagementChart enforces linear interpolation (no artificial smoothing or spline curves)'
);
assert(
  mgmtChartContent.includes('vertical={false}'),
  'ManagementChart reduces grid lines to horizontal only (vertical={false})'
);

// 5. Unvollständige Daten erzeugen einen ehrlichen Empty-/Error-State
console.log('\n--- 5. Ehrlicher Empty- / Error-State ---');
const mgmtStateFile = path.resolve('src/components/ui/charts/ManagementChartState.tsx');
assert(fs.existsSync(mgmtStateFile), 'ManagementChartState.tsx exists');
const mgmtStateContent = fs.readFileSync(mgmtStateFile, 'utf-8');

assert(
  mgmtStateContent.includes('keine synthetischen Ersatzwerte'),
  'ManagementChartState explicitly communicates honest state without fake fallback data'
);
assert(
  mgmtChartContent.includes('ManagementChartState'),
  'ManagementChart renders ManagementChartState when data is missing or empty'
);

// 6. Keine Cockpit-Komponente importiert direkt den Supabase-Client
console.log('\n--- 6. Supabase-Client Isolation ---');
const cockpitDir = path.resolve('src/components/executiveCockpit');
const cockpitFiles = fs.readdirSync(cockpitDir).filter((f) => f.endsWith('.tsx') || f.endsWith('.ts'));

for (const file of cockpitFiles) {
  const content = fs.readFileSync(path.join(cockpitDir, file), 'utf-8');
  assert(
    !content.includes('supabaseClient') && !content.includes('@/services/db/supabaseClient'),
    `No direct supabaseClient import in src/components/executiveCockpit/${file}`
  );
}

// 7. Die Live-KPI-Karte bleibt inhaltlich isoliert und zeigt bei fehlender Konfiguration weiterhin den ehrlichen G19-Fallback
console.log('\n--- 7. LiveKpiCard Ebene C Isolation ---');
const execCockpitFile = path.resolve('src/components/executiveCockpit/ExecutiveCockpit.tsx');
const execCockpitContent = fs.readFileSync(execCockpitFile, 'utf-8');

assert(
  execCockpitContent.includes('<LiveKpiCard') && execCockpitContent.includes('kpiId="pipeline_coverage"'),
  'ExecutiveCockpit embeds LiveKpiCard with pipeline_coverage'
);
assert(
  execCockpitContent.includes('Ebene C Live-Feed'),
  'ExecutiveCockpit explicitly tags LiveKpiCard with Ebene C Live-Feed'
);

// 8. Keine Secrets, Tokens oder Zugangsdaten in neuen/geänderten Dateien
console.log('\n--- 8. Differentieller Secret Audit ---');
const SECRET_PATTERNS = [
  /eyJ[a-zA-Z0-9_-]{20,}\.eyJ[a-zA-Z0-9_-]{20,}/,
  /postgres(?:ql)?:\/\/[^:]+:[^@\s]+@/,
  /ALTER\s+ROLE\s+.*PASSWORD\s+['"][^'"]+['"]/i,
  /CREATE\s+ROLE\s+.*PASSWORD\s+['"][^'"]+['"]/i,
  /(?:password|secret)\s*[:=]\s*['"][a-zA-Z0-9_-]{4,}['"]/i,
];

const AUDIT_FILES = [
  'src/domain/executiveCockpitData.ts',
  'src/components/executiveCockpit/ExecutiveCockpit.tsx',
  'src/components/executiveCockpit/CockpitPanel.tsx',
  'src/components/executiveCockpit/CockpitKpiRail.tsx',
  'src/components/executiveCockpit/TeamHrSnapshot.tsx',
  'src/components/executiveCockpit/RoadmapSnapshot.tsx',
  'src/components/executiveCockpit/PipelineSnapshot.tsx',
  'src/components/executiveCockpit/ActivitySnapshot.tsx',
  'src/components/ui/charts/managementChartTheme.ts',
  'src/components/ui/charts/ManagementChart.tsx',
  'src/components/ui/charts/ManagementChartTooltip.tsx',
  'src/components/ui/charts/ManagementChartState.tsx',
  'src/features/overview/pages/ExecutiveDashboardPage.tsx',
];

for (const relPath of AUDIT_FILES) {
  const fullPath = path.resolve(relPath);
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, 'utf-8');
    for (const pat of SECRET_PATTERNS) {
      assert(!pat.test(content), `No secret leak matching ${pat} in ${relPath}`);
    }
  }
}

// 9. Die geschützten Bereiche, Legacy-Chart-Dateien und CRM-Feature-Dateien sind unverändert
console.log('\n--- 9. Schutzbereichs-Integrität gegen Baseline 3f1f9b4 ---');
try {
  const protectedDiff = execSync(
    'git diff --exit-code 3f1f9b4 -- src/simulation src/types src/context src/services/data src/services/db/supabaseClient.ts src/features/resources',
    { stdio: 'pipe' }
  ).toString();
  assert(protectedDiff.trim() === '', 'Protected areas diff against 3f1f9b4 is exactly 0 lines');
} catch {
  assert(false, 'Protected areas diff against 3f1f9b4 is NOT empty!');
}

try {
  const legacyDiff = execSync(
    'git diff --exit-code 3f1f9b4 -- src/components/ui/Charts.tsx src/components/ui/chartTheme.ts src/features/crm',
    { stdio: 'pipe' }
  ).toString();
  assert(legacyDiff.trim() === '', 'Legacy chart and CRM feature diff against 3f1f9b4 is exactly 0 lines');
} catch {
  assert(false, 'Legacy chart and CRM feature diff against 3f1f9b4 is NOT empty!');
}

// 10. Team-, Roadmap- und Pipeline-Visualisierungen sind semantisches DOM
console.log('\n--- 10. Semantische DOM-Visualisierung (kein Canvas, keine Fake-Images) ---');
const teamHrFile = path.resolve('src/components/executiveCockpit/TeamHrSnapshot.tsx');
const teamHrContent = fs.readFileSync(teamHrFile, 'utf-8');
assert(!teamHrContent.includes('<canvas'), 'TeamHrSnapshot does not use <canvas>');
assert(!teamHrContent.includes('<img'), 'TeamHrSnapshot does not use mock images');

const roadmapFile = path.resolve('src/components/executiveCockpit/RoadmapSnapshot.tsx');
const roadmapContent = fs.readFileSync(roadmapFile, 'utf-8');
assert(!roadmapContent.includes('<canvas'), 'RoadmapSnapshot does not use <canvas>');
assert(!roadmapContent.includes('<img'), 'RoadmapSnapshot does not use mock images');

const pipelineFile = path.resolve('src/components/executiveCockpit/PipelineSnapshot.tsx');
const pipelineContent = fs.readFileSync(pipelineFile, 'utf-8');
assert(!pipelineContent.includes('<canvas'), 'PipelineSnapshot does not use <canvas>');
assert(!pipelineContent.includes('<img'), 'PipelineSnapshot does not use mock images');

console.log('=======================================================');
if (failed) {
  console.error('❌ G21 PREFLIGHT AUDIT FAILED!');
  process.exit(1);
} else {
  console.log('🎉 ALL G21 PREFLIGHT CHECKS PASSED SUCCESSFULLY!');
  console.log('=======================================================');
}
