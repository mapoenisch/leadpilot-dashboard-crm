# LeadPilot Dashboard-CRM — Bauplan (Post-V1.0-Konsolidierung)

**Stand:** 31.08.2026
**Ausgangslage:** V1.0 getaggt (`v1.0.0` @ `f8384fb`), Teil B der Architektur zu ~80–85 % im Code umgesetzt, ~18 Integrity-Suiten grün berichtet.
**Ziel dieses Plans:** die 7 Restbefunde (C4-1…7 aus `ARCHITECTURE_DECISIONS.md`) sauber abarbeiten, ohne Big-Bang, mit klaren Abnahmekriterien.

Referenz für alle Befund-Nummern: `ARCHITECTURE_DECISIONS.md` → Teil C.4.

---

## 0. Kurzfassung

| Phase | Auftrag | Inhalt | Aufwand | Status |
|---|---|---|---|---|
| **0** | — | Doku-Sign-off + B20/B21/B22 in Teil B + `ScenarioParameters` v1 einfrieren | ~1 Tag | ✅ erledigt |
| **1** | `AUFTRAG_015_REPRODUCIBILITY` | `systemContext` (Clock/IDs) injiziert, `simulationStartDate` explizit, `correlationId`, deterministische errorIds, Golden-Run-Test, Queue-Historie-Test (C4-2/3/4/5/6) | ~2–3 Tage | ✅ Gate G1 (unabh. verifiziert 01.09.) |
| **2** | `AUFTRAG_016_DATA_SOURCES` | Datenquellen-Abstraktion (`DataSource`/`DataSourceRegistry`/`BaselineSnapshotService`) + n8n-Offline-Fabrik + Schreib-Stubs entfernt (C4-1) | ~3–5 Tage | ✅ Gate G2 (unabh. verifiziert 01.09.) |
| **3a** | `AUFTRAG_017_MASSNAHMEN` | Maßnahmen als Objekte + `EffectiveParameterResolver` + Wirkungsvorschau + Katalog-Parameter in die Engine verdrahten (419–468, 1474–1573) | groß | ✅ Gate G3 erfüllt |
| **3b** | `AUFTRAG_018_KPI_ZEITREIHEN_UI` | KPI-Detailseite: Zeitreihe + P10/P90-Band + Zielpfad + Monte-Carlo-Histogramm + Treiber-Drill-down (1274–1323) | mittel–groß | geplant — **als Nächstes** |
| **3c** | `AUFTRAG_019_SZENARIOVERGLEICH_TIEFE` | über A/B hinaus: 3–4 Szenarien, Treiber-Diff, Trade-off-Hervorhebung (849–873, 1637–1648) | mittel | geplant — nach 018 |

**Reihenfolge ist bindend:** 0 → 1 → 2 → 3a → 3b → 3c. Begründung 3a zuerst:
ohne Maßnahmen bleibt der Decision-Support-Kreislauf offen (`Beobachten → verstehen
→ Maßnahme definieren → simulieren → vergleichen → entscheiden`). 3b macht die
Maßnahmenwirkung sichtbar, 3c erweitert den vorhandenen Vergleich.

---

## 1. Entscheidungspunkte — ENTSCHIEDEN am 31.08.2026

Alternativen bleiben stehen (Nachvollziehbarkeit). Gewählt = ✅.

### D1 — Was ist die App? ✅ ENTSCHIEDEN

**Firmeninternes Echtzeit-Dashboard eines fiktiven Unternehmens**, gespeist aus
**austauschbaren Datenquellen** — heute simuliertes CRM + n8n-Baselines, später
theoretisch **eine oder mehrere echte Quellen** (HubSpot, Salesforce, Postgres, API).

Kein operatives CRM. Umsetzung über eine `DataSource`-Abstraktion mit
Frozen-Baseline-Reproduzierbarkeit (`ARCHITECTURE_DECISIONS.md` **B22**) →
`AUFTRAG_016_DATA_SOURCES`. Schreib-Stubs (`getLeads/getDeals/getActivities/
updateLeadStatus/addLead`) werden entfernt bzw. `throw`.

**Was jetzt gebaut wird:** nur die Naht — `DataSource`-Interface,
`DataSourceRegistry`, `BaselineSnapshotService`, zwei Quellen
(`SimulatedCrmSource`, `BaselineFileSource`). **Nicht jetzt:** reale Konnektoren,
`CompositeDataSource` (Merge mehrerer Quellen), echte `LiveFeed` — je ein eigener
Auftrag, aber durch die Interfaces vorbereitet (ein `HubSpotSource` ist ein
Drop-in, kein anderer Code ändert sich).

*Verworfen:* „Simulations-Tool ohne Quellen-Abstraktion" (zu eng für das Ziel),
„vollwertiges operatives CRM jetzt" (großes Fass, widerspricht V1.0-Abnahme).

### D2 — Rolle von n8n (steuert AUFTRAG_016)

| Option | Konsequenz |
|---|---|
| **A — n8n als Offline-Generator, Output = versionierte JSON-Artefakte** ✅ *Empfehlung* | n8n läuft on demand im Docker, erzeugt `baseline-<version>.json`, App lädt gepinnte Version. Keine Laufzeitkopplung. Einfachste Infrastruktur. |
| B — n8n schreibt direkt in Supabase, getaggt mit `baseline_version` | „Realistischer", aber: Supabase-Schema-Migration nötig, n8n→Supabase-Credentials, und die App braucht trotzdem einen Pinning-Mechanismus. Mehr Infra, kein fachlicher Mehrwert für ein Solo-Projekt. |
| C — n8n als Live-Webhook-Backend, App ruft n8n zur Laufzeit | **Abgelehnt.** Zerstört Reproduzierbarkeit (jeder Run bekäme andere Baseline) und Baseline-Versionierung (1601–1625). |

### D3 — Wo liegt die Baseline? (steuert AUFTRAG_016)

| Option | Konsequenz |
|---|---|
| **A — versionierte JSON-Dateien im Repo** unter `src/features/crm/data/baselines/baseline-<version>.json` ✅ *Empfehlung* | Diffbar, versioniert via Git, keine Infra, deterministisch ladbar. `crmImporter` bekommt eine `baselineVersion`-Auswahl. |
| B — Supabase-Tabelle + `baseline_version`-Spalte | Setzt D2-B voraus. Braucht Migration + Seeder-Anpassung. Sinnvoll nur, wenn du ohnehin Multi-Client/Multi-User willst. |
| C — JSON ist Source of Truth, wird zusätzlich in Supabase geseedet | Beides pflegen. Nur wenn du die Supabase-Ansicht im UI brauchst UND Git-Diffbarkeit willst. |

### D4 — Injektionsmechanismus für Clock/IDs in `ScenarioService` (steuert AUFTRAG_015)

Kontext: `ScenarioService` ist Singleton (`private constructor`, `getInstance()`). Aktuell `Math.random()` an Z. 87/192/205/357, `new Date().toISOString()` an Z. 90/146/206/313.

| Option | Konsequenz |
|---|---|
| **A — `RunOptions`-Objekt-Parameter auf `runScenarioVersion`/`reRun` + Modul `systemContext.ts` mit `clock()`/`idFactory` (test-überschreibbar)** ✅ *Empfehlung* | Minimal-invasiv, Singleton bleibt, alle bestehenden Call-Sites laufen unverändert (Defaults). Tests übergeben `{ now, simulationStartDate, seed, runIdSuffix }` bzw. setzen `systemContext.override({...})`. |
| B — Konstruktor bekommt `deps`-Objekt + `ScenarioService.createForTest(deps)` | Sauberere DI, aber Singleton-Verdrahtung (`getInstance`, exported `scenarioService`) muss angefasst werden; `SimulationContext.tsx` Prop `scenService?` bleibt kompatibel. |
| C — DI-Container | Overkill für die Projektgröße. |

### D5 — Testframework (steuert AUFTRAG_015)

Kontext: kein `test`-Script in `package.json`. Konvention: `export async function run<Name>Test(): Promise<{success:boolean; log:string[]}>`, registriert in `scripts/verifyIntegrity.ts`, Lauf via `npx tsx scripts/verifyIntegrity.ts`.

| Option | Konsequenz |
|---|---|
| **A — Konvention beibehalten, `npm run verify` + `npm test` als Alias ergänzen** ✅ *Empfehlung* | Null neue Dependencies, ein Teststil, CI-fähig. Neue Suiten `runReproducibilityTest`, `runQueueHistoryTest`. |
| B — Vitest für neue Tests einführen | Bessere Assertions/Watch/Coverage, aber zwei Teststile koexistieren; Migrationsschuld. Nur wenn Phase 3 groß wird. |

### D6 — `correlationId`-Umfang (C4-2, steuert AUFTRAG_015)

| Option | Konsequenz |
|---|---|
| **A — `correlationId: string` auf `RunManifest` + in jedes `SimulationEvent` durchgereicht** ✅ *Empfehlung* | ~20 Zeilen, deckt die Nachvollziehbarkeit aus 1574–1584 ab. Kein Bus. |
| B — separates Command-Log getrennt von der Event-Historie | Eigene Persistenzstruktur + UI. „Ausbaustufe 2", nicht jetzt. |

### D7 — Größe des synthetischen CRM (AUFTRAG_016)

| Option | Konsequenz |
|---|---|
| **A — gleich wie heute: 20 Companies / 100 Contacts / 40 Funnel-Deals + ~200 historische Activities** ✅ *Empfehlung* | Deckungsgleich mit V1.0-Baseline, Tests/Snapshots bleiben vergleichbar. n8n macht dieselbe Größe reproduzierbar + parametrierbar. |
| B — konfigurierbare Größe (z. B. 20 / 100 / 200 / 500) | n8n-Workflow bekommt Input-Parameter. Mehr Testaufwand (Snapshot-Größen ändern sich). Sinnvoll für „Portfolio klein vs. Enterprise groß"-Vergleich. |

---

## 2. Phase 0 — Doku & Sign-off (kein Code-Auftrag)

Checkliste:

- [ ] `ARCHITECTURE_DECISIONS.md` durchsehen, Stichproben in Teil A, dann **committen** (eigener Commit, getrennt vom WIP `src/`-Kram).
- [ ] Teil B ergänzen um **B20 — Ausführungspfade**:
  > Es gibt zwei Pfade *by design*:
  > **Live/Playground** (`SimulationService`, `window.setTimeout`, nicht reproduzierbar, nie entscheidungsrelevant, schreibt **nie** in Snapshot-/Run-Store) und
  > **Reproduzierbare Runs** (`ScenarioService` + Worker, deterministisch, seed-/manifest-basiert, einzige Quelle entscheidungsrelevanter Zahlen).
- [ ] Teil B ergänzen um **B21 — Anwendungs-Schichtung (V1, beschlossen)**:
  > `UI → SimulationContext → ScenarioService / SimulationService → Domain/Engine → Repository/Storage`.
  > Kein `CommandBus` in V1; Nachvollziehbarkeit über `correlationId`. Voller Command Layer (1574–1584) = Ausbaustufe.
- [ ] `src/types/scenario.ts` — Doc-Block über `ScenarioParameters`:
  > `// V1 PARAMETER SURFACE — bewusster Ausschnitt (10 Felder). NICHT in V1: Kanalbudgets einzeln, Ramp-ups, Lead-Expiration, Setup-Fees, Paketpreise (Entscheidungen 149–478). Erweiterung = eigener Auftrag mit ParameterRegistry-Eintrag + Validierung + UI + Test.`
- [ ] `ARCHITECTURE_DECISIONS.md` Teil C — Entscheidungsbereiche **149–478** und **1274–1323** ausdrücklich als **NUR BESCHLOSSEN** listen.
- [ ] `V1.0_RELEASE.md` und Git-Log-Auftragsnummern auf **eine** Zählung bringen (Vorschlag: `ANTIGRAVITY_AUFTRAG_0XX` ist führend; „023A"/„007"/„009" darauf mappen).

Abnahme Phase 0: ein Commit „docs: consolidate architecture + freeze v1 parameter surface", `git status` sauber bis auf den bekannten `src/`-WIP.

---

## 3. Auftrags-Dateien

Detailausführung, Datei-für-Datei, mit Signaturen und Testassertions — direkt an einen Coding-Agent übergebbar:

- `ANTIGRAVITY_AUFTRAG_015_REPRODUCIBILITY.md` — C4-2/3/4/5/6 · **erledigt (G1)**
- `ANTIGRAVITY_AUFTRAG_016_DATA_SOURCES.md` — C4-1 (Datenquellen-Abstraktion + n8n-Fabrik) · **erledigt (G2)**
- `ANTIGRAVITY_AUFTRAG_017_MASSNAHMEN.md` — Maßnahmen + `EffectiveParameterResolver` + Wirkungsvorschau + Katalog-Parameter verdrahten · **als Nächstes (G3)**

**Noch zu schreiben (Kurzskizze, Detaildatei folgt bei Start):**

### AUFTRAG 018 — KPI-Zeitreihen-Detailseite (1274–1323)
Eigene Analyse-Seite je KPI: Zeitreihe (Median) + P10/P90-Unsicherheitsband +
Zielpfad/Ziellinie + Übergang Historie→Simulation + Monte-Carlo-Histogramm mit
P10/Median/P90-Markern + Einzel-Run-Overlay (max. 5) + Treiber-Bereich mit
Drill-down zu Events. Umschaltung absolut / Δ-Baseline / %. Zentrale KPI-Semantik
(Zielrichtung, Schwellen) aus einem KPI-Modell, nicht in Komponenten dupliziert.
Neue Suite `023 - KPI Time Series & Distribution UI`. Kein Engine-Eingriff.

### AUFTRAG 019 — Szenariovergleich-Tiefe (849–873, 1637–1648)
Vorhandenen A/B-Diff (`compareVersions`, Suite 014) erweitern: 3–4 Szenarien
gleichzeitig; Treiber-Diff (nicht nur KPI-Diff); automatische Identifikation der
relevantesten Unterschiede mit Ursache; explizite Trade-off-Hervorhebung
(Growth / Profitability / Liquidity / Acquisition / Retention); „Konfiguration aus
Vergleich übernehmen". Kein künstlicher Gesamt-Score. Neue Suite
`024 - Multi-Scenario Comparison`.

---

## 4. Abnahmetore (Gates)

| Gate | Kriterium | Status |
|---|---|---|
| **G0** | Phase 0 committet; Teil B enthält B20–B22; Parameter-Surface eingefroren. | ✅ |
| **G1** | `tsc` grün · `npm run verify` grün (alle Alt-Suiten + Reproducibility + Queue History) · Golden-Run: derselbe Run 2× → identischer Event-Stream, End-Snapshot, Manifest (bis auf `createdAt`/`runId`). | ✅ (01.09. unabh.) |
| **G2** | `DataSource`/`DataSourceRegistry`/`BaselineSnapshotService` da · `simulated-crm` + n8n-`baseline-file:*` registriert · zwei Baselines koexistieren · alter Run an Original-`baselineVersion` gebunden · aktive Quelle + Baseline im Run-Start-UI · Schreib-Stubs `throw` · Fremdquelle registrierbar ohne Bruch. | ✅ (01.09. unabh.) |
| **G3** (AUFTRAG 017) | `tsc`/`verify` (inkl. Suite 022)/`build` grün · Golden-Run **ohne** Maßnahmen byte-gleich · Reproduzierbarkeit **mit** Maßnahmen · `previewMeasures` persistiert nichts · Resolver-Tests (Ramp-up, Ende, Clamp, Mehrfach) · Konfliktwarnung · **jeder verdrahtete Katalog-Parameter verändert nachweislich eine Kern-KPI** · Teil C: 419–468 → IMPLEMENTIERT. | offen |
| **G3b/c** | pro Feature (018, 019): eigener Auftrag, eigene Integrity-Suite, Teil C von NUR BESCHLOSSEN → IMPLEMENTIERT. | offen |

---

## 5. Risiken & Gegenmaßnahmen

| Risiko | Gegenmaßnahme |
|---|---|
| Golden-Run-Test schlägt fehl, weil irgendwo noch `Math.random()`/`Date.now()` in der Tick-Kette steckt | AUFTRAG_015 Schritt 1: repo-weiter Grep als Akzeptanzbedingung; erlaubte Rest-Fundstellen explizit whitelisten (nur `SimulationService`-Live-Loop + Error-Path vor Fix). |
| n8n-Workflow erzeugt inkonsistente Referenzen (Contact ohne Company etc.) | AUFTRAG_016: Validierungs-Node am Workflow-Ende + `BaselineSnapshotService.assertIntegrity` + `runDataSourceTest` in der App (referenzielle Integrität, Zählwerte, Periode). |
| Snapshot-/Test-Baselines ändern sich durch neue Baseline-Daten → viele Suiten rot | D7-A (gleiche Größen/Verteilungen wie V1.0); `baseline-2026-08-31-v1.json` als „identisch zu V1.0" markieren; neue n8n-Baseline erst als `-v2`. |
| `runScenarioVersion` wird durch `BaselineSnapshotService.capture` async → Aufrufer brechen | AUFTRAG_016 Schritt 5: `SimulationContext`-Callbacks (`runVersion`/`reRun`/`reproduce`) auf `await` umstellen; sind bereits `useCallback`. |
| Singleton-Umbau (D4-B) bricht `SimulationContext`-Verdrahtung | D4-A gewählt (Options-Param + `systemContext`, kein Singleton-Umbau). |

---

## 6. Status & nächste Schritte (Stand 01.09.2026)

**Erledigt:** Phase 0, AUFTRAG 015 (G1), AUFTRAG 016 (G2) — alle nach `main`
gemergt (FF, HEAD `e516d0c`), unabhängig verifiziert (`docs/BUILD_LOG.md`).

**Offen — klein:**
1. `main` nach `origin/main` pushen.
2. `scripts/verifyIntegrity.ts`: Suite-Label `018-A` (Suite #17) → `017`.
3. Feature-Branches `feat/auftrag-015-…` / `feat/auftrag-016-…` löschen (`git branch -d`).

**Offen — nächster Auftrag:**
4. `git switch -c feat/auftrag-017-massnahmen` → `ANTIGRAVITY_AUFTRAG_017_MASSNAHMEN.md` abarbeiten, Gate **G3**.
   Erster Schritt im Auftrag ist ein Audit (welche Katalog-Parameter wirken heute überhaupt) — davon hängt ab, ob 017 in einem Durchgang läuft oder in 017a/017b splittet (Entscheidungspunkt D8 in der Auftragsdatei).

**Konventionen:**
- QA-/Bau-Protokolle → `docs/BUILD_LOG.md` (neueste oben), nicht als lose Dateien im Root.
- Integrity-Suiten fortlaufend nummeriert (Suite ≠ Auftrag): nächste freie ist `022`.
