# ANTIGRAVITY AUFTRAG 037: Executive-Cockpit V2 – visuelle Grundarchitektur und Management-Visualisierungen

> **Status:** IN BEARBEITUNG
> **Phase:** 5 – Vertriebs- und Management-Visualisierung
> **Gate:** G21
> **Baseline:** `3f1f9b4`
> **Branch:** `codex/v2.0.0`
> **Builder:** Antigravity
> **Reviewer:** Codex

---

## 1. Ziel und Kontext

Das Executive Dashboard `/dashboard` wird grundlegend zu einem integrierten LeadPilot-V2-Führungscockpit umgebaut.

Die visuelle Leitlinie orientiert sich an den Referenzen in `reference/leadpilot-v2-style/`:
- Dunkles, technisch präzises Enterprise-Cockpit.
- Tiefes Blaugrün als gestalterische Grundlage (`#030C0B`, `#081716`, `#0B1E1C`).
- Feine Cyan-/Türkis-Lichtkanten (`#00D9C6`) und kontrollierte, zurückhaltende Glow-Effekte.
- Orange (`#FF7A3D`) ausschließlich für Risiken, Warnungen oder negative Entwicklungen (z.B. negatives EBITDA).
- Hohe Informationsdichte, aber klare hierarchische Ordnung.
- Räumlich wirkende Visualisierungen durch Ebenen, semantische Linien, Schatten und Lichtkanten — **ohne** 3D-, Canvas- oder WebGL-Abhängigkeiten.
- Kein fotorealistischer Monitorrahmen, keine Berge und keine KI-Bildattrappen.
- Bestehende App-Shell, linke Navigation und Routen bleiben vollständig intakt.

---

## 2. Informationsarchitektur (Variante B)

Auf Desktop entsteht ein integriertes Führungscockpit mit folgendem hierarchischen Aufbau:

```text
Header und bestehende App-Navigation
│
├─ Executive-KPI-Leiste (CockpitKpiRail)
│  ARR · Umsatz · EBITDA · Kunden
│
├─ Hauptbereich (Finanz & Portfolio)
│  ├─ Finanzentwicklung / ARR-Trend (ManagementChart: Area/Line)
│  └─ MRR- bzw. Paketverteilung (ManagementChart: Bar)
│
├─ Operativer Überblick
│  ├─ Teamstruktur & HR-Snapshot (TeamHrSnapshot)
│  ├─ Produkt-Roadmap & nächste Meilensteine (RoadmapSnapshot)
│  └─ Live-KPI-Status Ebene C (LiveKpiCard)
│
└─ Vertriebsüberblick
   ├─ Pipeline-Snapshot (PipelineSnapshot)
   └─ Jüngste Aktivitäten bzw. CRM-Status (ActivitySnapshot)
```

### Responsive Priorisierung
- **1440 px:** Vollständige Cockpit-Ansicht in klar strukturierten Spalten.
- **768 px:** Zwei Spalten, rechte Nebeninformationen unterhalb des Hauptbereichs.
- **375 px:** Eine Spalte in exakter Reihenfolge:
  1. Executive-KPIs
  2. Live-KPI-Status (Ebene C)
  3. Finanzentwicklung
  4. Pipeline-Snapshot
  5. Team & HR
  6. Roadmap
  7. Aktivitäten/CRM-Status

**Anforderung:** 0 px horizontaler Overflow bei allen Zielauflösungen. Keine abgeschnittenen Badges, Tooltips oder Tabellen.

---

## 3. Datenregeln — Keine Scheinwerte

Alle angezeigten Werte stammen ausschließlich aus unveränderten, bestehenden LeadPilot-Datenquellen:
- `EXEC_KPIS_1`, `CHART_ARR`, `CHART_MRR`, `CHART_QUARTAL` aus `src/domain/execData.ts`.
- `getOrganisationStructure()`, `HEADCOUNT`, `HR`, `TEAM` aus `src/domain/organisationData.ts`.
- `ROADMAP.releases` aus `src/domain/produktData.ts`.
- Reale CRM-Deal-Aggregationen über `CRMRepository.getImportedFunnelDeals()` und bestehende CRM-Aktivitäten.
- Bestehende `LiveKpiCard` für Ebene-C-Telemetrie.

**Verboten:**
- Keine synthetischen Beispielwerte, Platzhalter-KPIs oder künstlich geglätteten Reihen.
- Keine 3D-/Canvas-Grafiken.
- Keine Dateninterpolation.
- Keine Änderungen an geschützten Bereichen (`src/simulation/**`, `src/types/**`, `src/context/**`, `src/services/data/**`, `src/services/db/supabaseClient.ts`, `src/features/resources/**`).

---

## 4. Ziel-Dateien

| Datei | Status | Aufgabe |
|---|---|---|
| `docs/auftraege/ANTIGRAVITY_AUFTRAG_037_EXECUTIVE_COCKPIT_V2.md` | Neu | Diese Spezifikation |
| `src/domain/executiveCockpitData.ts` | Neu | Reine Datenableitung und Typisierung ohne Datenmutation |
| `src/components/executiveCockpit/ExecutiveCockpit.tsx` | Neu | Fachlicher Hauptcontainer und Responsive-Layout |
| `src/components/executiveCockpit/CockpitPanel.tsx` | Neu | V2-Panel-Komponente mit Glas-/Glow-Effekt und Ebenen-Badge |
| `src/components/executiveCockpit/CockpitKpiRail.tsx` | Neu | Executive-KPI-Leiste (ARR, Umsatz, EBITDA, Kunden) |
| `src/components/executiveCockpit/TeamHrSnapshot.tsx` | Neu | Semantisches Organigramm & HR-Engpässe |
| `src/components/executiveCockpit/RoadmapSnapshot.tsx` | Neu | Semantische Release-Timeline mit Status |
| `src/components/executiveCockpit/PipelineSnapshot.tsx` | Neu | Stage- und Volumenverteilung der Deals |
| `src/components/executiveCockpit/ActivitySnapshot.tsx` | Neu | Kompakter Auszug der CRM-Aktivitäten |
| `src/components/executiveCockpit/index.ts` | Neu | Barrel-Export für Cockpit-Komponenten |
| `src/components/ui/charts/managementChartTheme.ts` | Neu | Recharts-V2-Theme mit LeadPilot-Design-Tokens |
| `src/components/ui/charts/ManagementChart.tsx` | Neu | Flexibler Recharts-Renderer (Area, Line, Bar, keine Animation, linear) |
| `src/components/ui/charts/ManagementChartTooltip.tsx` | Neu | Hochwertiger Management-Tooltip mit Quellenebene |
| `src/components/ui/charts/ManagementChartState.tsx` | Neu | Ehrlicher Empty- und Error-State |
| `src/components/ui/charts/index.ts` | Modifiziert | Export der neuen Management-Chart-Komponenten |
| `src/features/overview/pages/ExecutiveDashboardPage.tsx` | Modifiziert | Umstellung auf `ExecutiveCockpit`, Entfernung von `SimpleChart` |
| `scripts/verifyExecutiveCockpitV2.ts` | Neu | G21-Audit-Skript |
| `scripts/captureAuftrag037GateScreenshots.mjs` | Neu | Screenshot-Harness für 1440, 768, 375 px |
| `scripts/generateAuftrag037ScreenshotMatrix.mjs` | Neu | Screenshot-Matrix mit SHA-256-Prüfung |
| `docs/screenshots/auftrag-037/**` | Neu | Bildnachweise und Matrix |
| `docs/BUILD_LOG.md` | Modifiziert | Chronologischer Builder-Eintrag für Gate G21 |

---

## 5. Verifikationsplan und Pflicht-Gates

```bash
npx tsx scripts/verifyExecutiveCockpitV2.ts
npx tsx scripts/verifyLiveKpiE2e.ts
npx tsx scripts/verifyLiveKpiReadLayer.ts
npx tsx scripts/verifyLiveKpiContract.ts
npx tsc --noEmit
npm run verify
npx tsx scripts/testButtonLoading.ts
npx tsx scripts/verifyNoModuleViewCascades.ts
npm run build
git diff --check 3f1f9b4..HEAD
git diff --exit-code 3f1f9b4..HEAD -- src/simulation src/types src/context src/services/data src/services/db/supabaseClient.ts src/features/resources
git diff --exit-code 3f1f9b4..HEAD -- src/components/ui/Charts.tsx src/components/ui/chartTheme.ts src/features/crm
node scripts/captureAuftrag037GateScreenshots.mjs --stage=vorher
node scripts/captureAuftrag037GateScreenshots.mjs --stage=nachher
node scripts/generateAuftrag037ScreenshotMatrix.mjs
```
