# LeadPilot Dashboard-CRM — Build-Log

Fortlaufendes Protokoll der Bau- und QA-Vorgänge nach V1.0. Neueste Einträge oben.
Verbindliche Architektur: `ARCHITECTURE_DECISIONS.md`. Plan: `BUILD_PLAN.md`.

---

## 2026-09-01 — AUFTRAG 017: Maßnahmen & Wirkungsvorschau (Gate G3)

| Check | Ergebnis |
|---|---|
| `npx tsc --noEmit` | **EXIT 0** |
| `npm run verify` | **22/22 Integrity-Suiten grün** (`[true ×22]`) |
| `npm run build` | **erfolgreich**, 1612 Module, 994 ms (Exit 0) |
| EffectiveParameterResolver | Ramp-up (linear), Duration/Revert, Clamping (`V1_PARAMETER_DEFINITIONS`), Konflikterkennung (`MULTIPLE_SET`, `SET_AND_RELATIVE`) vollständig getestet |
| V1-Kataloghebel (D8 Option A) | Alle 6 Hebel (`marketingBudgetYearly`, `channelMix`, `trialToPaidConversion`, `salesRepCount`, `salesCycleDays`, `discountPercent`) in SimulationEngine verdrahtet; Sensitivitätsnachweis bestanden (>1% KPI-Impact) |
| Side-effect-free Preview | `previewMeasures` vergleicht twin runs mit identischem Seed, erzeugt `MeasureKpiDelta[]`, persistiert 0 Runs und 0 ScenarioVersions |
| Reproduzierbarkeit mit Maßnahmen | Identische Runs mit gefrorenen `manifest.measures` reproduzieren 100% byte- und RNG-identisch |
| Golden Run Invarianz | Unveränderte Baseline-Parameter erzeugen bitgenauen Golden-Run-Output (0% Regression) |
| UI & Audit | `MeasureManagerModal.tsx` mit Formular, Timeline-Badges, Konfliktwarnung, KPI-Delta-Tabelle; `AuditTierView.tsx` visualisiert `manifest.measures` |

**Bewertung:** Gate G3 vollständig erfüllt. AUFTRAG 017 bereit zur Abnahme.

---

## 2026-09-01 — Unabhängige Verifikation AUFTRAG 015 + 016

Nicht Walkthrough-basiert, sondern selbst ausgeführt im Arbeitsverzeichnis:

| Check | Ergebnis |
|---|---|
| `npx tsc --noEmit` | **EXIT 0** |
| `npm run verify` | **20/20 Integrity-Suiten grün** (`[true ×20]`) |
| `npm run build` | **erfolgreich**, 1609 Module, 964 ms |
| Stub-Grep (`getLeads`/`getDeals`/`getActivities`/`updateLeadStatus`/`addLead`) | nur noch `never`-Throw-Guards in `crmRepository.ts` + umbenannte `getSimulation*`-Methoden in `ISimulationService` — sauber |
| Nichtdeterminismus im Run-/Tick-Pfad (`Math.random`/`Date.now`/`new Date(`) | **null** — verbleibende Treffer sind ausschließlich die `systemContext`-Realimplementierung (bewusst) und reine Anzeige-Formatierung (`AuditTierView`, `AIInsightDrawer`) |
| Golden-Run-Test (`reproducibilityIntegrity`) | vorhanden, grün — `systemContext.__overrideForTest` + Manifest-/Event-/RNG-/Snapshot-Vergleich |
| Datenquellen | `simulated-crm` + `baseline-file:2026-08-31-v1` + `baseline-file:2026-09-15-v2` registriert; v2 per n8n-Workflow erzeugt (20/100/40) |
| Branch-Merge | `main` war Vorfahr von `feat/auftrag-016-data-sources` → Fast-Forward-Merge nach `main` durchgeführt (HEAD `e516d0c`), noch **nicht gepusht** (`main` ist origin/main voraus) |

**Bewertung:** Gate G1 und Gate G2 unabhängig bestätigt. AUFTRAG 015 + 016 abgenommen.

**Offene Kleinigkeiten (nicht blockierend):**
- `scripts/verifyIntegrity.ts`: Suite-Label `018-A - Faktenblatt v1.1 Region Split` (Suite #17) → sollte `017 - …` heißen (kosmetisch; Doppel-Labels `015`/`016` wurden bereits auf `019`/`020`/`021` bereinigt).
- `dataSourceIntegrity.test.ts`: `throw CRMRepository.getLeads();` → `CRMRepository.getLeads();` (redundantes `throw`, Methode wirft selbst).
- Build-Chunk-Warnung: Haupt-Bundle 685 kB. `vite.config.ts` → `manualChunks` (react/react-dom/lucide → `vendor`). Nicht Gate-relevant.
- `main` nach `origin/main` pushen.

---

## 2026-08-31 — QA-Protokoll AUFTRAG 016, Gate G2

### 1. Erste Gate-G2-Vorlage zur Nachbesserung

- Vorgelegt: Walkthrough mit Status „BEREIT ZUR FREIGABE (Gate G2)".
- Zwei Pflichtkorrekturen geltend gemacht:
  - Verdrahtung der `AuditTierView` mit seiteneffektfreier Auflösung der Baseline-/Quellenmetadaten.
  - Snapshot-Pinning und Reproduktions-Invarianz in `scenarioService.ts`.
- Nachweise: TypeScript ohne Fehler, 20/20 Integrity-Suites, Produktions-Build erfolgreich, Commit `82f349e40c973fe2d88a4981d684642f2077e215` auf Branch `feat/auftrag-016-data-sources`.

### 2. Erste QA-Prüfung

- Nachweise gegen den Chat-Anhang geprüft.
- Die beiden Kernpunkte galten als umgesetzt und getestet — **Freigabe dennoch nicht erteilt**.
- Entscheidung: **NACHBESSERUNG ERFORDERLICH**.
- Begründung: Der verpflichtende Stub-Grep war nicht erfüllt — weiterhin Treffer für `getLeads`, `getDeals`, `getActivities` außerhalb zulässiger `throw`-Guards, u. a. in `simulationService.ts`, `ISimulationService.ts` und Tests.

### 3. Nachbesserungsanweisung

- Veraltete CRM-Methodennamen außerhalb zulässiger `throw`-Guards bereinigen.
- Simulationsmethoden auf eindeutige Namen umstellen: `getSimulationLeads()`, `getSimulationDeals()`, `getSimulationActivities()`.
- Alle Aufrufer, Interfaces und Tests anpassen.
- Stub-Grep erneut ausführen.
- Danach erneut `npx tsc --noEmit`, `npm run verify`, `npm run build`, `git status --short --branch`, `git log -1 --format='%H%n%s%n%D'` vorlegen.

### 4. Zweite Gate-G2-Vorlage nach Nachbesserung

- Erneute Vorlage mit Status „BEREIT ZUR FREIGABE (Gate G2)".
- Korrekturen:
  - Umbenennung in `simulationService.ts` und `ISimulationService.ts`: `getLeads()` → `getSimulationLeads()` usw.
  - Deprecated Stubs in `crmRepository.ts` als informative `never`-Methoden mit direktem `throw` belassen.
  - Aufrufer/Tests aktualisiert: `SimulationContext.tsx`, `AIInsightDrawer.tsx`, `simulationIntegrity.test.ts`, `dataSourceIntegrity.test.ts`.
- Nachweise: Stub-Grep ohne Ausgabe (Exit 0), TypeScript fehlerfrei, 20/20 Integrity-Suites grün, Produktions-Build erfolgreich, Clean Working Tree, Commit `e516d0c0debfb431b13448911689a4f729352ba2`.

### 5. Zweite QA-Prüfung

- Zuvor blockierende Abweichung behoben; Stub-Grep ohne unzulässige Treffer; Simulationsmethoden fachlich klarer benannt; keine erkennbaren Regressionen.
- Entscheidung: **FREIGABE MIT HINWEISEN**.
- Nicht-blockierende Hinweise: Build-Chunk-Größenwarnung (nicht Gate-G2-relevant); Bewertung basierte auf Walkthrough, nicht auf unabhängiger Neu-Ausführung.

### Ergebnisstand

- Gate G2 für AUFTRAG 016 nach Nachbesserung **freigabefähig mit Hinweisen**.
- Einzige blockierende Abweichung der ersten Prüfung: Bereinigung veralteter CRM-Methodennamen außerhalb zulässiger Guards — in der zweiten Vorlage behoben.
- Die unabhängige Neu-Ausführung (Eintrag 2026-09-01) hat die Freigabe bestätigt.
