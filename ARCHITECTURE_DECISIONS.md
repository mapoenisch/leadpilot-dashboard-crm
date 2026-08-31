# LeadPilot Dashboard-CRM
# ARCHITECTURE_DECISIONS.md — Konsolidierter Masterstand

**Stand:** 31.08.2026  
**Dokumentstatus:** Canonical / Living Architecture Document  
**Letzte belastbare Entscheidungsnummer:** **1673**  
**Nächste Entscheidungsnummer:** **1674**

---

## 0. Zweck und Dokumentationsregeln

Dieses Dokument ist die zentrale Entscheidungsquelle für die weitere Entwicklung des
LeadPilot Dashboard-CRM.

### Verbindliche Regeln

1. Jede relevante Architektur-/Produktentscheidung erhält eine fortlaufende Nummer.
2. Eine Empfehlung gilt als beschlossen, wenn sie im Gespräch mit **„alle“** bestätigt wurde.
3. Spätere Änderungen werden als Revision dokumentiert und überschreiben die Historie nicht.
4. Fehlende historische Entscheidungen werden **nicht erfunden**.
5. Fachliche Entscheidungen und technische Implementierungsdetails werden getrennt betrachtet.
6. Der Code muss gegen die beschlossene Architektur auditiert werden; eine dokumentierte
   Entscheidung bedeutet nicht automatisch, dass sie bereits implementiert ist.
7. Diese Datei ersetzt die verschiedenen Zwischenstände `ARCHITECTURE_DECISIONS(…).md`,
   sobald sie in den Projektordner übernommen wurde.

---

# 1. Historischer Dokumentationsstand

## Entscheidungen 1–773

Die historischen Einzelentscheidungen 1–773 sind aus den verfügbaren Quellen noch
nicht vollständig rekonstruiert.

**Regel:** Keine künstliche Rekonstruktion. Belegte historische Eckpunkte dürfen
übernommen werden; fehlende Einzelentscheidungen bleiben als nicht vollständig
rekonstruiert gekennzeichnet.

## Entscheidungen 774–1223

Dieser Bereich ist in den bisherigen Masterständen als konsolidierter
Entscheidungsbestand dokumentiert.

Die Architekturgrundsätze umfassen insbesondere:

- bestehendes LeadPilot-Designsystem als verbindliche UI-Foundation
- Dark-first
- progressive Informationsebenen: Management → Detail → Technik/Audit
- historische Ebene A und simulierte Ebene B klar getrennt
- Decision Support erklärt Ergebnisse, Trade-offs, Risiken und Ursachen
- Anwendung unterstützt Entscheidungen, trifft aber nicht automatisch die strategische Entscheidung

---

# 2. Entscheidungen 1224–1248 — KPI- und Simulations-UI

### 1224 — KPI-Karten
**Entscheidung:** D  
KPI-Karten zeigen aktuellen Wert, Veränderung gegenüber der Ausgangsbasis,
Zielwert und P10–P90-Unsicherheitsbereich. Historische und simulierte Werte bleiben
klar getrennt.

### 1225 — Unsicherheit
**Entscheidung:** D  
Kompakte Range-/Whisker-Anzeige; Details per Hover/Klick.

### 1226 — KPI-Priorisierung
**Entscheidung:** D  
Feste Kern-KPIs plus dynamischer Bereich für relevante KPIs und Risiken.

### 1227 — Stabile Kern-KPI-Reihenfolge
**Entscheidung:** JA

### 1228 — Kritische KPIs
**Entscheidung:** JA  
Subtile Hervorhebung ohne kompletten Kartenumbau.

### 1229 — KPI-Drill-down
**Entscheidung:** JA

### 1230 — Historie und Simulation im Drill-down
**Entscheidung:** JA, klar getrennt.

### 1231 — Herkunft simulierter KPIs
**Entscheidung:** JA  
Szenario und Run müssen nachvollziehbar sein.

### 1232 — Technische IDs auf Management-Karten
**Entscheidung:** NEIN  
`runId` etc. gehören in Detail-/Auditansichten.

### 1233 — Aktives Szenario
**Entscheidung:** JA  
Global sichtbar.

### 1234 — Globaler Simulationsstatus
**Entscheidung:** JA  
Laufend, pausiert und abgeschlossen werden eindeutig dargestellt.

### 1235 — Zentrale Simulation Control Area
**Entscheidung:** JA  
Unabhängig vom geöffneten Analysebereich erreichbar.

---

# 3. Entscheidungen 1249–1273 — Management-KPIs und Treiber

### 1249 — Begrenzte Kern-KPI-Menge
**Entscheidung:** JA

### 1250 — Anzahl Kern-KPIs
**Entscheidung:** A – 4

### 1251 — Kern-KPIs
**Entscheidung:** A – ARR, MRR, Kunden, Cash

### 1252 — EBITDA
**Entscheidung:** JA  
Prominent verfügbar, aber im dynamischen Financial-/KPI-Bereich.

### 1253 — Pipeline Value
**Entscheidung:** JA

### 1254 — Churn
**Entscheidung:** JA

### 1255 — Burn und Runway
**Entscheidung:** JA  
Gemeinsame Liquiditätsinformation.

### 1256 — KPI-Einheit
**Entscheidung:** JA

### 1257 — Veränderung gegenüber Startbasis
**Entscheidung:** JA  
Absolut und relativ verfügbar.

### 1258 — Zielabstand
**Entscheidung:** JA

### 1259 — Zielerreichungswahrscheinlichkeit
**Entscheidung:** JA, kompakt.

### 1260 — P10/P90
**Entscheidung:** JA

### 1261 — Semantik der Veränderung
**Entscheidung:** JA  
KPI-spezifische positive/negative Bewertung.

### 1262 — Semantische Farben
**Entscheidung:** JA  
Bestehende LeadPilot-Semantik verwenden.

### 1263 — Farbe nicht als einziges Signal
**Entscheidung:** JA  
Zusätzlich Icon, Label oder Text.

### 1264 — Sortierung dynamischer KPIs
**Entscheidung:** JA  
Transparente Management-Relevanzregeln.

### 1265 — Relevanzfaktoren
**Entscheidung:** JA  
Zielabweichung, Veränderung, Risiko, Unsicherheit und Einfluss auf andere KPIs.

### 1266 — Erklärbarkeit
**Entscheidung:** JA  
Priorisierung muss begründbar sein.

### 1267 — KPI-Treiber
**Entscheidung:** JA

### 1268 — Hierarchische Treiber
**Entscheidung:** JA  
Ursache-Wirkungs-Ketten.

### 1269 — Top-3-Treiber
**Entscheidung:** JA  
Managementansicht zeigt zunächst drei wichtigste Treiber.

### 1270 — Vollständige Treiberliste
**Entscheidung:** JA  
Weitere Treiber können aufgeklappt werden.

### 1271 — Treiber → Events
**Entscheidung:** JA

### 1272 — Treibervergleich
**Entscheidung:** JA  
Szenariovergleich erklärt Ergebnis- und Treiberunterschiede.

### 1273 — Management-Erklärung
**Entscheidung:** JA  
Regelbasiert, datenbasiert und auf tatsächliche Simulationsergebnisse zurückführbar.

**Übergeordnete Kette:**

`KPI → Ziel → Unsicherheit → Treiber → Ursache-Wirkung → Event → Management-Erklärung`

---

# 4. Entscheidungen 1299–1323 — Analytics / Decision Support

Der dokumentierte Entscheidungsstand führt die KPI-/Treiberarchitektur weiter.
Wesentliche verbindliche Prinzipien:

- KPI-Relevanz ist transparent und erklärbar.
- Treiber werden hierarchisch dargestellt.
- Treiber können bis auf Simulation Events zurückverfolgt werden.
- Szenariovergleiche erklären nicht nur Ergebnisunterschiede, sondern auch deren Treiber.
- Management-Erklärungen werden aus strukturierten Daten erzeugt.

---

# 5. Entscheidungen 1336–1348 — Simulation Engine und Zeit

### 1336 — Simulation Run vs. Analyse Run
**Entscheidung:** JA, konzeptionell vorbereiten

### 1337 — Determinismus und Zufall
**Entscheidung:** JA  
Deterministische Berechnungen und Zufallsprozesse werden strikt getrennt.

### 1338 — Pure Simulationsfunktionen
**Entscheidung:** JA  
Zentrale Simulationsfunktionen möglichst pure / side-effect-free.

### 1339 — State nicht direkt aus UI
**Entscheidung:** JA

### 1340 — State-Änderungen über Commands/Services
**Entscheidung:** JA

### 1341 — Read-only Snapshot während Run
**Entscheidung:** JA

### 1342 — Interne Zeiteinheit
**Entscheidung:** JA  
Monat als zentrale Zeiteinheit; UI kann Quartal/Jahr aggregieren.

### 1343 — Tagesgenauigkeit
**Entscheidung:** JA  
Zeitabhängige Prozesse unterstützen Tagesgenauigkeit.

### 1344 — Simulation Clock
**Entscheidung:** JA

### 1345 — UI-Zugriff auf Clock
**Entscheidung:** NEIN

### 1346 — Explizites Startdatum
**Entscheidung:** JA

### 1347 — Baseline-Zeitraum 2026
**Entscheidung:** JA

### 1348 — Mehrjährige Simulation
**Entscheidung:** JA

---

# 6. Entscheidungen 1349–1398 — Tick/Event, Sales Queue und Customer Success

## 1349–1373 — Simulation Tick und Sales

- **1349:** Simulation Clock besitzt Tick-Nummer.
- **1350:** Tick ist aus vorherigem State, Parametern und RNG-State deterministisch ableitbar.
- **1351:** Ein Tick kann mehrere Events erzeugen.
- **1352:** Event-Reihenfolge innerhalb eines Ticks ist deterministisch.
- **1353:** Berechnungsbasis eines Ticks wird eingefroren.
- **1354:** Folge-Events wirken frühestens im nächsten Berechnungsschritt.
- **1355:** Keine künstliche vollständige Lead→Won-Kette innerhalb eines Ticks.
- **1356:** Event-Prioritätsklassen sind definiert.
- **1357:** Prioritätsreihenfolge ist Bestandteil der Modellversion.
- **1358:** Fällige bestehende Vorgänge werden vor neuen Vorgängen bearbeitet.
- **1359:** Neue Leads gelangen frühestens im nächsten Tick in die Qualifizierungs-/Sales-Logik.
- **1360:** Zeitabhängige Vorgänge besitzen explizites `dueAt`.
- **1361:** `dueAt` führt bei fehlender Kapazität nicht automatisch zum Abschluss.
- **1362:** Fehlende Kapazität erzeugt Queue/Verzögerung.
- **1363:** Queue-/Waiting-Time wird messbar gespeichert.
- **1364:** Queue Time fließt in Bottleneck-Analyse ein.
- **1365:** Sales Queue besitzt persistente Projektion.
- **1366:** Priorität wartender Vorgänge wird dynamisch neu berechnet.
- **1367:** Aktive Vorgänge werden nicht durch höher priorisierte Vorgänge verdrängt.
- **1368:** Nach Abschluss einer Bearbeitungsphase darf neu priorisiert werden.
- **1369:** Bearbeitungsschritte werden nachvollziehbar dokumentiert.
- **1370:** Sales Cycle muss bis zu seinen zeitlichen Ursachen erklärbar sein.
- **1371:** Gesamt-Sales-Cycle und Zeitanteile werden gespeichert.
- **1372:** Analytics unterscheidet Prozesszeit von Kapazitätswartezeit.
- **1373:** Diese Unterscheidung wird in der Managementansicht als Ursache dargestellt.

## 1374–1398 — Customer Success

- **1374:** Eigenes CS-Workload-/Queue-Modell.
- **1375:** CS-Workload abhängig von Kundentyp, Paket, Nutzerzahl und Health.
- **1376:** Priorisierte CS-Warteschlange.
- **1377:** Priorisierung berücksichtigt Health, Churn-Risiko, Kundenwert und Vorgangsalter.
- **1378:** Hohes Churn-Risiko kann Priorität erhöhen.
- **1379:** Customer Value darf Priorität erhöhen, aber nicht allein bestimmen.
- **1380:** CS-Priorität wird dynamisch neu berechnet.
- **1381:** Aktive CS-Vorgänge werden nicht preempted.
- **1382:** CS-Wartezeit und Bearbeitungszeit werden getrennt gespeichert.
- **1383:** CS Queue Time wird gebildet.
- **1384:** Queue Time darf in Health-/Churn-Logik einfließen.
- **1385:** Einfluss einzelner Verspätungen auf Churn ist begrenzt.
- **1386:** Customer Health 0–100.
- **1387:** Health wird durch mehrere Faktoren bestimmt.
- **1388:** Faktoren insbesondere Onboarding, Support, Nutzung/Engagement und offene Probleme.
- **1389:** Sinkende Health erhöht Churn-Risiko.
- **1390:** Churn bleibt probabilistisch; kein einzelner Health-Schwellenwert löst automatisch Churn aus.
- **1391:** `CUSTOMER_CHURNED` beendet Kunden fachlich dauerhaft.
- **1392:** V1 reaktiviert Churned Kunden nicht automatisch.
- **1393:** Re-Engagement ist separater Prozess.
- **1394:** Erfolgreiches Re-Engagement erzeugt neuen Deal-/Akquisitionsvorgang.
- **1395:** Neuer Vorgang referenziert den ursprünglichen Vorgang.
- **1396:** Ursprüngliche Kunden-/Deal-Historie bleibt unverändert.
- **1397:** Analytics unterscheidet Churn-Ursachen nach Health, CS-Kapazität und allgemeinem Churn-Niveau.
- **1398:** Daraus kann ein CS-Bottleneck/Risikotreiber abgeleitet werden.

**Übergeordnete Kapazitätskette:**

`Vorgang → Workload → Priorität → Queue → Kapazität → Wartezeit → Ergebnis`

Customer Success ergänzt:

`CS-Kapazität → Wartezeit/Bearbeitung → Health → Churn-Risiko → Churn`

---

# 7. Entscheidungen 1449–1473 — State Machines und Konsistenz

- **1449:** Jede fachliche State-Änderung erfolgt über definierte State Transition.
- **1450:** Jede Transition validiert den aktuellen Zustand.
- **1451:** Wichtige Entitäten verwenden explizite State Machines.
- **1452:** Nur fachlich erlaubte Übergänge.
- **1453:** Kein direkter Funnel-Sprung, z. B. `NEW` → `WON`.
- **1454:** `WON` nur bei erfüllten fachlichen Voraussetzungen.
- **1455:** Kunde entsteht nur über gültigen fachlichen Übergang, insbesondere `DEAL_WON`.
- **1456:** `CUSTOMER_CHURNED` nur für aktuell aktiven Kunden.
- **1457:** Ungültige Transition erzeugt strukturierten Fehler.
- **1458:** Fachliche und technische Fehler werden getrennt behandelt.
- **1459:** Fachlich ungültige Events werden abgewiesen und diagnostiziert.
- **1470:** Identischer State + identische Parameter → deterministisch identisches Analytics-Ergebnis.
- **1471:** Zentrale Invarianten können nach jedem Tick geprüft werden.
- **1472:** Invariantenverstoß markiert Run diagnostisch als fehlerhaft.
- **1473:** Zentrale Invarianten umfassen u. a. `ARR = MRR × 12`, kein aktiver MRR nach Churn und gültige Funnel-Zustände.

**Übergeordnete Regel:**

`Event → Validierung → atomare State Transition → konsistenter Snapshot → Analytics`

---

# 8. Entscheidungen 1474–1573 — Snapshots, Identitäten, Treiber, Szenariovergleich, Maßnahmen

## Snapshots

- Jeder abgeschlossene Tick besitzt einen unveränderlichen Snapshot-Zeitpunkt.
- Snapshot ist eindeutig `runId` + `tickId` zugeordnet.
- Snapshot speichert `simulationDay`.
- Snapshot enthält vollständigen Simulations-State.
- Zusätzlich existieren optimierte KPI-/Analytics-Projektionen.
- Dashboard arbeitet grundsätzlich mit Projektionen.
- Vollständiger State dient primär Detailanalyse, Rekonstruktion und Debugging.
- Snapshot-Frequenz ist in V1 fest definiert; zunächst Snapshot je Tick.
- Spätere Kompression/Intervalle werden unterstützt.
- Snapshots referenzieren Modell- und Schema-Version.
- Snapshots werden nach Erstellung nicht verändert.
- Löschen alter Snapshots wird in V1 grundsätzlich vermieden.
- Spätere technische Retention ist möglich.
- Historische Fach-/Auditdaten dürfen durch Retention nicht unbemerkt gelöscht werden.
- Snapshot kann aus Event-Historie reproduziert werden.
- Abweichungen zwischen gespeichertem und rekonstruiertem Snapshot werden als Integritätsfehler erkannt.

## Decision Support / Maßnahmen

- Snapshot → Identität → Event/Audit → Treiber → Szenariovergleich → Maßnahme → Simulation.
- Parameter → Wirkung → KPI kann dargestellt werden.
- Maßnahmen können mehrere Parameter ändern.
- Jede Maßnahme besitzt Startzeitpunkt.
- Enddatum ist optional.
- Ramp-up ist optional.
- Wirksamkeit beginnt erst ab Startzeitpunkt.
- Ausgeführte Maßnahmen werden unveränderlich historisch dokumentiert.
- Noch nicht ausgeführte Maßnahmen dürfen verändert werden.
- Bereits ausgeführte Maßnahmen dürfen nicht rückwirkend verändert werden.
- Wirkungsvorschau kann KPIs, Risiken und Trade-offs simulieren.
- Eine Maßnahme kann als eigenes Szenario simuliert werden, ohne das bestehende Szenario zu verändern.

**Decision-Support-Kreislauf:**

`Beobachten → verstehen → Maßnahme definieren → simulieren → vergleichen → entscheiden`

---

# 9. Entscheidungen 1574–1673 — Command Layer, Baseline, Szenarioversionen und Persistenz

## 1574–1584 — Command/Application Layer

- Klarer Command Layer zwischen UI und Simulation Engine.
- Commands werden validiert.
- Commands besitzen eindeutige IDs.
- Commands können Correlation IDs tragen.
- Technische Command-Ausführung kann protokolliert werden.
- Command-Log und fachliche Event-Historie bleiben getrennt.
- Zentraler Application Service koordiniert Szenario, Parameter, Run und Engine.

## 1585–1600 — Schichten- und Modelltrennung

- Simulation Engine bleibt unabhängig von UI, React und Browser-APIs.
- Persistence erfolgt über Repository-/Storage-Interfaces.
- Domain Model, Persistence Model und View Model bleiben getrennt.
- Transformationen erfolgen explizit über Mapper/Adapter.

## 1601–1616 — CRM-Baseline

- CRM-Daten werden über Repository gekapselt.
- CRM-Daten werden explizit als Baseline-Input in einen Run übernommen.
- Jeder Run erhält Input Snapshot bzw. Baseline-Version.
- CRM-Änderungen verändern bestehende Runs nicht.
- Neue Ausgangsdaten erzeugen neue Baseline-Version.
- Baseline ist Bestandteil der Reproduzierbarkeit.
- Verwendete Baseline wird beim Run-Start angezeigt.

## 1617–1625 — Run Manifest / Parameter

- Run speichert verwendete Parameter-Version.
- Unveränderliches Run Manifest enthält Reproduzierbarkeitsinformationen.
- Parameter werden während eines laufenden Runs nicht verändert.
- Änderungen erfolgen über Entwürfe und werden explizit als neuer Szenariostand angewendet.

## 1626–1636 — Szenario-Lifecycle

- Szenarioentwürfe besitzen Draft-Status.
- Szenarien können gespeichert und archiviert werden.
- Historische Runs bleiben erhalten.
- Physisches Löschen von Szenarien wird in V1 vermieden.
- Szenario, Szenarioversion und Run sind eigenständige Objekte.
- Jeder Run referenziert exakt eine Szenarioversion.

## 1637–1648 — Szenarioversionen / Diff

- Szenarioversionen können verglichen werden.
- Parameteränderungen werden als Diff dargestellt.
- Diff kann zu betroffenen KPIs und Treibern führen.
- Versionen sind nach Run-Start unveränderlich.
- Änderungen erzeugen neue Versionen.
- Frühere Versionen können als Ausgangspunkt kopiert werden.

## 1649–1660 — Version History / Audit

- Szenarien besitzen chronologische Version History.
- Versionen können technischen Actor referenzieren.
- Zentrale Audit Timeline unterscheidet Benutzeraktionen, Systemaktionen und Simulation Events.
- Auditdaten bleiben von der fachlichen immutable Event-Historie getrennt.
- Auditdaten bleiben unveränderlich.

## 1661–1673 — Archivierung / Integrität

- Wichtige Datenobjekte verwenden grundsätzlich Soft Delete bzw. Archivierung.
- Physisches Löschen bleibt auf eindeutig technische, nicht revisionsrelevante Daten beschränkt.
- Referenzielle Integrität wird zwischen Companies, Contacts, Deals, Customers, Runs und Events sichergestellt.
- Fachlich atomare Operationen müssen auch persistenzseitig konsistent abgeschlossen werden.
- Inkonsistente oder nur teilweise gespeicherte Ergebnisse dürfen nicht als erfolgreich gemeldet werden.

**Übergeordnete Architektur:**

`UI → Commands → Application Services → Domain/Simulation Engine → Repository/Storage`

**Reproduzierbare Simulation:**

`CRM-Baseline → Szenarioversion → Run Manifest → Run → Snapshots/Events → Analytics`

Historische Daten, Szenarioversionen und abgeschlossene Runs werden niemals stillschweigend
durch spätere Änderungen überschrieben.

---

# 10. Verbindliche technische Kernarchitektur

Die aktuell dokumentierte Zielarchitektur lautet:

- Ebene A = historisch / read-only
- Ebene B = Simulation
- `Scenario → ScenarioVersion → SimulationRun → RunManifest / Events / Snapshots / Analytics`
- SimulationEngine unabhängig von UI und Browser-APIs
- SimulationClock liefert fachliche Zeit
- DeterministicRNG liefert Zufall
- State Transitions sind atomar
- ParameterRegistry ist Single Source of Truth
- Preflight ist side-effect-free
- Worker ist von React, DOM, IndexedDB und UI-Repositories isoliert
- Persistence läuft über Repository-/Storage-Abstraktionen
- Event History ist Source of Truth
- Snapshots sind immutable und ersetzen Events nicht
- Domain-, Persistence- und View-Modelle bleiben getrennt
- React enthält keine fachliche Simulations-, Statistik- oder Persistence-Logik
- ScenarioService orchestriert Scenario/Version/Run
- SimulationService orchestriert Live-Simulation/Worker
- UI folgt Management → Detail → Technik/Audit
- historische und simulierte Werte werden klar getrennt
- bestehendes LeadPilot-Designsystem bleibt UI-Foundation

---

# 11. Aktueller Implementierungsstand — CRM-Routing & Views

## Abnahme 31.08.2026

Das CRM-Routing wurde bereinigt und im laufenden Browser validiert.

### `s-companies` — Unternehmen (Accounts)

Dedizierte `CompaniesView`.

- 20 importierte Unternehmen
- 4 KPI-Karten
- vollständige Tabelle
- Firmografie, Domain, Branche, Stadt, PLZ, Mitarbeiter
- Suche und Branchenfilter
- keine Reiternavigation zu anderen CRM-Entitäten

### `s-deals` — Deal Pipeline

Dedizierte `DealsView`.

- 40 historisch importierte Funnel Deals
- Pipeline-Gesamtvolumen: 1.000.000 €
- gewonnene Deals: 8 / 172.000 €
- offene Pipeline: 20 / 559.000 €
- Stage- und Suchfilter
- keine Reiternavigation

### `s-activities` — Aktivitäten-Historie

Dedizierte `ActivitiesView`.

- 10 Aktivitäten im validierten Audit-Trail
- Aktivitätstypen / Kanäle
- Zeitstempel
- Projekt/Lead
- Beschreibung
- ausgeführt durch
- Status
- Typfilter
- keine Reiternavigation

### `s-leads` / `s-crm` — Leads & Kontakte

Bestehende CRM-Datenansicht.

- 100 Kontakte
- 20 Unternehmen
- 40 importierte Funnel Deals
- Tab-Switcher:
  - Kontakte (100)
  - Unternehmen (20)
  - Funnel Deals (40)
  - Supabase & Import Audit

### Technische Änderungen

`App.tsx` übergibt `activeSubView={activeView}` an `CRMView`.

`CRMView.tsx` besitzt die Routing-Weiche für:

- `s-companies` → `CompaniesView`
- `s-deals` → `DealsView`
- `s-activities` → `ActivitiesView`
- `s-leads` / `s-crm` → CRM-Hauptansicht

Neue/angepasste Dateien:

- `src/features/crm/components/CompaniesView.tsx`
- `src/features/crm/components/DealsView.tsx`
- `src/features/crm/components/ActivitiesView.tsx`
- `src/features/crm/CRMView.tsx`
- `src/app/App.tsx`
- `src/services/db/supabaseClient.ts`

Die Supabase-Konfiguration erkennt Entwicklungs-Platzhalter wie
`your-project.supabase.co`, damit bei fehlender echter Konfiguration kein
unnötiger DNS-Timeout entsteht und der validierte lokale Import verwendet wird.

---

# 12. Aktuelle Browser-Abnahme

Validiert wurden:

| Route | Ergebnis |
|---|---|
| `s-companies` | Unternehmen (Accounts), 20 Tabellenzeilen |
| `s-deals` | Deal Pipeline, 40 Tabellenzeilen |
| `s-activities` | Aktivitäten-Historie, 10 Tabellenzeilen |
| `s-leads` | Leads & Kontakte, 100 Tabellenzeilen |

Alle vier Routen wurden im laufenden Browser korrekt gerendert.

---

# 13. Build- und Regression-Status

Zuletzt dokumentiert:

- `npm run build` → **Exit Code 0**
- `npx tsc --noEmit` → erfolgreich
- `npx tsx scripts/verifyIntegrity.ts` → **17/17 Suiten erfolgreich**
- Browser-Validierung der vier CRM-Subviews → erfolgreich

Damit ist der aktuelle CRM-Routing-/View-Umbau für den geprüften Scope
technisch abgenommen.

---

# 14. Gap-Analyse / Prozess

Die Dokumentation unterscheidet strikt:

1. **IMPLEMENTIERT**
2. **TEILWEISE IMPLEMENTIERT**
3. **NUR BESCHLOSSEN**
4. **ECHTES OFFENES GAP**
5. **BEWUSST FÜR SPÄTER**

Eine Architekturentscheidung wird nicht automatisch als Implementierungs-Gap
klassifiziert. Dafür ist ein Code-Audit erforderlich.

Die vorhandene Gap-Analyse dokumentiert, dass die Aufträge 001–008 für ihren
jeweiligen Scope abgeschlossen/verifiziert wurden. Besonders die
KPI-Zeitreihenaggregation umfasst tickweise Aggregation, P10/P50/P90,
Mean/StdDev/Min/Max, ausschließlich COMPLETED Runs, strikte Tick-Ausrichtung,
deterministischen Output und unveränderte Eingabedaten.

---

# 15. Historische Quellen / Konsolidierungsnotiz

Konsolidiert wurden die verfügbaren Projektstände von:

- `ARCHITECTURE_DECISIONS.md`
- `ARCHITECTURE_DECISIONS_1299-1323.md`
- `ARCHITECTURE_DECISIONS_1349-1398_ADDENDUM.md`
- `ARCHITECTURE_DECISIONS_AKTUALISIERT.md`
- `ARCHITECTURE_DECISIONS(10).md`
- `LEADPILOT_GAP_ANALYSIS_NACH_AUFTRAG_008.md`
- vorhandene Projekt-/Legacy-Referenzen

Zwischenstände mit widersprüchlichen „Nächste Entscheidungsnummer“-Angaben
1224, 1249, 1274, 1399, 1474 oder 1574 sind **überholt**.

Der belastbare aktuelle Stand ist:

**Letzte Entscheidung: 1673**  
**Nächste Entscheidung: 1674**

---

# 16. Aktueller Arbeitsauftrag

Die Architekturentscheidungsphase wird nicht blind mit weiteren Fragen fortgesetzt.

Der nächste Prozessschritt ist:

**Code-vs.-Architecture Audit des aktiven Workspace**

Dabei wird geprüft:

- welche Entscheidungen bereits implementiert sind,
- welche nur teilweise implementiert sind,
- welche ausschließlich beschlossen sind,
- welche echten Gaps darstellen,
- welche bewusst später vorgesehen sind.

Ziel:

**Keine Doppelimplementierung, keine unbelegten Gaps und keine Abweichung von der
beschlossenen Architektur.**

---

# 17. Änderungsprotokoll

| Datum | Änderung |
|---|---|
| 2026-08-29 | Zentrale Architektur-Dokumentation angelegt. |
| 2026-08-29 | Entscheidungen 774–1223 konsolidiert dokumentiert. |
| 2026-08-29/30 | KPI-, Simulation-, Queue-, State-Machine-, Snapshot-, Decision-Support- und Persistenzentscheidungen ergänzt. |
| 2026-08-30 | Entscheidungen bis 1673 als aktueller belastbarer Masterstand festgestellt. |
| 2026-08-30 | Gap-Analyse-Prozess formalisiert. |
| 2026-08-31 | CRM-Routing und CRM-Subviews implementiert und per Browser validiert. |
| 2026-08-31 | Build, TypeScript-Prüfung und 17/17 Integrity-Suiten erfolgreich verifiziert. |
| 2026-08-31 | Dieses Dokument als konsolidierter Masterstand vorbereitet. |

---

## MASTERSTATUS

**ARCHITECTURE_DECISIONS.md**

**Letzte belastbare Entscheidung:** `1673`  
**Nächste Entscheidung:** `1674`  
**CRM-Routing:** ABGENOMMEN  
**Build:** GRÜN  
**Regression:** 17/17 GRÜN  
**Nächster Schritt:** CODE-vs.-ARCHITECTURE AUDIT
