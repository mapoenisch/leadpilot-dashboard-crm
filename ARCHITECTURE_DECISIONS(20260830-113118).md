# LeadPilot Dashboard-CRM
# Architektur- und Entscheidungsdokumentation

**Projekt:** LeadPilot Dashboard-CRM  
**Projektordner:** `/Users/marcpoenisch/Documents/Projekte/LeadPilot Dashboard-CRM/`  
**Dokument:** `ARCHITECTURE_DECISIONS.md`  
**Stand:** 2026-08-29  
**Zweck:** Zentrale, fortlaufende Dokumentation aller verbindlichen Produkt-, Fach- und Architekturentscheidungen.

---

## 0. Dokumentationsregeln

1. Jede relevante Entscheidung erhält eine fortlaufende Entscheidungsnummer.
2. Eine übernommene Empfehlung gilt als **beschlossen**, sofern sie im Gespräch mit „alle“ bestätigt wurde.
3. Eine spätere Änderung überschreibt die historische Entscheidung nicht. Sie wird als **Revision** dokumentiert.
4. Entscheidungen dürfen nicht aus Vermutungen rekonstruiert werden. Nicht belegbare historische Punkte werden als **zu rekonstruieren** markiert.
5. Fachliche Entscheidungen und technische Implementierungsdetails werden getrennt betrachtet, bleiben aber miteinander verknüpft.
6. Dieses Dokument ist die zentrale Entscheidungsquelle für die weitere Entwicklung.

---

# 0.1 Quellenkonsolidierung – frühere Projekt-Chats

Am 2026-08-29 wurden die vom Nutzer als Projektquellen bereitgestellten früheren
Gesprächsprotokolle geprüft und mit diesem Entscheidungsdokument abgeglichen.

Berücksichtigte Quellen:

1. `Teilgespräch · Webapp gemeinsam planen.txt`
2. `Teilgespräch · Teilgespräch · Webapp gemeinsam planen.txt`
3. `Webapp gemeinsam planen.txt`
4. der bisherige Stand von `ARCHITECTURE_DECISIONS.md`
5. vorhandene Projekt-/README-Informationen aus den bereitgestellten Quellen

## Dokumentationsprinzip

Die Quellen enthalten für frühe Projektphasen teilweise konsolidierte
Zusammenfassungen statt der vollständigen Original-Frage-/Antwortsequenzen.

Deshalb gilt:

- belegte Entscheidungen werden übernommen;
- belegte fachliche Grundlagen werden übernommen;
- identische/duplizierte Zusammenfassungen werden konsolidiert;
- fehlende Einzelentscheidungen werden **nicht erfunden**;
- bei späterer Vorlage eines vollständigen Originalprotokolls können die
  Einzelnummern ergänzt und gegen diesen Stand abgeglichen werden.

## Zusätzlich aus den früheren Projektquellen belegte Entscheidungen

### Frühe Simulationsarchitektur

- **Frage 11 → C:** In V1 läuft die Simulation nur während der aktiven
  Dashboard-Sitzung. Beim Schließen stoppt sie; beim späteren Öffnen wird vom
  gespeicherten Stand weitergearbeitet. Eine spätere dauerhaft laufende,
  unabhängige Simulation ist vorgesehen.
- **Frage 12 → B für V1, C später:** V1 bietet Beobachtung und manuelle
  Test-Ereignisse. Eine spätere Management-Simulation erlaubt echte
  Managemententscheidungen als Simulationssteuerung.
- **Frage 35 → A:** A wurde ausdrücklich als Entscheidung bestätigt.
- `ISimulationService` kapselt die Simulation.
- Simulation darf nicht direkt in React-Komponenten implementiert werden.
- Basistakt: 12 Sekunden.
- Geschwindigkeiten: 1x / 2x / 5x / 10x.
- Start/Pause erhält den Simulationszustand.
- V1 unterstützt manuelle Test-Ereignisse, u. a. „Neuer Lead“, „Demo“,
  „Deal gewonnen“ und „Deal verloren“.
- Ereignisse sind regelbasiert und kontrolliert pseudo-zufällig.
- AI/LLM/n8n sind nicht der Simulationsmechanismus.
- Simulierte Entitäten verwenden eigene Präfixe wie `sim-lead-*` und
  `sim-deal-*`.
- Der vorhandene `engine.ts` bleibt als bestehender Baustein erhalten und
  wird gegen die Zielarchitektur geprüft/refaktoriert, statt blind ersetzt zu
  werden.

### Historische Daten und Simulation

- Ebene A enthält historische Unternehmensdaten aus Geschäftsbericht 2025 und
  Jahrescheckup 2025 und bleibt unverändert.
- Ebene B enthält eigene, dynamische Simulations-/Live-Daten.
- Gleiche Zahlenwerte in Ebene A und B sind fachlich unterschiedliche Variablen.
- Die Simulation schreibt niemals zurück in die historische Datenwelt.
- Historische Daten dürfen nicht durch Simulation oder Szenarien überschrieben
  werden.

### CRM – Phase 2.1

- 20 Unternehmen wurden übernommen.
- 100 Kontakte wurden übernommen.
- 40 Funnel Deals wurden übernommen.
- Kontakte werden über `companyId` Unternehmen zugeordnet.
- Die Domain dient als Zuordnungsschlüssel der Unternehmen.
- Die 40 Funnel Deals werden nicht künstlich Unternehmen zugeordnet, wenn die
  Quelldaten diese Beziehung nicht zuverlässig liefern.
- Es werden keine erfundenen Zuordnungen erzeugt.

### Datenbank – Phase 2.2

- CRM-Daten werden über Supabase/PostgreSQL persistiert.
- Tabellen: `companies`, `contacts`, `imported_funnel_deals`.
- Foreign Keys, Unique Constraints, Indizes und RLS sind vorgesehen.
- Seeding erfolgt idempotent per Upsert.
- Das UI greift nicht direkt auf Supabase/PostgreSQL zu.
- Datenzugriff erfolgt über eine Repository-Schicht, insbesondere
  `CRMRepository`.
- Phase 2.2 wurde als abgeschlossen dokumentiert.

### Phase 3.2 – fachliche Baseline

- Simulationsmodell: **B – mittleres Simulationsmodell**.
- V1-Steuerungshebel:
  1. Marketing-Budget
  2. Kanal-Mix
  3. Trial-to-Paid
  4. Sales-Kapazität
  5. Customer-Success-Kapazität
  6. Churn
  7. Sales Cycle
- Steuerung: Slider + Zahlenfeld.
- Basis-2026 ist geschützt.
- Bis zu 10 eigene Szenarien.
- Szenario = Parametersatz, nicht Live-Simulationszustand.
- Szenario laden verändert nur Parameter, nicht den bestehenden Live-State.
- Simulation Reset und Parameter Reset sind getrennte Aktionen.
- Szenarien können Seed speichern.
- Gleicher Ausgangszustand + gleiche Parameter + gleicher Seed müssen
  reproduzierbar sein.

### Fachmodell – Funnel / Kunden / Kapazität

- Funnel: Lead → MQL → SQL → Opportunity → Won/Lost.
- Trial-Pfad und Non-Trial-Pfad sind getrennt.
- Trial-Pfad: Opportunity → Trial → Trial-to-Paid → Won/Lost.
- Non-Trial-Pfad: Opportunity → Conversion/Win Rate → Won/Lost.
- Historische Win Rate: 43 %; Simulations-Baseline zunächst ebenfalls 43 %.
- Trial-to-Paid: 18 %.
- Trial-Anteil: 50 %.
- Trial-to-Paid und Win Rate werden nicht multipliziert.
- Nicht konvertierte Trials können mit geringer Wahrscheinlichkeit nach
  30–90 Tagen re-engaged werden, zunächst maximal einmal.
- Re-Engagement erhält einen neuen Vorgang mit `parentDealId`; der ursprüngliche
  Vorgang bleibt unverändert.
- Simulierte Leads erhalten einen numerischen Lead Quality Score.
- Lead Quality beeinflusst u. a. Conversion, Sales Cycle und Workload.
- Lead Expiration ist ein eigenes Event.
- Expired Leads können nicht normal weiterkonvertieren.
- Sales-Kapazität beeinflusst Warteschlange, Bearbeitungszeit, Sales Cycle,
  Lead Expiration und Won Deals.
- CS-Kapazität beeinflusst Onboarding, Reaktionszeit, Health und Churn-Risiko.
- Sales-/CS-Änderungen wirken ab ihrem Zeitpunkt, nicht rückwirkend.
- Historische 66 Kunden bleiben historische Basis.
- `CUSTOMER_CHURNED` ist ein eigenes Event.
- Expansion, Contraction und Paketwechsel werden vorbereitet, sind aber V1
  nicht aktiv.

### Finanzen

- Deal-Jahreswert = Nutzerzahl × Paketpreis × 12.
- ARR = MRR × 12.
- Setup-Umsatz entsteht nur bei Won und ist einmaliger Umsatz.
- Setup-Umsatz verändert MRR/ARR und Pipeline Value nicht.
- Historische Finanz-/Unit-Economics-Werte bleiben Referenzdaten.
- Simulierter Cash ist von historischem Cash getrennt.
- Cash ≠ EBITDA.
- V1 verwendet zunächst keine Forderungsbuchhaltung; Zahlung erfolgt zum
  Umsatzzeitpunkt.
- Negative Liquidität erzeugt Warnung und Finanzierungsbedarf, aber keine
  automatische Finanzierungsentscheidung.

### Szenarien / Monte Carlo

- Basis-2026 ist nicht löschbar und kann dupliziert werden.
- Eigene Szenarien können gespeichert, benannt, geladen, kategorisiert,
  gesucht, sortiert und gefiltert werden.
- Szenarien sind versioniert; die Szenario-ID bleibt stabil.
- Jede Version enthält den vollständigen Parametersatz.
- Pro Szenario sind maximal 10 Ergebnisläufe vorgesehen.
- „Erneut ausführen“ erzeugt einen neuen Seed; „Reproduzieren“ verwendet den
  ursprünglichen Seed/Zustand.
- Zentraler RNG; RNG-State, Schema-Version und Baseline-Version werden
  gespeichert.
- Monte-Carlo-Run-Anzahl ist kein normaler Nutzerhebel.
- Median ist Hauptprognose; P10–P90 Standardunsicherheitskorridor.
- Ausreißer werden nicht automatisch entfernt.
- Einzelne Runs sollen untersuchbar und reproduzierbar sein.
- Schnell-/Detailmodus, Debouncing und Web Worker sind vorgesehen.
- Große Rohdaten werden nur bei Bedarf geladen.
- Performanceoptimierung darf statistische Qualität und Reproduzierbarkeit
  nicht stillschweigend reduzieren.

### Ergebnis- und Decision-Support-Prinzip

- Ergebnisse zeigen Endwert, Zeitreihe, Startwert, absolute/relative
  Veränderung, Median und P10/P90.
- Referenzlogik: **Historie → Simulation → Ziel**.
- Zielerreichung wird probabilistisch bewertet.
- Kein künstlicher Gesamt-Score.
- Management-Hinweise erkennen Risiken, Engpässe und Ursache-Wirkungs-Ketten.
- Erklärungen müssen auf tatsächliche Simulationsergebnisse und strukturierte
  Regeln zurückführbar sein.
- Die Anwendung unterstützt Entscheidungen, trifft aber keine automatische
  strategische Entscheidung für den Nutzer.

---

# 1. Projektgrundsätze

## 1.1 Historische Daten vs. Simulation

**Entscheidung:** Die Anwendung trennt historische Unternehmensdaten (Ebene A) strikt von veränderlichen Simulations-/Live-Daten (Ebene B).

- Ebene A enthält die historische Unternehmenssicht, insbesondere Daten aus Geschäftsbericht 2025 und Jahrescheckup 2025.
- Ebene A wird durch die Simulation nicht verändert.
- Ebene B enthält die simulierten, veränderlichen Zustände.
- Historische und simulierte Werte dürfen weder fachlich noch visuell unklar vermischt werden.
- Eine neue Baseline-/Modellversion kann für zukünftige Simulationen verwendet werden, verändert aber alte Szenarien und Ergebnisse nicht stillschweigend.

## 1.2 Projektordner

Alle neue Umsetzung und Dokumentation gehört in:

`/Users/marcpoenisch/Documents/Projekte/LeadPilot Dashboard-CRM/`

Ältere Projektordner dienen als Referenz und werden nicht als laufende Quelle für Änderungen behandelt.

---

# 2. Historische Entscheidungen 1–773

> **Quellenstatus:** Die bereitgestellten Projektquellen enthalten konsolidierte
> Zwischenstände und einzelne explizite Antworten, aber nicht die vollständigen
> Original-Frage-/Antwortblöcke 1–773. Die oben in Abschnitt 0.1 ergänzten Punkte
> sind deshalb die **belegbaren historischen Grundlagen**, nicht eine erfundene
> Rekonstruktion jeder einzelnen Nummer.
>
> Die vollständige Einzelnummerierung 1–773 bleibt offen, bis ein vollständiges
> Originalprotokoll vorliegt.

### Historische Grundlagen

- Phase 3 hält historische/statische Daten immutable und getrennt von mutierbaren Live-/Simulationsdaten.
- Ebene A bildet die historische Dashboard-Sicht ab.
- Ebene B bildet die Simulationsebene ab.
- Das Dashboard enthält historische Unternehmensdaten aus Geschäftsbericht 2025 und Jahrescheckup 2025; diese Daten werden von der Simulation nicht beeinflusst.
- Ebene B enthält u. a. Leads, Pipeline, Opportunities, Deals, Live-MRR/ARR/Kundenzahl sowie Activities/Events.
- `ISimulationService` wurde als Abstraktion festgelegt.
- Der bestehende `engine.ts` bleibt erhalten.
- Die Simulation verwendet einen 12-Sekunden-Basistakt.
- Unterstützte Geschwindigkeiten: 1x / 2x / 5x / 10x.
- Start/Pause erhält den Simulationszustand und darf die Navigation nicht zerstören.
- Events sind regelbasiert und kontrolliert pseudo-zufällig.
- AI/LLM/n8n werden nicht als Simulationsmechanismus verwendet.
- Simulierte Entitäten verwenden eigene Präfixe wie `sim-lead-*` und `sim-deal-*`.
- Für die damalige Phase wurden u. a. 100-Tick-Test, historische Integrität, `tsc` und Build als Verifikation vorgesehen.

**Status:** Historische Grundlage dokumentiert; vollständige Einzelentscheidungen 1–773 müssen aus dem ursprünglichen Entscheidungsprotokoll ergänzt werden, falls dieses noch separat vorhanden ist.

---

# 3. Entscheidungen 774–1223

Die folgenden Entscheidungen wurden im aktuellen Entscheidungsprozess explizit bestätigt.

## 3.1 Dashboard & Nutzerführung — 774–798

- **774:** Historische Unternehmensdaten und Simulationsergebnisse werden klar getrennt.
- **775:** Eigener Bereich „Historische Daten / 2025“.
- **776:** Eigener Bereich „Simulation / Prognose“.
- **777:** Aktives Szenario ist immer sichtbar.
- **778:** Schnell-/Detail-Simulation wird sichtbar unterschieden.
- **779:** Laufende Simulation zeigt Status/Fortschritt.
- **780:** Dashboard bleibt während einer Simulation nutzbar.
- **781:** Historische und simulierte Zeiträume können umgeschaltet werden.
- **782:** Historische und simulierte Entsprechungen können direkt gegenübergestellt werden.
- **783:** Herkunft jedes Wertes bleibt eindeutig gekennzeichnet.
- **784:** Zentraler KPI-Bereich.
- **785:** Kernbereich bleibt bewusst auf wichtigste KPIs begrenzt.
- **786:** Zweite Detailansicht für zusätzliche KPIs.
- **787:** Keine freie KPI-Konfiguration in V1.
- **788:** MRR, ARR, Kunden, EBITDA und Cash prominent.
- **789:** Burn und Runway prominent.
- **790:** CAC/LTV nicht im Hauptbereich, sondern Unit Economics.
- **791:** Churn prominent.
- **792:** Historische 2025-Zahl wird als „Baseline“ bezeichnet.
- **793:** Simulationsausgangslage wird als „Simulation Start“ bezeichnet.
- **794:** Zielwerte werden separat dargestellt.
- **795:** Zielerreichung direkt am KPI sichtbar.
- **796:** Kritische KPIs erzeugen Warnhinweise.
- **797:** Warnungen führen zur Detailanalyse.
- **798:** Nutzerführung: **Was passiert? → Warum passiert es?**

## 3.2 Dashboard-Struktur & Analysebereiche — 799–823

- **799:** Dashboard in klare Bereiche/Karten gliedern.
- **800:** Eigene Simulation Control Area.
- **801:** Simulation Control Area oben im Dashboard.
- **802:** Eigener Scenario Overview.
- **803:** Scenario Overview zeigt Name, Version und Status.
- **804:** Letzter Simulationszeitpunkt wird angezeigt.
- **805:** Monte-Carlo-Run-Anzahl wird angezeigt.
- **806:** Seed bleibt technische Detailinformation.
- **807:** Eigene Core-KPIs-Sektion.
- **808:** KPI-Karten zeigen Startwert, Prognosewert und Veränderung.
- **809:** P10/P90 können in KPI-Karten verfügbar sein.
- **810:** P10/P90 nicht dauerhaft dominant im Hauptdashboard.
- **811:** KPI-Karten sind anklickbar und führen zur Detailanalyse.
- **812:** Eigene Trend-Analysis-Sektion.
- **813:** Mehrere KPIs können im Trend verglichen werden.
- **814:** Historische Baseline optional in Trend-Charts.
- **815:** 2026-Ziel optional in Trend-Charts.
- **816:** Eigene Bottleneck-&-Risks-Sektion.
- **817:** Wichtigste drei Risiken werden hervorgehoben.
- **818:** Vollständige Risikoanalyse bleibt zugänglich.
- **819:** Eigene Unit-Economics-Seite.
- **820:** Eigene Funnel-Analysis-Seite.
- **821:** Eigene Customer-Analysis-Seite.
- **822:** Eigene Financial-Analysis-Seite.
- **823:** Eigene Scenario-Comparison-Seite.

**Hauptnavigation:**

`Dashboard → Funnel Analysis → Customer Analysis → Unit Economics → Financial Analysis → Scenario Comparison`

plus übergreifende **Simulation Control Area**.

## 3.3 Szenario-/Run-Lifecycle — 824–848

- **824:** Dashboard ist zentrale Startseite.
- **825:** Zuletzt verwendetes Szenario wird wiederhergestellt.
- **826:** Keine automatische erneute Detailsimulation beim Öffnen.
- **827:** Aktualität des vorhandenen Ergebnisses wird angezeigt.
- **828:** Parameteränderung markiert bisheriges Ergebnis als veraltet.
- **829:** Schnellsimulation aktualisiert sich bei Parameteränderung.
- **830:** Detailsimulation wird manuell gestartet.
- **831:** Eindeutiger Button „Detailsimulation starten“.
- **832:** Run-Anzahl wird am Start angezeigt.
- **833:** Keine zusätzliche Bestätigungsabfrage vor langer Simulation.
- **834:** Laufender Simulationsjob zeigt Status/Fortschritt.
- **835:** Andere Szenarien können während eines laufenden Jobs geöffnet werden, sofern die Architektur dies sauber unterstützt.
- **836:** Neuer Job bricht alten Job nicht automatisch ab.
- **837:** Jeder Simulationsjob erhält eine eindeutige `runId`.
- **838:** Ergebnis ist Szenario + Szenarioversion eindeutig zugeordnet.
- **839:** Ergebnis speichert Simulationsmodell-Version.
- **840:** Ergebnis wird nicht nachträglich auf eine andere Szenarioversion umgebogen.
- **841:** Alte Modellversionen bleiben auswertbar.
- **842:** Ergebnisse unterschiedlicher Modellversionen werden nicht ungeprüft verglichen.
- **843:** Kompatibilitätsprüfung für Ergebnisversionen.
- **844:** Ergebnisansicht zeigt relevante Annahmen.
- **845:** Neues Szenario kann aus einem Ergebniszustand abgeleitet werden.
- **846:** Ursprüngliches Szenario bleibt dabei unverändert.
- **847:** Parent-Szenario wird gespeichert.
- **848:** Szenario-/Versionshistorie wird visualisiert.

## 3.4 Szenariovergleich — 849–873

- **849:** Direkter Vergleich zweier Szenarien.
- **850:** Vergleich von drei oder mehr Szenarien möglich.
- **851:** V1 maximal vier Szenarien gleichzeitig.
- **852:** Nutzer wählt Vergleichsszenarien selbst.
- **853:** Basisszenario wird als Referenz angeboten.
- **854:** Gleiche Simulationsdauer im Vergleich.
- **855:** Gleiche Run-Anzahl im Vergleich.
- **856:** Szenarien besitzen unabhängig reproduzierbare Seeds.
- **857:** Optional gemeinsamer Random-Stream für faire Vergleichsexperimente.
- **858:** Gemeinsamer Random-Stream ist keine normale V1-UI-Option.
- **859:** Absolute KPI-Werte im Vergleich.
- **860:** Relative Unterschiede im Vergleich.
- **861:** Absolute Differenzen im Vergleich.
- **862:** Median ist primärer Vergleichswert.
- **863:** P10/P90 werden zusätzlich verglichen.
- **864:** Höherer ARR allein macht ein Szenario nicht automatisch „besser“.
- **865:** Vergleichsperspektiven: Growth, Profitability, Liquidity, Acquisition, Retention.
- **866:** Kein künstlicher Gesamt-Score.
- **867:** Nutzer kann einen Ziel-KPI auswählen.
- **868:** Trade-offs werden explizit hervorgehoben.
- **869:** Relevante Unterschiede werden automatisch identifiziert.
- **870:** Unterschiede erhalten, sofern möglich, eine Ursache.
- **871:** Unklare Ursache wird transparent als nicht eindeutig bestimmbar ausgewiesen.
- **872:** Szenariokonfiguration kann aus Vergleich übernommen werden.
- **873:** Anwendung entscheidet nicht automatisch, welches Szenario gewählt werden soll.

## 3.5 Ziele & Zielerreichung — 874–898

- **874:** Jedes Ziel besitzt einen eindeutigen Namen.
- **875:** Jedes Ziel ist einer KPI zugeordnet.
- **876:** Jedes Ziel besitzt einen numerischen Zielwert.
- **877:** Jedes Ziel besitzt einen Zielzeitpunkt.
- **878:** Zielrichtungen: höher ist besser, niedriger ist besser, Bereich.
- **879:** Mindestwert und Idealwert können optional vorhanden sein.
- **880:** Ziel wird nicht nur am Enddatum bewertet.
- **881:** Zielpfad kann gegen KPI-Zeitreihe dargestellt werden.
- **882:** Ziel kann eine Toleranzzone besitzen.
- **883:** Ziel-Toleranz und Monte-Carlo-Unsicherheit bleiben getrennt.
- **884:** Zielerreichung berücksichtigt die gesamte Monte-Carlo-Verteilung.
- **885:** Zielerreichungswahrscheinlichkeit wird angezeigt.
- **886:** Wahrscheinlichkeit wird nicht als Gewissheit dargestellt.
- **887:** Hohe Unsicherheit kann trotz gutem Median zu einem unsicheren Status führen.
- **888:** Zielerreichungswahrscheinlichkeit wird je Szenario berechnet.
- **889:** Mehrere Ziele gleichzeitig.
- **890:** V1 maximal 10 aktive Ziele.
- **891:** Ziele können archiviert werden.
- **892:** Zieländerungen erzeugen neue Zielversionen.
- **893:** Jede Zieländerung wird versioniert.
- **894:** Alte Ergebnisse können gegen neue Zielwerte neu ausgewertet werden.
- **895:** Ursprünglicher Zielwert bleibt gespeichert.
- **896:** Ziele können aus historischer Baseline abgeleitet werden.
- **897:** Daraus berechneter absoluter Zielwert wird gespeichert.
- **898:** Anwendung bestimmt nicht automatisch das wichtigste Ziel.

## 3.6 Zielstatus & Zielkonflikte — 899–923

- **899:** Ziele besitzen Status.
- **900:** Zielstatus wird automatisch berechnet.
- **901:** „Erreicht“ kann vor dem Zieltermin möglich sein.
- **902:** Aktuell erreicht und zum Zieltermin voraussichtlich erreicht werden unterschieden.
- **903:** Gute aktuelle Lage kann bei negativer Prognose als gefährdet gelten.
- **904:** Monte-Carlo-Unsicherheit beeinflusst den Zielstatus.
- **905:** Zielstatus und Zielerreichungswahrscheinlichkeit werden getrennt angezeigt.
- **906:** 51 % Zielwahrscheinlichkeit ist nicht automatisch „erreicht“.
- **907:** V1 verwendet feste Systemschwellen.
- **908:** Schwellen sind in V1 nicht frei konfigurierbar.
- **909:** Ziele besitzen einen Fortschrittswert.
- **910:** Fortschrittsberechnung hängt vom Zieltyp ab.
- **911:** Zielpfad kann automatisch erzeugt werden.
- **912:** Zielpfade sind architektonisch nicht auf Linearität begrenzt.
- **913:** V1 bietet zunächst lineare Zielpfade als UI-Option.
- **914:** Ziele können mit Szenarien verknüpft werden.
- **915:** Ein Ziel kann mit mehreren Szenarien verglichen werden.
- **916:** Szenario mit höchster Zielwahrscheinlichkeit wird angezeigt.
- **917:** Dieses Szenario wird nicht automatisch als „bestes Szenario“ bezeichnet.
- **918:** Hohe Zielwahrscheinlichkeit kann gleichzeitig mit Liquiditätsrisiko bestehen.
- **919:** Zielkonflikte werden erkannt.
- **920:** Zielkonflikte werden als Management-Hinweis dargestellt.
- **921:** Zielkonflikte werden nicht automatisch aufgelöst.
- **922:** Ein Ziel kann als Fokusziel markiert werden.
- **923:** Fokusziel blendet andere Ziele nicht aus.

## 3.7 Events & Auditierbarkeit — 924–948

- **924:** Relevante Simulationsereignisse werden als eigene Events gespeichert.
- **925:** Jedes Event besitzt `eventId`.
- **926:** Jedes Event besitzt einen Event-Typ.
- **927:** Jedes Event besitzt einen Simulationstag.
- **928:** Events am selben Tag besitzen deterministische Reihenfolge.
- **929:** Reihenfolge darf logisch relevante Ergebnisse beeinflussen, wenn fachlich erforderlich.
- **930:** Identischer Seed erzeugt identische Event-Reihenfolge.
- **931:** Events können betroffene Entitäten referenzieren.
- **932:** Events können mehrere Entitäten referenzieren.
- **933:** Auslösende Ursache wird soweit möglich referenziert.
- **934:** Ursachen werden strukturiert und nicht nur als Freitext gespeichert.
- **935:** Menschenlesbare Erklärungen können aus strukturierten Ursachen erzeugt werden.
- **936:** Relevante Event-Parameter werden zum Ereigniszeitpunkt gespeichert.
- **937:** Events sind immutable.
- **938:** Fehlerhafte Events werden nicht stillschweigend gelöscht.
- **939:** Jeder Event-Typ besitzt ein definiertes Schema.
- **940:** Unbekannte Event-Typen sind Schemafehler.
- **941:** Auch technische Zustandsänderungen können Events sein.
- **942:** Parameteränderungen werden als Events dokumentiert.
- **943:** Maßnahmenobjekt und tatsächliche Maßnahmen-Events werden getrennt dokumentiert.
- **944:** Events referenzieren `runId`.
- **945:** Events referenzieren Szenario und Szenarioversion.
- **946:** Events speichern Modell-/Schema-Version.
- **947:** Vollständige Event-Historie gehört nicht ins normale Dashboard.
- **948:** Wesentliche Management-Erklärungen müssen auf Events und Berechnungen zurückführbar sein.

**Audit-Kette:** `Szenario → Version → Run → Event → Entität → Berechnung → KPI → Erklärung`

## 3.8 Datenmodell, Konfiguration, State & Snapshots — 949–973

- **949:** Zentrale Simulationskonfiguration.
- **950:** Konfiguration und Ergebnis getrennt.
- **951:** Konfiguration versioniert.
- **952:** Veröffentlichte Konfigurationsversionen immutable.
- **953:** Jeder Run erhält Konfigurations-Snapshot.
- **954:** Run speichert Versionsreferenz und tatsächlich verwendeten Parameter-Snapshot.
- **955:** Historische Baseline, Simulation und UI-Parameter getrennt.
- **956:** Historische Baseline ist readonly.
- **957:** Simulation kann eigene Baseline-Kopie besitzen.
- **958:** Historische Baseline-Änderung verändert Szenarien nicht automatisch.
- **959:** Neue Baseline-Version kann explizit für zukünftige Simulationen genutzt werden.
- **960:** Szenarien speichern vollständigen Parametersatz.
- **961:** Szenarien sind vollständig reproduzierbar.
- **962:** Stammdaten und Laufdaten getrennt.
- **963:** `customerId` bleibt stabil.
- **964:** Simulierter Kunden-State ist veränderlich.
- **965:** State ist aus Events rekonstruierbar.
- **966:** Optimierter aktueller State wird zusätzlich gespeichert.
- **967:** State ist nicht die autoritative historische Quelle.
- **968:** State muss aus Events wiederaufbaubar sein.
- **969:** Snapshots werden zur Performance unterstützt.
- **970:** Snapshots ersetzen keine Events.
- **971:** Kein Snapshot nach jedem Event.
- **972:** Definierte Snapshot-Zeitpunkte.
- **973:** Snapshot-Frequenz ist technisch konfigurierbar.

## 3.9 Simulationslauf & Persistenz — 974–998

- **974:** Lauf wird während Berechnung temporär gespeichert.
- **975:** Unvollständiger Lauf wird als `INCOMPLETE` markiert.
- **976:** Erfolgreicher Lauf erhält `COMPLETED`.
- **977:** Fehlgeschlagener Lauf erhält `FAILED`.
- **978:** Bewusst abgebrochener Lauf erhält `CANCELLED`.
- **979:** `COMPLETED`-Läufe sind unveränderlich.
- **980:** Kein unkontrolliertes automatisches Retry.
- **981:** Architektur bereitet gezielte Retries für transiente Fehler vor.
- **982:** Fehler-/Diagnoseinformationen werden gespeichert.
- **983:** Technische Fehlerdiagnose ist nicht Teil des normalen Dashboards.
- **984:** Teilweise berechnete fehlerhafte Läufe sind keine gültigen Prognosen.
- **985:** Abgebrochene Läufe behalten bereits berechnete Runs.
- **986:** Erfolgreiche Fortsetzung erzeugt einen vollständigen Ergebniszustand.
- **987:** Fortsetzung desselben Jobs kann dieselbe `runId` behalten.
- **988:** Fortsetzungszeitpunkt wird dokumentiert.
- **989:** Ergebnis enthält Monte-Carlo-Statistiken.
- **990:** Rohwerte aller Monte-Carlo-Runs bleiben analysierbar.
- **991:** Rohwerte sind nicht standardmäßig im Managementdashboard sichtbar.
- **992:** Detailansicht kann Verteilungen darstellen.
- **993:** Ausreißer werden sichtbar gemacht.
- **994:** Minimum und Maximum sind technische Zusatzstatistiken.
- **995:** Mittelwert und Standardabweichung werden gespeichert.
- **996:** Median bleibt Management-Hauptwert.
- **997:** Statistische/technische Qualitätsprüfung vor `COMPLETED`.
- **998:** Nicht bestandene Qualitätsprüfung verhindert normale Ergebnisveröffentlichung.

**Run-Lifecycle:** `CREATED → RUNNING → COMPLETED / CANCELLED / FAILED / INCOMPLETE`

## 3.10 Export & Reporting — 999–1023

- **999:** Simulationsergebnis ist exportierbar.
- **1000:** PDF-Managementexport.
- **1001:** Excel-/Tabellenexport.
- **1002:** CSV-Export.
- **1003:** Export enthält Szenario, Version und Run.
- **1004:** Simulationszeitraum wird exportiert.
- **1005:** Monte-Carlo-Run-Anzahl wird exportiert.
- **1006:** Seed und Modellversion sind im technischen Exportbereich nachvollziehbar.
- **1007:** Seed-Details nicht standardmäßig im Management-PDF.
- **1008:** Historische Baseline und Simulation getrennt im Bericht.
- **1009:** Ziele und Zielerreichungswahrscheinlichkeiten im Bericht.
- **1010:** Risiken und Bottlenecks im Bericht.
- **1011:** Wichtige Ursache-Wirkungs-Ketten im Bericht.
- **1012:** Keine automatischen strategischen Entscheidungen durch den Bericht.
- **1013:** Regelbasierte Management-Hinweise sind zulässig.
- **1014:** Maßnahmen werden im Bericht dargestellt.
- **1015:** Geplante und ausgeführte Maßnahmen werden unterschieden.
- **1016:** Vollständige Event-Historie nicht im Managementexport.
- **1017:** Separater technischer Audit-Export.
- **1018:** Audit-Export enthält Events, Seeds, Parameter und Versionen.
- **1019:** Audit-Export ist weniger prominent als Managementexport.
- **1020:** Export enthält Erstellungszeitpunkt.
- **1021:** Export besitzt eindeutige Export-ID.
- **1022:** Exporte sind immutable Momentaufnahmen.
- **1023:** Export bleibt bis zum ursprünglichen Ergebnis rückverfolgbar.

## 3.11 Benutzer, Rechte & Datenschutz — 1024–1048

- **1024:** Benutzer- und Systemdaten werden getrennt.
- **1025:** Szenarien können einem Benutzer gehören.
- **1026:** V1 bleibt Single User; Mehrbenutzerfähigkeit wird vorbereitet.
- **1027:** Szenario besitzt Owner.
- **1028:** Späteres Sharing wird vorbereitet.
- **1029:** Keine komplexen Rollen in V1.
- **1030:** Internes Berechtigungskonzept wird vorbereitet.
- **1031:** Lesen und Bearbeiten können getrennt werden.
- **1032:** Szenarien können gegen versehentliche Änderungen gesperrt werden.
- **1033:** Historische Ergebnisse bleiben unveränderlich.
- **1034:** Gesperrte Szenarien können dupliziert werden.
- **1035:** Read-only-Modus.
- **1036:** Read-only erlaubt keine Simulationen/Zustandsänderungen.
- **1037:** Leseberechtigte Nutzer können Exporte erzeugen.
- **1038:** Fremde Szenarien sind nicht standardmäßig sichtbar.
- **1039:** Explizites Sharing wird vorbereitet.
- **1040:** Read-only-Sharing wird unterstützt.
- **1041:** Bearbeitungs-Sharing wird vorbereitet.
- **1042:** Szenarioänderungen können Benutzern zugeordnet werden.
- **1043:** Maßnahmen können Benutzern zugeordnet werden.
- **1044:** Simulationslauf speichert Starter/Owner.
- **1045:** Export speichert Ersteller.
- **1046:** Keine personenbezogenen Kundendaten in V1.
- **1047:** `customerId` ist technische, nicht personenbezogene ID.
- **1048:** Simulation funktioniert ohne reale Kundendaten.

## 3.12 Technische Grundarchitektur — 1049–1073

- **1049:** Web-App.
- **1050:** Frontend und Simulationskern logisch getrennt.
- **1051:** Simulationskern unabhängig vom Dashboard testbar.
- **1052:** Reproduzierbare/pure Simulation Engine.
- **1053:** UI greift nicht direkt auf interne Simulationsobjekte zu.
- **1054:** Trennung von Simulation Engine, State/Storage, Analytics und UI.
- **1055:** Analytics verändert Rohdaten nicht.
- **1056:** Simulation ruft keine UI-Komponenten auf.
- **1057:** UI startet Simulation über definierten Service.
- **1058:** Service kapselt Schnell- und Detail-Simulation.
- **1059:** Web Worker wird hinter Simulation Service abstrahiert.
- **1060:** Architektur bleibt für serverseitige Simulation offen.
- **1061:** V1 rechnet primär clientseitig.
- **1062:** V1 kann ohne Backend funktionieren.
- **1063:** Backend kann später ergänzt werden, ohne Engine neu zu schreiben.
- **1064:** Storage über Abstraktionsschicht.
- **1065:** V1 primär lokale Speicherung.
- **1066:** Local Storage nicht für große Simulationsergebnisse.
- **1067:** IndexedDB als primärer V1-Datenspeicher.
- **1068:** Offline-Fähigkeit.
- **1069:** PWA wird vorbereitet.
- **1070:** Keine vollständige Cloud-Synchronisation in V1.
- **1071:** Storage-Schicht bleibt cloudfähig.
- **1072:** Engine läuft ohne Browser-DOM.
- **1073:** Komponenten werden lose gekoppelt und austauschbar gehalten.

**Architekturfluss:** `UI → Simulation Service → Simulation Engine → State / Events`

Parallel: `State / Events → Analytics → Dashboard / Reports`

Storage: `Storage Abstraction → IndexedDB V1 → später optional Backend / Cloud`

## 3.13 Frontend-Stack & Projektstruktur — 1074–1098

- **1074:** Single-Page-Web-App.
- **1075:** Komponentenbasiertes Frontend-Framework.
- **1076:** React.
- **1077:** React bleibt auf UI fokussiert.
- **1078:** TypeScript.
- **1079:** Simulation Engine ebenfalls TypeScript.
- **1080:** Vite.
- **1081:** Keine klassische Multi-Page-Anwendung.
- **1082:** Router für SPA-Navigation.
- **1083:** Eigene Routen für Hauptbereiche.
- **1084:** Engine in eigenem Modul/Verzeichnis.
- **1085:** Domain-Modell getrennt vom UI.
- **1086:** Eigenes Analytics-Modul.
- **1087:** Eigenes Storage-/IndexedDB-Modul.
- **1088:** Eigenes Export-Modul.
- **1089:** Eigenes Validierungsmodul.
- **1090:** Eigenes Fehler-/Diagnosemodul.
- **1091:** Zentraler UI-State für globale Zustände.
- **1092:** Vollständige Simulationshistorie nicht im UI-Store.
- **1093:** Formularzustand lokal.
- **1094:** Szenario-Editor persistiert erst beim Speichern.
- **1095:** Ungespeicherte Änderungen werden sichtbar angezeigt.
- **1096:** Verlassen mit ungespeicherten Änderungen erzeugt Warnung.
- **1097:** Verständliche Inline-Validierungsfehler.
- **1098:** Unit-, Integration- und E2E-Tests sind vorgesehen.

**Zielstruktur:**

```text
UI
├── pages
├── components
├── forms
└── charts

Application
├── simulation-service
├── scenario-service
└── export-service

Domain
├── customer
├── lead
├── deal
├── scenario
└── simulation-run

Simulation
├── engine
├── events
├── state
├── random
└── models

Analytics
├── kpis
├── funnel
├── unit-economics
├── financials
└── risks

Infrastructure
├── indexeddb
├── storage
└── workers

Tests
├── unit
├── integration
└── e2e
```

## 3.14 Teststrategie & Qualitätssicherung — 1099–1123

- **1099:** Zentrale Simulationsfunktionen erhalten Unit-Tests.
- **1100:** Gleicher Input + gleicher Seed → gleiches Ergebnis.
- **1101:** Reproduzierbarkeit wird automatisch getestet.
- **1102:** Golden Runs als Regressionstests.
- **1103:** Golden Runs werden automatisch geprüft.
- **1104:** Modelländerung darf Golden Runs verändern, aber nur dokumentiert.
- **1105:** Jede Modellversion besitzt eigenen Regressionstest-Satz.
- **1106:** Event-Reihenfolge wird getestet.
- **1107:** Kundenverarbeitungsreihenfolge wird auf deterministische Konsistenz geprüft.
- **1108:** Unrealistische Werte werden automatisch validiert.
- **1109:** Harte Invarianten können einen Lauf fehlschlagen lassen.
- **1110:** Ein fehlerhafter Kunde darf nicht stillschweigend ignoriert werden.
- **1111:** Fehlerhafte Runs werden nicht aus der Verteilung entfernt.
- **1112:** Fehler in einem Run markiert den Simulationsjob als fehlerhaft.
- **1113:** Property-Based-Tests für zentrale Regeln.
- **1114:** Health bleibt in 0–100.
- **1115:** ARR = MRR × 12.
- **1116:** Churned Customer besitzt keinen aktiven MRR.
- **1117:** Aktiver Sales-Vorgang wird nicht preempted.
- **1118:** Historische Ebene A bleibt unverändert.
- **1119:** Ergebnis referenziert existierende Szenarioversion.
- **1120:** Events bleiben immutable.
- **1121:** Integrationstests für komplette Prozessketten.
- **1122:** E2E-Tests für zentrale Nutzerabläufe.
- **1123:** Zentrale Simulationstestfehler blockieren Release.

**Qualitätsebenen:** `Unit → Integration → Simulation Regression → Invarianten → E2E`

## 3.15 Fehlerbehandlung & Nutzerkommunikation — 1124–1148

- **1124:** Fachliche und technische Fehler werden getrennt.
- **1125:** Fachliche Validierungsfehler erscheinen am betroffenen Feld.
- **1126:** Zusätzlich zusammenfassende Fehlerübersicht.
- **1127:** Ungültige Konfiguration blockiert Simulation.
- **1128:** Warnungen und blockierende Fehler werden unterschieden.
- **1129:** Ungewöhnliche, aber zulässige Konfiguration erzeugt Warnung.
- **1130:** Warnungen können bewusst bestätigt werden.
- **1131:** Technischer Fehler erhält verständliche Nutzerbeschreibung.
- **1132:** Technische Details sind optional zugänglich.
- **1133:** Technischer Fehler besitzt Fehler-ID.
- **1134:** Fehler-ID wird mit `runId` und Modellversion gespeichert.
- **1135:** Keine automatische Übertragung technischer Fehler an externe Dienste in V1.
- **1136:** Lokale Fehlerlogs.
- **1137:** Fehlerdiagnose kann exportiert werden.
- **1138:** Fehler erzeugt nicht automatisch einen neuen Lauf.
- **1139:** Manueller Retry möglich.
- **1140:** Retry verwendet standardmäßig gleiche Konfiguration/Modellversion.
- **1141:** Retry darf nach Fehlerkorrektur geänderte Konfiguration verwenden.
- **1142:** Geänderte Konfiguration erzeugt neuen Run.
- **1143:** Fortsetzung desselben Jobs kann `runId` behalten.
- **1144:** Letztes gültiges Ergebnis bleibt bei neuem Fehler erhalten.
- **1145:** Fallback-Ergebnis wird eindeutig als nicht aus dem fehlerhaften Lauf stammend gekennzeichnet.
- **1146:** Anzeige-Fallback auf letzten erfolgreichen Stand ist zulässig.
- **1147:** Fehler verändert historische Daten nicht.
- **1148:** Kritische technische Fehler können weitere Simulation blockieren.

## 3.16 Performance & Monte-Carlo-Ausführung — 1149–1173

- **1149:** Run-Anzahl hängt vom Simulationsmodus ab.
- **1150:** Schnell-Simulation verwendet deutlich weniger Runs.
- **1151:** Detail-Simulation verwendet deutlich mehr Runs.
- **1152:** Run-Anzahl zentral konfiguriert.
- **1153:** Freie Run-Anzahl in V1 nicht als Nutzerhebel.
- **1154:** Simulationsqualitäten: Schnell / Standard / Hochpräzise.
- **1155:** V1 maximal drei Qualitätsstufen.
- **1156:** Run-Anzahl je Qualität wird angezeigt.
- **1157:** Keine automatische Qualitätsreduktion wegen Laufzeit.
- **1158:** Warnung bei erwartbar langer Laufzeit.
- **1159:** Simulation läuft in Batches.
- **1160:** UI-Thread wird zwischen Batches entlastet.
- **1161:** Web Worker.
- **1162:** Worker besitzt Input-/Output-Vertrag.
- **1163:** Worker greift nicht direkt auf IndexedDB zu.
- **1164:** Worker greift nicht auf React-State zu.
- **1165:** Fortschritt basiert auf abgeschlossenen Runs.
- **1166:** Keine vorläufigen KPI-Ergebnisse in V1.
- **1167:** Laufende Simulation kann abgebrochen werden.
- **1168:** Cancellation wird zwischen Batches geprüft.
- **1169:** Bereits berechnete Runs bleiben erhalten.
- **1170:** Große Rohdaten werden bei Bedarf geladen.
- **1171:** Dashboard lädt primär aggregierte Projektionen.
- **1172:** Analytics kann in Worker/Background ausgelagert werden.
- **1173:** Performanceoptimierung darf Genauigkeit/Reproduzierbarkeit nicht stillschweigend reduzieren.

## 3.17 UI/UX — 1174–1198

- **1174:** Einheitliches LeadPilot-Designsystem.
- **1175:** Das vorhandene LeadPilot-Designsystem ist zentrale Design-/UI-Referenz; kein paralleles neues Designsystem.
- **1176:** Designsystem und fachliche semantische Datenfarben werden getrennt gedacht.
- **1177:** Semantische Zustandsfarben für positiv/negativ/Warnung.
- **1178:** Farbe allein vermittelt keine Bedeutung.
- **1179:** Responsive Web-App.
- **1180:** Desktop/Laptop als V1-Hauptziel.
- **1181:** Mobile besitzt in V1 nicht zwingend denselben vollständigen Funktionsumfang.
- **1182:** Navigation wird auf kleinen Displays kompakter.
- **1183:** V1 nutzt das bestehende Dark Theme.
- **1184:** Kein automatisch wechselndes Light/System-Theme in V1.
- **1185:** Kein frei wählbarer Light Mode in V1.
- **1186:** Einheitliches Card-/Panel-System.
- **1187:** Eine zentrale Aussage pro Karte, soweit sinnvoll.
- **1188:** Progressive Detailstufen.
- **1189:** Technische Begriffe werden aus der Management-Hauptansicht weitgehend herausgehalten.
- **1190:** Technische Informationen bleiben in Detail-/Auditansichten zugänglich.
- **1191:** Diagramme erhalten verständlichen Titel und kurze Interpretation.
- **1192:** Interpretation kann regelbasiert automatisch erzeugt werden.
- **1193:** Automatische Interpretation bleibt auf Daten zurückführbar.
- **1194:** Charts können absolute und prozentuale Perspektiven anbieten.
- **1195:** Probabilistische Charts zeigen Unsicherheit.
- **1196:** Historische Daten und Simulation sind visuell unterscheidbar.
- **1197:** Hover/Tooltip für Detailwerte.
- **1198:** Animation nur dort, wo sie Verständnis oder Statuskommunikation verbessert.

## 3.18 Bestehendes LeadPilot-Designsystem — 1199–1223

**Grundsatz:** Das vorhandene Designsystem unter dem vom Nutzer angegebenen LeadPilot-Kontext wird verwendet; es wird nicht ersetzt.

- **1199:** Designsystem ist für die gesamte Webapp verbindlich.
- **1200:** Vor Implementierung werden vorhandene Tokens/Komponenten geprüft.
- **1201:** Vorhandene Komponenten werden direkt wiederverwendet, sofern technisch möglich.
- **1202:** Fehlende Komponenten werden vor Neubau identifiziert und dokumentiert.
- **1203:** Neue Komponenten kommen nur bei absehbarer Wiederverwendung ins zentrale System.
- **1204:** Einmalige simulationsspezifische Komponenten dürfen zunächst lokal bleiben.
- **1205:** Keine parallelen semantischen Farben, wenn passende Designsystem-Tokens existieren.
- **1206:** Fehlende semantische Tokens werden systemkonform ergänzt.
- **1207:** Historisch-vs.-simuliert-Unterscheidung nutzt das bestehende System.
- **1208:** Unterscheidung wird zusätzlich über Labels/Typografie vermittelt.
- **1209:** Charts folgen der visuellen Sprache des Designsystems.
- **1210:** Vor eigener Chart-Sprache werden vorhandene Regeln geprüft.
- **1211:** Neue Chart-Palette nur bei tatsächlichem Bedarf.
- **1212:** Bestehendes Spacing-System für Dashboard-Grids/KPI-Karten.
- **1213:** Bestehendes Typografie-System für KPI-/Managementzahlen.
- **1214:** Navigation folgt Designsystem.
- **1215:** Dark Mode bleibt an vorhandene Designsystem-Unterstützung gebunden.
- **1216:** Responsive Umsetzung folgt vorhandenen Designsystem-Breakpoints, soweit vorhanden.
- **1217:** Fehlende Breakpoints werden systemkonform ergänzt.
- **1218:** Accessibility wird von Anfang an berücksichtigt.
- **1219:** Semantisches HTML und Tastaturbedienung.
- **1220:** Kontrastprüfung gehört zur UI-Qualitätssicherung.
- **1221:** Visuelle Regressionstests für wichtige UI-Komponenten.
- **1222:** Designsystem selbst wird versioniert.
- **1223:** Exporte/Screenshots sollen die verwendete Designsystem-Version nachvollziehbar machen können.

---

# 4. Designsystem-Audit

Das vom Nutzer bereitgestellte Designsystem wurde im Rahmen des Projekts geprüft. Der bereitgestellte Archivbestand enthält u. a.:

- `tokens/` für Farben, Typografie, Spacing, Radius, Shadows und Fonts
- React-Komponenten mit `.jsx` und `.d.ts`
- `ui_kits/dashboard/`
- `ui_kits/marketing/`
- `guidelines/`
- Logo- und Brand-Assets
- `docs/LeadPilot_Faktenblatt_v1.1.md`
- bestehende React-/TypeScript-Projektstruktur
- bestehende Simulationsmodule unter `src/simulation/`

### Vorhandene Core-Komponenten

- Button
- Input
- Link
- Divider
- Card
- Modal
- Badge
- Alert
- Tabs
- NavItem
- SectionHeader
- Table
- Icon

### Audit-Urteil

**Das Designsystem ist als Foundation für die Webapp nutzbar.**

Es wird erweitert, nicht ersetzt.

### Bereits gut nutzbar

- Farben
- Typografie
- Spacing
- Radius
- Shadows/Glow
- Core UI
- Navigation
- grundlegende Tabellen
- Dashboard-Shell

### Für die Simulation neu bzw. zu erweitern

- KPI Card
- KPI Comparison
- Trend Chart
- Target Line
- Confidence Band
- Distribution Chart
- Funnel Chart
- Health Indicator
- Risk Indicator
- Bottleneck Card
- Scenario Card
- Scenario Comparison
- Simulation Status
- Simulation Progress
- Goal Status
- Event Timeline

Diese Komponenten müssen auf dem bestehenden Designsystem aufbauen.

### Designsystem-Regel DS-01

> Das vorhandene LeadPilot-Designsystem ist die Single Source of Truth für visuelle Foundation und Core UI. Neue Simulations-/Analytics-Komponenten müssen dessen Tokens, Typografie, Spacing, Farben, Radius, Interaktionsprinzipien und vorhandene Komponenten verwenden. Ein paralleles zweites Designsystem wird nicht erstellt.

### Wichtige Audit-Hinweise aus den vorhandenen Quelldokumenten

- Dark by default.
- Kein vollständiges Light Theme in den vorhandenen Source Docs.
- Space Grotesk / Inter sind als Font-Substitution gekennzeichnet.
- JetBrains Mono wird für Metrics/IDs verwendet.
- Der Icon-Satz ist ein Substitute Set.
- Die UI-Kits sind handgebaut und keine Rekonstruktionen eines bestehenden Produkt-Codes/Figma-Systems.
- Fehler-/Success-Farben wurden im vorhandenen System ergänzt; bei Erweiterungen ist auf die bestehende semantische Rollenlogik zu achten.

---

# 5. Bestehender technischer Projektstand laut bereitgestelltem Archiv

Der Archivbestand enthält bereits eine React/TypeScript/Vite-Anwendung mit u. a.:

- `src/app/`
- `src/domain/`
- `src/features/`
- `src/simulation/`
- `src/services/`
- `src/components/`
- `src/types/`
- `src/context/`
- `supabase/`
- `tokens/`

Im vorhandenen Code sind bereits Simulationselemente vorhanden, darunter:

- `src/simulation/engine.ts`
- `src/simulation/simulationService.ts`
- `src/simulation/eventRules.ts`
- `src/simulation/ISimulationService.ts`
- `src/simulation/aiDecisionMaker.ts`
- `src/simulation/__tests__/simulationIntegrity.test.ts`
- `src/features/simulation/LiveDashboardView.tsx`
- `src/components/layout/SimulationBar.tsx`

**Wichtig:** Die Existenz dieser Dateien wird hier als Projektstand dokumentiert. Sie ersetzt nicht die fachlichen Entscheidungen oben. Insbesondere muss bestehender Prototyp-Code gegen die inzwischen beschlossene Zielarchitektur geprüft und gegebenenfalls refaktoriert werden.

---

# 6. Zentrale Architekturregeln (konsolidiert)

## Daten

- Historische Ebene A ist immutable.
- Simulationsebene B ist getrennt und mutierbar.
- Keine stillschweigende Vermischung von A und B.
- Events sind immutable und auditierbar.
- State ist eine rekonstruierbare Projektion der Events.

## Simulation

- Reproduzierbar.
- Seed-basiert.
- Regelbasiert.
- Schnell-/Standard-/Hochpräzise-Modus.
- Clientseitig in V1.
- Web Worker für rechenintensive Ausführung.
- Keine automatische Qualitätsreduktion.

## Architektur

- React + TypeScript + Vite.
- UI und Domain/Simulation getrennt.
- Simulation Service als Schnittstelle.
- Engine unabhängig vom DOM.
- Storage abstrahiert.
- IndexedDB in V1.
- Backend/Cloud später möglich.

## UI

- Bestehendes LeadPilot-Designsystem als Foundation.
- Dark-first.
- Management → Detail → Technik als progressive Informationsebenen.
- Historisch und simuliert visuell klar unterscheiden.
- Keine parallele Design-Sprache.

## Decision Support

- Anwendung erklärt Ergebnisse.
- Anwendung zeigt Trade-offs.
- Anwendung zeigt Risiken und Ursachen.
- Anwendung unterstützt Entscheidungen.
- Anwendung trifft nicht automatisch die strategische Entscheidung für den Nutzer.

---

# 7. Noch zu rekonstruierende historische Entscheidungen

Der aktuelle Masterstand enthält die explizit verfügbaren Entscheidungen 774–1223 sowie die belegbaren historischen Eckpunkte aus dem Projektkontext. Die Einzelentscheidungen **1–773** sollten noch aus dem ursprünglichen Gesprächs-/Entscheidungsprotokoll übernommen werden, sobald dieses verfügbar ist.

**Regel:** Keine künstliche Rekonstruktion aus dem Gedächtnis. Fehlende historische Entscheidungen werden ergänzt, sobald eine belastbare Quelle vorliegt.

---

# 8. Aktueller Arbeitsstand

Die Architekturentscheidungsphase wurde bis einschließlich Entscheidung **1773**
geführt. Weitere Fragen werden nicht mehr pauschal erzeugt.

Der nächste Schritt ist die **Gap-Analyse des vorhandenen Projektcodes gegen die
beschlossene Zielarchitektur**. Dabei werden bestehende Komponenten erhalten,
soweit sie konform und wiederverwendbar sind; Abweichungen werden gezielt
refaktoriert oder ergänzt.

Die historischen Einzelentscheidungen **1–773** bleiben als nicht vollständig
rekonstruiert gekennzeichnet. Es werden keine fehlenden Entscheidungen erfunden.


# 9. Änderungsprotokoll

| Datum | Änderung |
|---|---|
| 2026-08-29 | Zentrale `ARCHITECTURE_DECISIONS.md` angelegt. |
| 2026-08-29 | Entscheidungen 774–1223 konsolidiert dokumentiert. |
| 2026-08-29 | Historische Eckpunkte 1–773 aus verfügbarem Projektkontext aufgenommen; fehlende Einzelentscheidungen ausdrücklich nicht erfunden. |
| 2026-08-29 | Bestehendes LeadPilot-Designsystem als verbindliche Design-Foundation dokumentiert. |

---

**Status:** Living Architecture Document  


# LeadPilot Dashboard-CRM
# Architektur- und Entscheidungsdokumentation

**Projekt:** LeadPilot Dashboard-CRM  
**Projektordner:** `/Users/marcpoenisch/Documents/Projekte/LeadPilot Dashboard-CRM/`  
**Dokument:** `ARCHITECTURE_DECISIONS.md`  
**Stand:** 2026-08-29  
**Zweck:** Zentrale, fortlaufende Dokumentation aller verbindlichen Produkt-, Fach- und Architekturentscheidungen.

---

## 0. Dokumentationsregeln

1. Jede relevante Entscheidung erhält eine fortlaufende Entscheidungsnummer.
2. Eine übernommene Empfehlung gilt als **beschlossen**, sofern sie im Gespräch mit „alle“ bestätigt wurde.
3. Eine spätere Änderung überschreibt die historische Entscheidung nicht. Sie wird als **Revision** dokumentiert.
4. Entscheidungen dürfen nicht aus Vermutungen rekonstruiert werden. Nicht belegbare historische Punkte werden als **zu rekonstruieren** markiert.
5. Fachliche Entscheidungen und technische Implementierungsdetails werden getrennt betrachtet, bleiben aber miteinander verknüpft.
6. Dieses Dokument ist die zentrale Entscheidungsquelle für die weitere Entwicklung.

---

# 0.1 Quellenkonsolidierung – frühere Projekt-Chats

Am 2026-08-29 wurden die vom Nutzer als Projektquellen bereitgestellten früheren
Gesprächsprotokolle geprüft und mit diesem Entscheidungsdokument abgeglichen.

Berücksichtigte Quellen:

1. `Teilgespräch · Webapp gemeinsam planen.txt`
2. `Teilgespräch · Teilgespräch · Webapp gemeinsam planen.txt`
3. `Webapp gemeinsam planen.txt`
4. der bisherige Stand von `ARCHITECTURE_DECISIONS.md`
5. vorhandene Projekt-/README-Informationen aus den bereitgestellten Quellen

## Dokumentationsprinzip

Die Quellen enthalten für frühe Projektphasen teilweise konsolidierte
Zusammenfassungen statt der vollständigen Original-Frage-/Antwortsequenzen.

Deshalb gilt:

- belegte Entscheidungen werden übernommen;
- belegte fachliche Grundlagen werden übernommen;
- identische/duplizierte Zusammenfassungen werden konsolidiert;
- fehlende Einzelentscheidungen werden **nicht erfunden**;
- bei späterer Vorlage eines vollständigen Originalprotokolls können die
  Einzelnummern ergänzt und gegen diesen Stand abgeglichen werden.

## Zusätzlich aus den früheren Projektquellen belegte Entscheidungen

### Frühe Simulationsarchitektur

- **Frage 11 → C:** In V1 läuft die Simulation nur während der aktiven
  Dashboard-Sitzung. Beim Schließen stoppt sie; beim späteren Öffnen wird vom
  gespeicherten Stand weitergearbeitet. Eine spätere dauerhaft laufende,
  unabhängige Simulation ist vorgesehen.
- **Frage 12 → B für V1, C später:** V1 bietet Beobachtung und manuelle
  Test-Ereignisse. Eine spätere Management-Simulation erlaubt echte
  Managemententscheidungen als Simulationssteuerung.
- **Frage 35 → A:** A wurde ausdrücklich als Entscheidung bestätigt.
- `ISimulationService` kapselt die Simulation.
- Simulation darf nicht direkt in React-Komponenten implementiert werden.
- Basistakt: 12 Sekunden.
- Geschwindigkeiten: 1x / 2x / 5x / 10x.
- Start/Pause erhält den Simulationszustand.
- V1 unterstützt manuelle Test-Ereignisse, u. a. „Neuer Lead“, „Demo“,
  „Deal gewonnen“ und „Deal verloren“.
- Ereignisse sind regelbasiert und kontrolliert pseudo-zufällig.
- AI/LLM/n8n sind nicht der Simulationsmechanismus.
- Simulierte Entitäten verwenden eigene Präfixe wie `sim-lead-*` und
  `sim-deal-*`.
- Der vorhandene `engine.ts` bleibt als bestehender Baustein erhalten und
  wird gegen die Zielarchitektur geprüft/refaktoriert, statt blind ersetzt zu
  werden.

### Historische Daten und Simulation

- Ebene A enthält historische Unternehmensdaten aus Geschäftsbericht 2025 und
  Jahrescheckup 2025 und bleibt unverändert.
- Ebene B enthält eigene, dynamische Simulations-/Live-Daten.
- Gleiche Zahlenwerte in Ebene A und B sind fachlich unterschiedliche Variablen.
- Die Simulation schreibt niemals zurück in die historische Datenwelt.
- Historische Daten dürfen nicht durch Simulation oder Szenarien überschrieben
  werden.

### CRM – Phase 2.1

- 20 Unternehmen wurden übernommen.
- 100 Kontakte wurden übernommen.
- 40 Funnel Deals wurden übernommen.
- Kontakte werden über `companyId` Unternehmen zugeordnet.
- Die Domain dient als Zuordnungsschlüssel der Unternehmen.
- Die 40 Funnel Deals werden nicht künstlich Unternehmen zugeordnet, wenn die
  Quelldaten diese Beziehung nicht zuverlässig liefern.
- Es werden keine erfundenen Zuordnungen erzeugt.

### Datenbank – Phase 2.2

- CRM-Daten werden über Supabase/PostgreSQL persistiert.
- Tabellen: `companies`, `contacts`, `imported_funnel_deals`.
- Foreign Keys, Unique Constraints, Indizes und RLS sind vorgesehen.
- Seeding erfolgt idempotent per Upsert.
- Das UI greift nicht direkt auf Supabase/PostgreSQL zu.
- Datenzugriff erfolgt über eine Repository-Schicht, insbesondere
  `CRMRepository`.
- Phase 2.2 wurde als abgeschlossen dokumentiert.

### Phase 3.2 – fachliche Baseline

- Simulationsmodell: **B – mittleres Simulationsmodell**.
- V1-Steuerungshebel:
  1. Marketing-Budget
  2. Kanal-Mix
  3. Trial-to-Paid
  4. Sales-Kapazität
  5. Customer-Success-Kapazität
  6. Churn
  7. Sales Cycle
- Steuerung: Slider + Zahlenfeld.
- Basis-2026 ist geschützt.
- Bis zu 10 eigene Szenarien.
- Szenario = Parametersatz, nicht Live-Simulationszustand.
- Szenario laden verändert nur Parameter, nicht den bestehenden Live-State.
- Simulation Reset und Parameter Reset sind getrennte Aktionen.
- Szenarien können Seed speichern.
- Gleicher Ausgangszustand + gleiche Parameter + gleicher Seed müssen
  reproduzierbar sein.

### Fachmodell – Funnel / Kunden / Kapazität

- Funnel: Lead → MQL → SQL → Opportunity → Won/Lost.
- Trial-Pfad und Non-Trial-Pfad sind getrennt.
- Trial-Pfad: Opportunity → Trial → Trial-to-Paid → Won/Lost.
- Non-Trial-Pfad: Opportunity → Conversion/Win Rate → Won/Lost.
- Historische Win Rate: 43 %; Simulations-Baseline zunächst ebenfalls 43 %.
- Trial-to-Paid: 18 %.
- Trial-Anteil: 50 %.
- Trial-to-Paid und Win Rate werden nicht multipliziert.
- Nicht konvertierte Trials können mit geringer Wahrscheinlichkeit nach
  30–90 Tagen re-engaged werden, zunächst maximal einmal.
- Re-Engagement erhält einen neuen Vorgang mit `parentDealId`; der ursprüngliche
  Vorgang bleibt unverändert.
- Simulierte Leads erhalten einen numerischen Lead Quality Score.
- Lead Quality beeinflusst u. a. Conversion, Sales Cycle und Workload.
- Lead Expiration ist ein eigenes Event.
- Expired Leads können nicht normal weiterkonvertieren.
- Sales-Kapazität beeinflusst Warteschlange, Bearbeitungszeit, Sales Cycle,
  Lead Expiration und Won Deals.
- CS-Kapazität beeinflusst Onboarding, Reaktionszeit, Health und Churn-Risiko.
- Sales-/CS-Änderungen wirken ab ihrem Zeitpunkt, nicht rückwirkend.
- Historische 66 Kunden bleiben historische Basis.
- `CUSTOMER_CHURNED` ist ein eigenes Event.
- Expansion, Contraction und Paketwechsel werden vorbereitet, sind aber V1
  nicht aktiv.

### Finanzen

- Deal-Jahreswert = Nutzerzahl × Paketpreis × 12.
- ARR = MRR × 12.
- Setup-Umsatz entsteht nur bei Won und ist einmaliger Umsatz.
- Setup-Umsatz verändert MRR/ARR und Pipeline Value nicht.
- Historische Finanz-/Unit-Economics-Werte bleiben Referenzdaten.
- Simulierter Cash ist von historischem Cash getrennt.
- Cash ≠ EBITDA.
- V1 verwendet zunächst keine Forderungsbuchhaltung; Zahlung erfolgt zum
  Umsatzzeitpunkt.
- Negative Liquidität erzeugt Warnung und Finanzierungsbedarf, aber keine
  automatische Finanzierungsentscheidung.

### Szenarien / Monte Carlo

- Basis-2026 ist nicht löschbar und kann dupliziert werden.
- Eigene Szenarien können gespeichert, benannt, geladen, kategorisiert,
  gesucht, sortiert und gefiltert werden.
- Szenarien sind versioniert; die Szenario-ID bleibt stabil.
- Jede Version enthält den vollständigen Parametersatz.
- Pro Szenario sind maximal 10 Ergebnisläufe vorgesehen.
- „Erneut ausführen“ erzeugt einen neuen Seed; „Reproduzieren“ verwendet den
  ursprünglichen Seed/Zustand.
- Zentraler RNG; RNG-State, Schema-Version und Baseline-Version werden
  gespeichert.
- Monte-Carlo-Run-Anzahl ist kein normaler Nutzerhebel.
- Median ist Hauptprognose; P10–P90 Standardunsicherheitskorridor.
- Ausreißer werden nicht automatisch entfernt.
- Einzelne Runs sollen untersuchbar und reproduzierbar sein.
- Schnell-/Detailmodus, Debouncing und Web Worker sind vorgesehen.
- Große Rohdaten werden nur bei Bedarf geladen.
- Performanceoptimierung darf statistische Qualität und Reproduzierbarkeit
  nicht stillschweigend reduzieren.

### Ergebnis- und Decision-Support-Prinzip

- Ergebnisse zeigen Endwert, Zeitreihe, Startwert, absolute/relative
  Veränderung, Median und P10/P90.
- Referenzlogik: **Historie → Simulation → Ziel**.
- Zielerreichung wird probabilistisch bewertet.
- Kein künstlicher Gesamt-Score.
- Management-Hinweise erkennen Risiken, Engpässe und Ursache-Wirkungs-Ketten.
- Erklärungen müssen auf tatsächliche Simulationsergebnisse und strukturierte
  Regeln zurückführbar sein.
- Die Anwendung unterstützt Entscheidungen, trifft aber keine automatische
  strategische Entscheidung für den Nutzer.

---

# 1. Projektgrundsätze

## 1.1 Historische Daten vs. Simulation

**Entscheidung:** Die Anwendung trennt historische Unternehmensdaten (Ebene A) strikt von veränderlichen Simulations-/Live-Daten (Ebene B).

- Ebene A enthält die historische Unternehmenssicht, insbesondere Daten aus Geschäftsbericht 2025 und Jahrescheckup 2025.
- Ebene A wird durch die Simulation nicht verändert.
- Ebene B enthält die simulierten, veränderlichen Zustände.
- Historische und simulierte Werte dürfen weder fachlich noch visuell unklar vermischt werden.
- Eine neue Baseline-/Modellversion kann für zukünftige Simulationen verwendet werden, verändert aber alte Szenarien und Ergebnisse nicht stillschweigend.

## 1.2 Projektordner

Alle neue Umsetzung und Dokumentation gehört in:

`/Users/marcpoenisch/Documents/Projekte/LeadPilot Dashboard-CRM/`

Ältere Projektordner dienen als Referenz und werden nicht als laufende Quelle für Änderungen behandelt.

---

# 2. Historische Entscheidungen 1–773

> **Quellenstatus:** Die bereitgestellten Projektquellen enthalten konsolidierte
> Zwischenstände und einzelne explizite Antworten, aber nicht die vollständigen
> Original-Frage-/Antwortblöcke 1–773. Die oben in Abschnitt 0.1 ergänzten Punkte
> sind deshalb die **belegbaren historischen Grundlagen**, nicht eine erfundene
> Rekonstruktion jeder einzelnen Nummer.
>
> Die vollständige Einzelnummerierung 1–773 bleibt offen, bis ein vollständiges
> Originalprotokoll vorliegt.

### Historische Grundlagen

- Phase 3 hält historische/statische Daten immutable und getrennt von mutierbaren Live-/Simulationsdaten.
- Ebene A bildet die historische Dashboard-Sicht ab.
- Ebene B bildet die Simulationsebene ab.
- Das Dashboard enthält historische Unternehmensdaten aus Geschäftsbericht 2025 und Jahrescheckup 2025; diese Daten werden von der Simulation nicht beeinflusst.
- Ebene B enthält u. a. Leads, Pipeline, Opportunities, Deals, Live-MRR/ARR/Kundenzahl sowie Activities/Events.
- `ISimulationService` wurde als Abstraktion festgelegt.
- Der bestehende `engine.ts` bleibt erhalten.
- Die Simulation verwendet einen 12-Sekunden-Basistakt.
- Unterstützte Geschwindigkeiten: 1x / 2x / 5x / 10x.
- Start/Pause erhält den Simulationszustand und darf die Navigation nicht zerstören.
- Events sind regelbasiert und kontrolliert pseudo-zufällig.
- AI/LLM/n8n werden nicht als Simulationsmechanismus verwendet.
- Simulierte Entitäten verwenden eigene Präfixe wie `sim-lead-*` und `sim-deal-*`.
- Für die damalige Phase wurden u. a. 100-Tick-Test, historische Integrität, `tsc` und Build als Verifikation vorgesehen.

**Status:** Historische Grundlage dokumentiert; vollständige Einzelentscheidungen 1–773 müssen aus dem ursprünglichen Entscheidungsprotokoll ergänzt werden, falls dieses noch separat vorhanden ist.

---

# 3. Entscheidungen 774–1223

Die folgenden Entscheidungen wurden im aktuellen Entscheidungsprozess explizit bestätigt.

## 3.1 Dashboard & Nutzerführung — 774–798

- **774:** Historische Unternehmensdaten und Simulationsergebnisse werden klar getrennt.
- **775:** Eigener Bereich „Historische Daten / 2025“.
- **776:** Eigener Bereich „Simulation / Prognose“.
- **777:** Aktives Szenario ist immer sichtbar.
- **778:** Schnell-/Detail-Simulation wird sichtbar unterschieden.
- **779:** Laufende Simulation zeigt Status/Fortschritt.
- **780:** Dashboard bleibt während einer Simulation nutzbar.
- **781:** Historische und simulierte Zeiträume können umgeschaltet werden.
- **782:** Historische und simulierte Entsprechungen können direkt gegenübergestellt werden.
- **783:** Herkunft jedes Wertes bleibt eindeutig gekennzeichnet.
- **784:** Zentraler KPI-Bereich.
- **785:** Kernbereich bleibt bewusst auf wichtigste KPIs begrenzt.
- **786:** Zweite Detailansicht für zusätzliche KPIs.
- **787:** Keine freie KPI-Konfiguration in V1.
- **788:** MRR, ARR, Kunden, EBITDA und Cash prominent.
- **789:** Burn und Runway prominent.
- **790:** CAC/LTV nicht im Hauptbereich, sondern Unit Economics.
- **791:** Churn prominent.
- **792:** Historische 2025-Zahl wird als „Baseline“ bezeichnet.
- **793:** Simulationsausgangslage wird als „Simulation Start“ bezeichnet.
- **794:** Zielwerte werden separat dargestellt.
- **795:** Zielerreichung direkt am KPI sichtbar.
- **796:** Kritische KPIs erzeugen Warnhinweise.
- **797:** Warnungen führen zur Detailanalyse.
- **798:** Nutzerführung: **Was passiert? → Warum passiert es?**

## 3.2 Dashboard-Struktur & Analysebereiche — 799–823

- **799:** Dashboard in klare Bereiche/Karten gliedern.
- **800:** Eigene Simulation Control Area.
- **801:** Simulation Control Area oben im Dashboard.
- **802:** Eigener Scenario Overview.
- **803:** Scenario Overview zeigt Name, Version und Status.
- **804:** Letzter Simulationszeitpunkt wird angezeigt.
- **805:** Monte-Carlo-Run-Anzahl wird angezeigt.
- **806:** Seed bleibt technische Detailinformation.
- **807:** Eigene Core-KPIs-Sektion.
- **808:** KPI-Karten zeigen Startwert, Prognosewert und Veränderung.
- **809:** P10/P90 können in KPI-Karten verfügbar sein.
- **810:** P10/P90 nicht dauerhaft dominant im Hauptdashboard.
- **811:** KPI-Karten sind anklickbar und führen zur Detailanalyse.
- **812:** Eigene Trend-Analysis-Sektion.
- **813:** Mehrere KPIs können im Trend verglichen werden.
- **814:** Historische Baseline optional in Trend-Charts.
- **815:** 2026-Ziel optional in Trend-Charts.
- **816:** Eigene Bottleneck-&-Risks-Sektion.
- **817:** Wichtigste drei Risiken werden hervorgehoben.
- **818:** Vollständige Risikoanalyse bleibt zugänglich.
- **819:** Eigene Unit-Economics-Seite.
- **820:** Eigene Funnel-Analysis-Seite.
- **821:** Eigene Customer-Analysis-Seite.
- **822:** Eigene Financial-Analysis-Seite.
- **823:** Eigene Scenario-Comparison-Seite.

**Hauptnavigation:**

`Dashboard → Funnel Analysis → Customer Analysis → Unit Economics → Financial Analysis → Scenario Comparison`

plus übergreifende **Simulation Control Area**.

## 3.3 Szenario-/Run-Lifecycle — 824–848

- **824:** Dashboard ist zentrale Startseite.
- **825:** Zuletzt verwendetes Szenario wird wiederhergestellt.
- **826:** Keine automatische erneute Detailsimulation beim Öffnen.
- **827:** Aktualität des vorhandenen Ergebnisses wird angezeigt.
- **828:** Parameteränderung markiert bisheriges Ergebnis als veraltet.
- **829:** Schnellsimulation aktualisiert sich bei Parameteränderung.
- **830:** Detailsimulation wird manuell gestartet.
- **831:** Eindeutiger Button „Detailsimulation starten“.
- **832:** Run-Anzahl wird am Start angezeigt.
- **833:** Keine zusätzliche Bestätigungsabfrage vor langer Simulation.
- **834:** Laufender Simulationsjob zeigt Status/Fortschritt.
- **835:** Andere Szenarien können während eines laufenden Jobs geöffnet werden, sofern die Architektur dies sauber unterstützt.
- **836:** Neuer Job bricht alten Job nicht automatisch ab.
- **837:** Jeder Simulationsjob erhält eine eindeutige `runId`.
- **838:** Ergebnis ist Szenario + Szenarioversion eindeutig zugeordnet.
- **839:** Ergebnis speichert Simulationsmodell-Version.
- **840:** Ergebnis wird nicht nachträglich auf eine andere Szenarioversion umgebogen.
- **841:** Alte Modellversionen bleiben auswertbar.
- **842:** Ergebnisse unterschiedlicher Modellversionen werden nicht ungeprüft verglichen.
- **843:** Kompatibilitätsprüfung für Ergebnisversionen.
- **844:** Ergebnisansicht zeigt relevante Annahmen.
- **845:** Neues Szenario kann aus einem Ergebniszustand abgeleitet werden.
- **846:** Ursprüngliches Szenario bleibt dabei unverändert.
- **847:** Parent-Szenario wird gespeichert.
- **848:** Szenario-/Versionshistorie wird visualisiert.

## 3.4 Szenariovergleich — 849–873

- **849:** Direkter Vergleich zweier Szenarien.
- **850:** Vergleich von drei oder mehr Szenarien möglich.
- **851:** V1 maximal vier Szenarien gleichzeitig.
- **852:** Nutzer wählt Vergleichsszenarien selbst.
- **853:** Basisszenario wird als Referenz angeboten.
- **854:** Gleiche Simulationsdauer im Vergleich.
- **855:** Gleiche Run-Anzahl im Vergleich.
- **856:** Szenarien besitzen unabhängig reproduzierbare Seeds.
- **857:** Optional gemeinsamer Random-Stream für faire Vergleichsexperimente.
- **858:** Gemeinsamer Random-Stream ist keine normale V1-UI-Option.
- **859:** Absolute KPI-Werte im Vergleich.
- **860:** Relative Unterschiede im Vergleich.
- **861:** Absolute Differenzen im Vergleich.
- **862:** Median ist primärer Vergleichswert.
- **863:** P10/P90 werden zusätzlich verglichen.
- **864:** Höherer ARR allein macht ein Szenario nicht automatisch „besser“.
- **865:** Vergleichsperspektiven: Growth, Profitability, Liquidity, Acquisition, Retention.
- **866:** Kein künstlicher Gesamt-Score.
- **867:** Nutzer kann einen Ziel-KPI auswählen.
- **868:** Trade-offs werden explizit hervorgehoben.
- **869:** Relevante Unterschiede werden automatisch identifiziert.
- **870:** Unterschiede erhalten, sofern möglich, eine Ursache.
- **871:** Unklare Ursache wird transparent als nicht eindeutig bestimmbar ausgewiesen.
- **872:** Szenariokonfiguration kann aus Vergleich übernommen werden.
- **873:** Anwendung entscheidet nicht automatisch, welches Szenario gewählt werden soll.

## 3.5 Ziele & Zielerreichung — 874–898

- **874:** Jedes Ziel besitzt einen eindeutigen Namen.
- **875:** Jedes Ziel ist einer KPI zugeordnet.
- **876:** Jedes Ziel besitzt einen numerischen Zielwert.
- **877:** Jedes Ziel besitzt einen Zielzeitpunkt.
- **878:** Zielrichtungen: höher ist besser, niedriger ist besser, Bereich.
- **879:** Mindestwert und Idealwert können optional vorhanden sein.
- **880:** Ziel wird nicht nur am Enddatum bewertet.
- **881:** Zielpfad kann gegen KPI-Zeitreihe dargestellt werden.
- **882:** Ziel kann eine Toleranzzone besitzen.
- **883:** Ziel-Toleranz und Monte-Carlo-Unsicherheit bleiben getrennt.
- **884:** Zielerreichung berücksichtigt die gesamte Monte-Carlo-Verteilung.
- **885:** Zielerreichungswahrscheinlichkeit wird angezeigt.
- **886:** Wahrscheinlichkeit wird nicht als Gewissheit dargestellt.
- **887:** Hohe Unsicherheit kann trotz gutem Median zu einem unsicheren Status führen.
- **888:** Zielerreichungswahrscheinlichkeit wird je Szenario berechnet.
- **889:** Mehrere Ziele gleichzeitig.
- **890:** V1 maximal 10 aktive Ziele.
- **891:** Ziele können archiviert werden.
- **892:** Zieländerungen erzeugen neue Zielversionen.
- **893:** Jede Zieländerung wird versioniert.
- **894:** Alte Ergebnisse können gegen neue Zielwerte neu ausgewertet werden.
- **895:** Ursprünglicher Zielwert bleibt gespeichert.
- **896:** Ziele können aus historischer Baseline abgeleitet werden.
- **897:** Daraus berechneter absoluter Zielwert wird gespeichert.
- **898:** Anwendung bestimmt nicht automatisch das wichtigste Ziel.

## 3.6 Zielstatus & Zielkonflikte — 899–923

- **899:** Ziele besitzen Status.
- **900:** Zielstatus wird automatisch berechnet.
- **901:** „Erreicht“ kann vor dem Zieltermin möglich sein.
- **902:** Aktuell erreicht und zum Zieltermin voraussichtlich erreicht werden unterschieden.
- **903:** Gute aktuelle Lage kann bei negativer Prognose als gefährdet gelten.
- **904:** Monte-Carlo-Unsicherheit beeinflusst den Zielstatus.
- **905:** Zielstatus und Zielerreichungswahrscheinlichkeit werden getrennt angezeigt.
- **906:** 51 % Zielwahrscheinlichkeit ist nicht automatisch „erreicht“.
- **907:** V1 verwendet feste Systemschwellen.
- **908:** Schwellen sind in V1 nicht frei konfigurierbar.
- **909:** Ziele besitzen einen Fortschrittswert.
- **910:** Fortschrittsberechnung hängt vom Zieltyp ab.
- **911:** Zielpfad kann automatisch erzeugt werden.
- **912:** Zielpfade sind architektonisch nicht auf Linearität begrenzt.
- **913:** V1 bietet zunächst lineare Zielpfade als UI-Option.
- **914:** Ziele können mit Szenarien verknüpft werden.
- **915:** Ein Ziel kann mit mehreren Szenarien verglichen werden.
- **916:** Szenario mit höchster Zielwahrscheinlichkeit wird angezeigt.
- **917:** Dieses Szenario wird nicht automatisch als „bestes Szenario“ bezeichnet.
- **918:** Hohe Zielwahrscheinlichkeit kann gleichzeitig mit Liquiditätsrisiko bestehen.
- **919:** Zielkonflikte werden erkannt.
- **920:** Zielkonflikte werden als Management-Hinweis dargestellt.
- **921:** Zielkonflikte werden nicht automatisch aufgelöst.
- **922:** Ein Ziel kann als Fokusziel markiert werden.
- **923:** Fokusziel blendet andere Ziele nicht aus.

## 3.7 Events & Auditierbarkeit — 924–948

- **924:** Relevante Simulationsereignisse werden als eigene Events gespeichert.
- **925:** Jedes Event besitzt `eventId`.
- **926:** Jedes Event besitzt einen Event-Typ.
- **927:** Jedes Event besitzt einen Simulationstag.
- **928:** Events am selben Tag besitzen deterministische Reihenfolge.
- **929:** Reihenfolge darf logisch relevante Ergebnisse beeinflussen, wenn fachlich erforderlich.
- **930:** Identischer Seed erzeugt identische Event-Reihenfolge.
- **931:** Events können betroffene Entitäten referenzieren.
- **932:** Events können mehrere Entitäten referenzieren.
- **933:** Auslösende Ursache wird soweit möglich referenziert.
- **934:** Ursachen werden strukturiert und nicht nur als Freitext gespeichert.
- **935:** Menschenlesbare Erklärungen können aus strukturierten Ursachen erzeugt werden.
- **936:** Relevante Event-Parameter werden zum Ereigniszeitpunkt gespeichert.
- **937:** Events sind immutable.
- **938:** Fehlerhafte Events werden nicht stillschweigend gelöscht.
- **939:** Jeder Event-Typ besitzt ein definiertes Schema.
- **940:** Unbekannte Event-Typen sind Schemafehler.
- **941:** Auch technische Zustandsänderungen können Events sein.
- **942:** Parameteränderungen werden als Events dokumentiert.
- **943:** Maßnahmenobjekt und tatsächliche Maßnahmen-Events werden getrennt dokumentiert.
- **944:** Events referenzieren `runId`.
- **945:** Events referenzieren Szenario und Szenarioversion.
- **946:** Events speichern Modell-/Schema-Version.
- **947:** Vollständige Event-Historie gehört nicht ins normale Dashboard.
- **948:** Wesentliche Management-Erklärungen müssen auf Events und Berechnungen zurückführbar sein.

**Audit-Kette:** `Szenario → Version → Run → Event → Entität → Berechnung → KPI → Erklärung`

## 3.8 Datenmodell, Konfiguration, State & Snapshots — 949–973

- **949:** Zentrale Simulationskonfiguration.
- **950:** Konfiguration und Ergebnis getrennt.
- **951:** Konfiguration versioniert.
- **952:** Veröffentlichte Konfigurationsversionen immutable.
- **953:** Jeder Run erhält Konfigurations-Snapshot.
- **954:** Run speichert Versionsreferenz und tatsächlich verwendeten Parameter-Snapshot.
- **955:** Historische Baseline, Simulation und UI-Parameter getrennt.
- **956:** Historische Baseline ist readonly.
- **957:** Simulation kann eigene Baseline-Kopie besitzen.
- **958:** Historische Baseline-Änderung verändert Szenarien nicht automatisch.
- **959:** Neue Baseline-Version kann explizit für zukünftige Simulationen genutzt werden.
- **960:** Szenarien speichern vollständigen Parametersatz.
- **961:** Szenarien sind vollständig reproduzierbar.
- **962:** Stammdaten und Laufdaten getrennt.
- **963:** `customerId` bleibt stabil.
- **964:** Simulierter Kunden-State ist veränderlich.
- **965:** State ist aus Events rekonstruierbar.
- **966:** Optimierter aktueller State wird zusätzlich gespeichert.
- **967:** State ist nicht die autoritative historische Quelle.
- **968:** State muss aus Events wiederaufbaubar sein.
- **969:** Snapshots werden zur Performance unterstützt.
- **970:** Snapshots ersetzen keine Events.
- **971:** Kein Snapshot nach jedem Event.
- **972:** Definierte Snapshot-Zeitpunkte.
- **973:** Snapshot-Frequenz ist technisch konfigurierbar.

## 3.9 Simulationslauf & Persistenz — 974–998

- **974:** Lauf wird während Berechnung temporär gespeichert.
- **975:** Unvollständiger Lauf wird als `INCOMPLETE` markiert.
- **976:** Erfolgreicher Lauf erhält `COMPLETED`.
- **977:** Fehlgeschlagener Lauf erhält `FAILED`.
- **978:** Bewusst abgebrochener Lauf erhält `CANCELLED`.
- **979:** `COMPLETED`-Läufe sind unveränderlich.
- **980:** Kein unkontrolliertes automatisches Retry.
- **981:** Architektur bereitet gezielte Retries für transiente Fehler vor.
- **982:** Fehler-/Diagnoseinformationen werden gespeichert.
- **983:** Technische Fehlerdiagnose ist nicht Teil des normalen Dashboards.
- **984:** Teilweise berechnete fehlerhafte Läufe sind keine gültigen Prognosen.
- **985:** Abgebrochene Läufe behalten bereits berechnete Runs.
- **986:** Erfolgreiche Fortsetzung erzeugt einen vollständigen Ergebniszustand.
- **987:** Fortsetzung desselben Jobs kann dieselbe `runId` behalten.
- **988:** Fortsetzungszeitpunkt wird dokumentiert.
- **989:** Ergebnis enthält Monte-Carlo-Statistiken.
- **990:** Rohwerte aller Monte-Carlo-Runs bleiben analysierbar.
- **991:** Rohwerte sind nicht standardmäßig im Managementdashboard sichtbar.
- **992:** Detailansicht kann Verteilungen darstellen.
- **993:** Ausreißer werden sichtbar gemacht.
- **994:** Minimum und Maximum sind technische Zusatzstatistiken.
- **995:** Mittelwert und Standardabweichung werden gespeichert.
- **996:** Median bleibt Management-Hauptwert.
- **997:** Statistische/technische Qualitätsprüfung vor `COMPLETED`.
- **998:** Nicht bestandene Qualitätsprüfung verhindert normale Ergebnisveröffentlichung.

**Run-Lifecycle:** `CREATED → RUNNING → COMPLETED / CANCELLED / FAILED / INCOMPLETE`

## 3.10 Export & Reporting — 999–1023

- **999:** Simulationsergebnis ist exportierbar.
- **1000:** PDF-Managementexport.
- **1001:** Excel-/Tabellenexport.
- **1002:** CSV-Export.
- **1003:** Export enthält Szenario, Version und Run.
- **1004:** Simulationszeitraum wird exportiert.
- **1005:** Monte-Carlo-Run-Anzahl wird exportiert.
- **1006:** Seed und Modellversion sind im technischen Exportbereich nachvollziehbar.
- **1007:** Seed-Details nicht standardmäßig im Management-PDF.
- **1008:** Historische Baseline und Simulation getrennt im Bericht.
- **1009:** Ziele und Zielerreichungswahrscheinlichkeiten im Bericht.
- **1010:** Risiken und Bottlenecks im Bericht.
- **1011:** Wichtige Ursache-Wirkungs-Ketten im Bericht.
- **1012:** Keine automatischen strategischen Entscheidungen durch den Bericht.
- **1013:** Regelbasierte Management-Hinweise sind zulässig.
- **1014:** Maßnahmen werden im Bericht dargestellt.
- **1015:** Geplante und ausgeführte Maßnahmen werden unterschieden.
- **1016:** Vollständige Event-Historie nicht im Managementexport.
- **1017:** Separater technischer Audit-Export.
- **1018:** Audit-Export enthält Events, Seeds, Parameter und Versionen.
- **1019:** Audit-Export ist weniger prominent als Managementexport.
- **1020:** Export enthält Erstellungszeitpunkt.
- **1021:** Export besitzt eindeutige Export-ID.
- **1022:** Exporte sind immutable Momentaufnahmen.
- **1023:** Export bleibt bis zum ursprünglichen Ergebnis rückverfolgbar.

## 3.11 Benutzer, Rechte & Datenschutz — 1024–1048

- **1024:** Benutzer- und Systemdaten werden getrennt.
- **1025:** Szenarien können einem Benutzer gehören.
- **1026:** V1 bleibt Single User; Mehrbenutzerfähigkeit wird vorbereitet.
- **1027:** Szenario besitzt Owner.
- **1028:** Späteres Sharing wird vorbereitet.
- **1029:** Keine komplexen Rollen in V1.
- **1030:** Internes Berechtigungskonzept wird vorbereitet.
- **1031:** Lesen und Bearbeiten können getrennt werden.
- **1032:** Szenarien können gegen versehentliche Änderungen gesperrt werden.
- **1033:** Historische Ergebnisse bleiben unveränderlich.
- **1034:** Gesperrte Szenarien können dupliziert werden.
- **1035:** Read-only-Modus.
- **1036:** Read-only erlaubt keine Simulationen/Zustandsänderungen.
- **1037:** Leseberechtigte Nutzer können Exporte erzeugen.
- **1038:** Fremde Szenarien sind nicht standardmäßig sichtbar.
- **1039:** Explizites Sharing wird vorbereitet.
- **1040:** Read-only-Sharing wird unterstützt.
- **1041:** Bearbeitungs-Sharing wird vorbereitet.
- **1042:** Szenarioänderungen können Benutzern zugeordnet werden.
- **1043:** Maßnahmen können Benutzern zugeordnet werden.
- **1044:** Simulationslauf speichert Starter/Owner.
- **1045:** Export speichert Ersteller.
- **1046:** Keine personenbezogenen Kundendaten in V1.
- **1047:** `customerId` ist technische, nicht personenbezogene ID.
- **1048:** Simulation funktioniert ohne reale Kundendaten.

## 3.12 Technische Grundarchitektur — 1049–1073

- **1049:** Web-App.
- **1050:** Frontend und Simulationskern logisch getrennt.
- **1051:** Simulationskern unabhängig vom Dashboard testbar.
- **1052:** Reproduzierbare/pure Simulation Engine.
- **1053:** UI greift nicht direkt auf interne Simulationsobjekte zu.
- **1054:** Trennung von Simulation Engine, State/Storage, Analytics und UI.
- **1055:** Analytics verändert Rohdaten nicht.
- **1056:** Simulation ruft keine UI-Komponenten auf.
- **1057:** UI startet Simulation über definierten Service.
- **1058:** Service kapselt Schnell- und Detail-Simulation.
- **1059:** Web Worker wird hinter Simulation Service abstrahiert.
- **1060:** Architektur bleibt für serverseitige Simulation offen.
- **1061:** V1 rechnet primär clientseitig.
- **1062:** V1 kann ohne Backend funktionieren.
- **1063:** Backend kann später ergänzt werden, ohne Engine neu zu schreiben.
- **1064:** Storage über Abstraktionsschicht.
- **1065:** V1 primär lokale Speicherung.
- **1066:** Local Storage nicht für große Simulationsergebnisse.
- **1067:** IndexedDB als primärer V1-Datenspeicher.
- **1068:** Offline-Fähigkeit.
- **1069:** PWA wird vorbereitet.
- **1070:** Keine vollständige Cloud-Synchronisation in V1.
- **1071:** Storage-Schicht bleibt cloudfähig.
- **1072:** Engine läuft ohne Browser-DOM.
- **1073:** Komponenten werden lose gekoppelt und austauschbar gehalten.

**Architekturfluss:** `UI → Simulation Service → Simulation Engine → State / Events`

Parallel: `State / Events → Analytics → Dashboard / Reports`

Storage: `Storage Abstraction → IndexedDB V1 → später optional Backend / Cloud`

## 3.13 Frontend-Stack & Projektstruktur — 1074–1098

- **1074:** Single-Page-Web-App.
- **1075:** Komponentenbasiertes Frontend-Framework.
- **1076:** React.
- **1077:** React bleibt auf UI fokussiert.
- **1078:** TypeScript.
- **1079:** Simulation Engine ebenfalls TypeScript.
- **1080:** Vite.
- **1081:** Keine klassische Multi-Page-Anwendung.
- **1082:** Router für SPA-Navigation.
- **1083:** Eigene Routen für Hauptbereiche.
- **1084:** Engine in eigenem Modul/Verzeichnis.
- **1085:** Domain-Modell getrennt vom UI.
- **1086:** Eigenes Analytics-Modul.
- **1087:** Eigenes Storage-/IndexedDB-Modul.
- **1088:** Eigenes Export-Modul.
- **1089:** Eigenes Validierungsmodul.
- **1090:** Eigenes Fehler-/Diagnosemodul.
- **1091:** Zentraler UI-State für globale Zustände.
- **1092:** Vollständige Simulationshistorie nicht im UI-Store.
- **1093:** Formularzustand lokal.
- **1094:** Szenario-Editor persistiert erst beim Speichern.
- **1095:** Ungespeicherte Änderungen werden sichtbar angezeigt.
- **1096:** Verlassen mit ungespeicherten Änderungen erzeugt Warnung.
- **1097:** Verständliche Inline-Validierungsfehler.
- **1098:** Unit-, Integration- und E2E-Tests sind vorgesehen.

**Zielstruktur:**

```text
UI
├── pages
├── components
├── forms
└── charts

Application
├── simulation-service
├── scenario-service
└── export-service

Domain
├── customer
├── lead
├── deal
├── scenario
└── simulation-run

Simulation
├── engine
├── events
├── state
├── random
└── models

Analytics
├── kpis
├── funnel
├── unit-economics
├── financials
└── risks

Infrastructure
├── indexeddb
├── storage
└── workers

Tests
├── unit
├── integration
└── e2e
```

## 3.14 Teststrategie & Qualitätssicherung — 1099–1123

- **1099:** Zentrale Simulationsfunktionen erhalten Unit-Tests.
- **1100:** Gleicher Input + gleicher Seed → gleiches Ergebnis.
- **1101:** Reproduzierbarkeit wird automatisch getestet.
- **1102:** Golden Runs als Regressionstests.
- **1103:** Golden Runs werden automatisch geprüft.
- **1104:** Modelländerung darf Golden Runs verändern, aber nur dokumentiert.
- **1105:** Jede Modellversion besitzt eigenen Regressionstest-Satz.
- **1106:** Event-Reihenfolge wird getestet.
- **1107:** Kundenverarbeitungsreihenfolge wird auf deterministische Konsistenz geprüft.
- **1108:** Unrealistische Werte werden automatisch validiert.
- **1109:** Harte Invarianten können einen Lauf fehlschlagen lassen.
- **1110:** Ein fehlerhafter Kunde darf nicht stillschweigend ignoriert werden.
- **1111:** Fehlerhafte Runs werden nicht aus der Verteilung entfernt.
- **1112:** Fehler in einem Run markiert den Simulationsjob als fehlerhaft.
- **1113:** Property-Based-Tests für zentrale Regeln.
- **1114:** Health bleibt in 0–100.
- **1115:** ARR = MRR × 12.
- **1116:** Churned Customer besitzt keinen aktiven MRR.
- **1117:** Aktiver Sales-Vorgang wird nicht preempted.
- **1118:** Historische Ebene A bleibt unverändert.
- **1119:** Ergebnis referenziert existierende Szenarioversion.
- **1120:** Events bleiben immutable.
- **1121:** Integrationstests für komplette Prozessketten.
- **1122:** E2E-Tests für zentrale Nutzerabläufe.
- **1123:** Zentrale Simulationstestfehler blockieren Release.

**Qualitätsebenen:** `Unit → Integration → Simulation Regression → Invarianten → E2E`

## 3.15 Fehlerbehandlung & Nutzerkommunikation — 1124–1148

- **1124:** Fachliche und technische Fehler werden getrennt.
- **1125:** Fachliche Validierungsfehler erscheinen am betroffenen Feld.
- **1126:** Zusätzlich zusammenfassende Fehlerübersicht.
- **1127:** Ungültige Konfiguration blockiert Simulation.
- **1128:** Warnungen und blockierende Fehler werden unterschieden.
- **1129:** Ungewöhnliche, aber zulässige Konfiguration erzeugt Warnung.
- **1130:** Warnungen können bewusst bestätigt werden.
- **1131:** Technischer Fehler erhält verständliche Nutzerbeschreibung.
- **1132:** Technische Details sind optional zugänglich.
- **1133:** Technischer Fehler besitzt Fehler-ID.
- **1134:** Fehler-ID wird mit `runId` und Modellversion gespeichert.
- **1135:** Keine automatische Übertragung technischer Fehler an externe Dienste in V1.
- **1136:** Lokale Fehlerlogs.
- **1137:** Fehlerdiagnose kann exportiert werden.
- **1138:** Fehler erzeugt nicht automatisch einen neuen Lauf.
- **1139:** Manueller Retry möglich.
- **1140:** Retry verwendet standardmäßig gleiche Konfiguration/Modellversion.
- **1141:** Retry darf nach Fehlerkorrektur geänderte Konfiguration verwenden.
- **1142:** Geänderte Konfiguration erzeugt neuen Run.
- **1143:** Fortsetzung desselben Jobs kann `runId` behalten.
- **1144:** Letztes gültiges Ergebnis bleibt bei neuem Fehler erhalten.
- **1145:** Fallback-Ergebnis wird eindeutig als nicht aus dem fehlerhaften Lauf stammend gekennzeichnet.
- **1146:** Anzeige-Fallback auf letzten erfolgreichen Stand ist zulässig.
- **1147:** Fehler verändert historische Daten nicht.
- **1148:** Kritische technische Fehler können weitere Simulation blockieren.

## 3.16 Performance & Monte-Carlo-Ausführung — 1149–1173

- **1149:** Run-Anzahl hängt vom Simulationsmodus ab.
- **1150:** Schnell-Simulation verwendet deutlich weniger Runs.
- **1151:** Detail-Simulation verwendet deutlich mehr Runs.
- **1152:** Run-Anzahl zentral konfiguriert.
- **1153:** Freie Run-Anzahl in V1 nicht als Nutzerhebel.
- **1154:** Simulationsqualitäten: Schnell / Standard / Hochpräzise.
- **1155:** V1 maximal drei Qualitätsstufen.
- **1156:** Run-Anzahl je Qualität wird angezeigt.
- **1157:** Keine automatische Qualitätsreduktion wegen Laufzeit.
- **1158:** Warnung bei erwartbar langer Laufzeit.
- **1159:** Simulation läuft in Batches.
- **1160:** UI-Thread wird zwischen Batches entlastet.
- **1161:** Web Worker.
- **1162:** Worker besitzt Input-/Output-Vertrag.
- **1163:** Worker greift nicht direkt auf IndexedDB zu.
- **1164:** Worker greift nicht auf React-State zu.
- **1165:** Fortschritt basiert auf abgeschlossenen Runs.
- **1166:** Keine vorläufigen KPI-Ergebnisse in V1.
- **1167:** Laufende Simulation kann abgebrochen werden.
- **1168:** Cancellation wird zwischen Batches geprüft.
- **1169:** Bereits berechnete Runs bleiben erhalten.
- **1170:** Große Rohdaten werden bei Bedarf geladen.
- **1171:** Dashboard lädt primär aggregierte Projektionen.
- **1172:** Analytics kann in Worker/Background ausgelagert werden.
- **1173:** Performanceoptimierung darf Genauigkeit/Reproduzierbarkeit nicht stillschweigend reduzieren.

## 3.17 UI/UX — 1174–1198

- **1174:** Einheitliches LeadPilot-Designsystem.
- **1175:** Das vorhandene LeadPilot-Designsystem ist zentrale Design-/UI-Referenz; kein paralleles neues Designsystem.
- **1176:** Designsystem und fachliche semantische Datenfarben werden getrennt gedacht.
- **1177:** Semantische Zustandsfarben für positiv/negativ/Warnung.
- **1178:** Farbe allein vermittelt keine Bedeutung.
- **1179:** Responsive Web-App.
- **1180:** Desktop/Laptop als V1-Hauptziel.
- **1181:** Mobile besitzt in V1 nicht zwingend denselben vollständigen Funktionsumfang.
- **1182:** Navigation wird auf kleinen Displays kompakter.
- **1183:** V1 nutzt das bestehende Dark Theme.
- **1184:** Kein automatisch wechselndes Light/System-Theme in V1.
- **1185:** Kein frei wählbarer Light Mode in V1.
- **1186:** Einheitliches Card-/Panel-System.
- **1187:** Eine zentrale Aussage pro Karte, soweit sinnvoll.
- **1188:** Progressive Detailstufen.
- **1189:** Technische Begriffe werden aus der Management-Hauptansicht weitgehend herausgehalten.
- **1190:** Technische Informationen bleiben in Detail-/Auditansichten zugänglich.
- **1191:** Diagramme erhalten verständlichen Titel und kurze Interpretation.
- **1192:** Interpretation kann regelbasiert automatisch erzeugt werden.
- **1193:** Automatische Interpretation bleibt auf Daten zurückführbar.
- **1194:** Charts können absolute und prozentuale Perspektiven anbieten.
- **1195:** Probabilistische Charts zeigen Unsicherheit.
- **1196:** Historische Daten und Simulation sind visuell unterscheidbar.
- **1197:** Hover/Tooltip für Detailwerte.
- **1198:** Animation nur dort, wo sie Verständnis oder Statuskommunikation verbessert.

## 3.18 Bestehendes LeadPilot-Designsystem — 1199–1223

**Grundsatz:** Das vorhandene Designsystem unter dem vom Nutzer angegebenen LeadPilot-Kontext wird verwendet; es wird nicht ersetzt.

- **1199:** Designsystem ist für die gesamte Webapp verbindlich.
- **1200:** Vor Implementierung werden vorhandene Tokens/Komponenten geprüft.
- **1201:** Vorhandene Komponenten werden direkt wiederverwendet, sofern technisch möglich.
- **1202:** Fehlende Komponenten werden vor Neubau identifiziert und dokumentiert.
- **1203:** Neue Komponenten kommen nur bei absehbarer Wiederverwendung ins zentrale System.
- **1204:** Einmalige simulationsspezifische Komponenten dürfen zunächst lokal bleiben.
- **1205:** Keine parallelen semantischen Farben, wenn passende Designsystem-Tokens existieren.
- **1206:** Fehlende semantische Tokens werden systemkonform ergänzt.
- **1207:** Historisch-vs.-simuliert-Unterscheidung nutzt das bestehende System.
- **1208:** Unterscheidung wird zusätzlich über Labels/Typografie vermittelt.
- **1209:** Charts folgen der visuellen Sprache des Designsystems.
- **1210:** Vor eigener Chart-Sprache werden vorhandene Regeln geprüft.
- **1211:** Neue Chart-Palette nur bei tatsächlichem Bedarf.
- **1212:** Bestehendes Spacing-System für Dashboard-Grids/KPI-Karten.
- **1213:** Bestehendes Typografie-System für KPI-/Managementzahlen.
- **1214:** Navigation folgt Designsystem.
- **1215:** Dark Mode bleibt an vorhandene Designsystem-Unterstützung gebunden.
- **1216:** Responsive Umsetzung folgt vorhandenen Designsystem-Breakpoints, soweit vorhanden.
- **1217:** Fehlende Breakpoints werden systemkonform ergänzt.
- **1218:** Accessibility wird von Anfang an berücksichtigt.
- **1219:** Semantisches HTML und Tastaturbedienung.
- **1220:** Kontrastprüfung gehört zur UI-Qualitätssicherung.
- **1221:** Visuelle Regressionstests für wichtige UI-Komponenten.
- **1222:** Designsystem selbst wird versioniert.
- **1223:** Exporte/Screenshots sollen die verwendete Designsystem-Version nachvollziehbar machen können.

---

# 4. Designsystem-Audit

Das vom Nutzer bereitgestellte Designsystem wurde im Rahmen des Projekts geprüft. Der bereitgestellte Archivbestand enthält u. a.:

- `tokens/` für Farben, Typografie, Spacing, Radius, Shadows und Fonts
- React-Komponenten mit `.jsx` und `.d.ts`
- `ui_kits/dashboard/`
- `ui_kits/marketing/`
- `guidelines/`
- Logo- und Brand-Assets
- `docs/LeadPilot_Faktenblatt_v1.1.md`
- bestehende React-/TypeScript-Projektstruktur
- bestehende Simulationsmodule unter `src/simulation/`

### Vorhandene Core-Komponenten

- Button
- Input
- Link
- Divider
- Card
- Modal
- Badge
- Alert
- Tabs
- NavItem
- SectionHeader
- Table
- Icon

### Audit-Urteil

**Das Designsystem ist als Foundation für die Webapp nutzbar.**

Es wird erweitert, nicht ersetzt.

### Bereits gut nutzbar

- Farben
- Typografie
- Spacing
- Radius
- Shadows/Glow
- Core UI
- Navigation
- grundlegende Tabellen
- Dashboard-Shell

### Für die Simulation neu bzw. zu erweitern

- KPI Card
- KPI Comparison
- Trend Chart
- Target Line
- Confidence Band
- Distribution Chart
- Funnel Chart
- Health Indicator
- Risk Indicator
- Bottleneck Card
- Scenario Card
- Scenario Comparison
- Simulation Status
- Simulation Progress
- Goal Status
- Event Timeline

Diese Komponenten müssen auf dem bestehenden Designsystem aufbauen.

### Designsystem-Regel DS-01

> Das vorhandene LeadPilot-Designsystem ist die Single Source of Truth für visuelle Foundation und Core UI. Neue Simulations-/Analytics-Komponenten müssen dessen Tokens, Typografie, Spacing, Farben, Radius, Interaktionsprinzipien und vorhandene Komponenten verwenden. Ein paralleles zweites Designsystem wird nicht erstellt.

### Wichtige Audit-Hinweise aus den vorhandenen Quelldokumenten

- Dark by default.
- Kein vollständiges Light Theme in den vorhandenen Source Docs.
- Space Grotesk / Inter sind als Font-Substitution gekennzeichnet.
- JetBrains Mono wird für Metrics/IDs verwendet.
- Der Icon-Satz ist ein Substitute Set.
- Die UI-Kits sind handgebaut und keine Rekonstruktionen eines bestehenden Produkt-Codes/Figma-Systems.
- Fehler-/Success-Farben wurden im vorhandenen System ergänzt; bei Erweiterungen ist auf die bestehende semantische Rollenlogik zu achten.

---

# 5. Bestehender technischer Projektstand laut bereitgestelltem Archiv

Der Archivbestand enthält bereits eine React/TypeScript/Vite-Anwendung mit u. a.:

- `src/app/`
- `src/domain/`
- `src/features/`
- `src/simulation/`
- `src/services/`
- `src/components/`
- `src/types/`
- `src/context/`
- `supabase/`
- `tokens/`

Im vorhandenen Code sind bereits Simulationselemente vorhanden, darunter:

- `src/simulation/engine.ts`
- `src/simulation/simulationService.ts`
- `src/simulation/eventRules.ts`
- `src/simulation/ISimulationService.ts`
- `src/simulation/aiDecisionMaker.ts`
- `src/simulation/__tests__/simulationIntegrity.test.ts`
- `src/features/simulation/LiveDashboardView.tsx`
- `src/components/layout/SimulationBar.tsx`

**Wichtig:** Die Existenz dieser Dateien wird hier als Projektstand dokumentiert. Sie ersetzt nicht die fachlichen Entscheidungen oben. Insbesondere muss bestehender Prototyp-Code gegen die inzwischen beschlossene Zielarchitektur geprüft und gegebenenfalls refaktoriert werden.

---

# 6. Zentrale Architekturregeln (konsolidiert)

## Daten

- Historische Ebene A ist immutable.
- Simulationsebene B ist getrennt und mutierbar.
- Keine stillschweigende Vermischung von A und B.
- Events sind immutable und auditierbar.
- State ist eine rekonstruierbare Projektion der Events.

## Simulation

- Reproduzierbar.
- Seed-basiert.
- Regelbasiert.
- Schnell-/Standard-/Hochpräzise-Modus.
- Clientseitig in V1.
- Web Worker für rechenintensive Ausführung.
- Keine automatische Qualitätsreduktion.

## Architektur

- React + TypeScript + Vite.
- UI und Domain/Simulation getrennt.
- Simulation Service als Schnittstelle.
- Engine unabhängig vom DOM.
- Storage abstrahiert.
- IndexedDB in V1.
- Backend/Cloud später möglich.

## UI

- Bestehendes LeadPilot-Designsystem als Foundation.
- Dark-first.
- Management → Detail → Technik als progressive Informationsebenen.
- Historisch und simuliert visuell klar unterscheiden.
- Keine parallele Design-Sprache.

## Decision Support

- Anwendung erklärt Ergebnisse.
- Anwendung zeigt Trade-offs.
- Anwendung zeigt Risiken und Ursachen.
- Anwendung unterstützt Entscheidungen.
- Anwendung trifft nicht automatisch die strategische Entscheidung für den Nutzer.

---

# 7. Noch zu rekonstruierende historische Entscheidungen

Der aktuelle Masterstand enthält die explizit verfügbaren Entscheidungen 774–1223 sowie die belegbaren historischen Eckpunkte aus dem Projektkontext. Die Einzelentscheidungen **1–773** sollten noch aus dem ursprünglichen Gesprächs-/Entscheidungsprotokoll übernommen werden, sobald dieses verfügbar ist.

**Regel:** Keine künstliche Rekonstruktion aus dem Gedächtnis. Fehlende historische Entscheidungen werden ergänzt, sobald eine belastbare Quelle vorliegt.

---

# 8. Aktueller Arbeitsstand

Die Architekturentscheidungsphase wurde bis einschließlich Entscheidung **1773**
geführt. Weitere Fragen werden nicht mehr pauschal erzeugt.

Der nächste Schritt ist die **Gap-Analyse des vorhandenen Projektcodes gegen die
beschlossene Zielarchitektur**. Dabei werden bestehende Komponenten erhalten,
soweit sie konform und wiederverwendbar sind; Abweichungen werden gezielt
refaktoriert oder ergänzt.

Die historischen Einzelentscheidungen **1–773** bleiben als nicht vollständig
rekonstruiert gekennzeichnet. Es werden keine fehlenden Entscheidungen erfunden.


# 9. Änderungsprotokoll

| Datum | Änderung |
|---|---|
| 2026-08-29 | Zentrale `ARCHITECTURE_DECISIONS.md` angelegt. |
| 2026-08-29 | Entscheidungen 774–1223 konsolidiert dokumentiert. |
| 2026-08-29 | Historische Eckpunkte 1–773 aus verfügbarem Projektkontext aufgenommen; fehlende Einzelentscheidungen ausdrücklich nicht erfunden. |
| 2026-08-29 | Bestehendes LeadPilot-Designsystem als verbindliche Design-Foundation dokumentiert. |

---

**Status:** Living Architecture Document  



---

# 10. Entscheidungen 1224–1248 – Dashboard-KPI- und Simulations-UI

### 1224 – KPI-Karten
**Entscheidung:** D  
KPI-Karten zeigen aktuellen Wert, Veränderung gegenüber der Ausgangsbasis,
Zielwert und P10–P90-Unsicherheitsbereich. Historische und simulierte Werte
bleiben klar getrennt.

### 1225 – Darstellung der Unsicherheit
**Entscheidung:** D  
KPI-Karten zeigen eine kompakte Range-/Whisker-Anzeige. Detaillierte
Verteilungen/Unsicherheiten werden bei Hover/Klick zugänglich.

### 1226 – KPI-Priorisierung
**Entscheidung:** D  
Feste Kern-KPIs plus dynamischer Bereich für aktuell relevante KPIs und Risiken.

### 1227 – Stabile Kern-KPI-Reihenfolge
**Entscheidung:** JA  
Die oberste KPI-Reihe bleibt über Ansichten und Szenarien möglichst stabil.

### 1228 – Hervorhebung kritischer KPIs
**Entscheidung:** JA  
Besonders relevante oder kritische KPIs dürfen subtil hervorgehoben werden,
ohne die gesamte Karte visuell umzubauen.

### 1229 – KPI-Drill-down
**Entscheidung:** JA  
KPI-Karten sind anklickbar und führen zur entsprechenden Detailanalyse.

### 1230 – Historie und Simulation im Drill-down
**Entscheidung:** JA, klar getrennt  
Detailansichten dürfen historische Ebene A und simulierte Ebene B gemeinsam
analysieren, müssen diese aber eindeutig getrennt darstellen.

### 1231 – Herkunft simulierter KPIs
**Entscheidung:** JA  
In der Detailansicht ist nachvollziehbar, aus welchem Szenario und Run ein
simulierter KPI stammt.

### 1232 – Technische IDs auf KPI-Karten
**Entscheidung:** NEIN  
`runId` und ähnliche technische IDs gehören nicht auf die Management-Karte,
sondern in Detail-/Audit-Ansichten.

### 1233 – Aktives Szenario
**Entscheidung:** JA  
Das aktuell aktive Szenario ist global sichtbar.

### 1234 – Globaler Simulationsstatus
**Entscheidung:** JA  
Laufend, pausiert und abgeschlossen werden eindeutig angezeigt.

### 1235 – Zentrale Simulation Control Area
**Entscheidung:** JA  
Die Simulationssteuerung bleibt unabhängig vom aktuell geöffneten
Analysebereich erreichbar.

### 1236 – Kompakte Steuerungsfläche
**Entscheidung:** JA  
Die Control Area bleibt im Normalzustand kompakt; zusätzliche Informationen
werden bei Bedarf erweitert.

### 1237 – Simulationstempo
**Entscheidung:** JA  
1× / 2× / 5× / 10× sind direkt über die zentrale Simulation Control Area
steuerbar.

### 1238 – Start/Pause/Reset
**Entscheidung:** JA  
Start, Pause und Reset werden klar voneinander getrennt.

### 1239 – Bestätigung beim Simulations-Reset
**Entscheidung:** JA  
Das Zurücksetzen des Simulationszustands verlangt eine deutliche Bestätigung.

### 1240 – Parameter-Reset
**Entscheidung:** JA  
„Parameter zurücksetzen“ bleibt funktional und visuell vom
„Simulation zurücksetzen“ getrennt.

### 1241 – Szenarioänderungen
**Entscheidung:** JA  
Das aktive Szenario zeigt, ob Änderungen gespeichert oder ungespeichert sind.

### 1242 – Historisch + simuliert
**Entscheidung:** JA, bei eindeutiger Trennung  
Historische und simulierte Informationen dürfen gemeinsam sichtbar sein,
aber nicht zu einer unklaren gemeinsamen Zahl verschmolzen werden.

### 1243 – Historie als Referenz, Simulation als Prognose
**Entscheidung:** JA  
Historische Werte dienen als Referenz/Basis; Simulationsergebnisse werden als
Prognose gekennzeichnet.

### 1244 – Ebenenumschaltung
**Entscheidung:** JA  
Wo fachlich sinnvoll, kann zwischen Historisch, Simulation und Ziel gewechselt
werden.

### 1245 – Empty States
**Entscheidung:** JA  
Fehlende Simulationsergebnisse erzeugen einen erklärenden Empty State statt
eines leeren Diagramms.

### 1246 – Anzeige während laufender Simulation
**Entscheidung:** JA  
Während der Simulation wird primär der Fortschritt angezeigt; vorläufige
KPI-Ergebnisse werden nicht als finale Ergebnisse dargestellt.

### 1247 – Ergebnis nach erfolgreichem Lauf
**Entscheidung:** JA  
Nach erfolgreichem Abschluss wird die neue Ergebnisansicht automatisch
aktualisiert.

### 1248 – Fehlerhafter Lauf
**Entscheidung:** JA  
Bei einem fehlgeschlagenen Lauf bleibt das letzte gültige Ergebnis sichtbar;
der Fehler wird separat angezeigt.

## Übergeordnete UI-Regel aus 1224–1248

Die Dashboard-Oberfläche folgt der Informationshierarchie:

**Management → Analyse → Technik**

Management-Karten zeigen entscheidungsrelevante Informationen. Technische
Identifikatoren und Reproduzierbarkeitsdetails bleiben den Analyse- und
Audit-Ebenen vorbehalten.

Historische Realität, Simulation und Ziele werden visuell und semantisch
unterscheidbar dargestellt.

---

# Entscheidungen 1249–1273 – KPI-Architektur und Management-Erklärungen

### 1249 – Feste Anzahl zentraler KPI-Karten
**Entscheidung:** JA  
Das Dashboard besitzt eine klar begrenzte Kernmenge zentraler KPI-Karten.

### 1250 – Anzahl der Kern-KPIs
**Entscheidung:** A – 4  
Die zentrale Dashboard-Reihe enthält vier Kern-KPIs.

### 1251 – Kern-KPIs
**Entscheidung:** A – ARR, MRR, Kunden, Cash  
Diese vier KPIs bilden die oberste Management-Ebene.

### 1252 – EBITDA
**Entscheidung:** JA  
EBITDA bleibt prominent verfügbar, gehört aber in den dynamischen KPI-/Financial-Bereich.

### 1253 – Pipeline Value
**Entscheidung:** JA  
Pipeline Value ist ein wichtiger KPI, insbesondere für Funnel- und Sales-Analysen.

### 1254 – Churn
**Entscheidung:** JA  
Churn wird als eigener wichtiger KPI prominent dargestellt.

### 1255 – Burn und Runway
**Entscheidung:** JA  
Burn und Runway werden gemeinsam als Liquiditätsinformationen dargestellt.

### 1256 – KPI-Einheit
**Entscheidung:** JA  
Jede KPI-Karte zeigt ihre Einheit eindeutig an.

### 1257 – Veränderung gegenüber Startbasis
**Entscheidung:** JA  
Veränderungen sind absolut und relativ verfügbar; die Karte bleibt kompakt, Details stehen im Drill-down.

### 1258 – Zielabstand
**Entscheidung:** JA  
KPI-Karten zeigen den Abstand zum Ziel.

### 1259 – Zielerreichungswahrscheinlichkeit
**Entscheidung:** JA, aber kompakt  
Die Zielerreichungswahrscheinlichkeit kann auf der KPI-Karte erscheinen; Details stehen im Drill-down.

### 1260 – P10/P90
**Entscheidung:** JA  
P10–P90 wird unabhängig von der Höhe der Zielerreichungswahrscheinlichkeit angezeigt.

### 1261 – Semantik einer Veränderung
**Entscheidung:** JA  
Die UI erkennt KPI-spezifisch, ob eine Veränderung positiv oder negativ ist.

### 1262 – Semantische Farben
**Entscheidung:** JA  
Die Bewertung verwendet die bestehenden semantischen Farben des LeadPilot-Designsystems.

### 1263 – Farbe nicht als einziges Signal
**Entscheidung:** JA  
Zusätzlich zur Farbe wird ein weiteres Statussignal verwendet, z. B. Icon, Label oder Text.

### 1264 – Sortierung dynamischer KPIs
**Entscheidung:** JA  
Der dynamische KPI-Bereich wird anhand transparenter Management-Relevanzregeln priorisiert.

### 1265 – Relevanzfaktoren
**Entscheidung:** JA  
Die Relevanz berücksichtigt insbesondere Zielabweichung, Veränderung, Risiko, Unsicherheit und Einfluss auf andere KPIs.

### 1266 – Erklärbarkeit der Priorisierung
**Entscheidung:** JA  
Automatische KPI-Hervorhebungen müssen nachvollziehbar begründen können, warum die KPI priorisiert wurde.

### 1267 – KPI-Treiber
**Entscheidung:** JA  
Der KPI-Drill-down zeigt neben Zeitreihe und Verteilung auch die wichtigsten Treiber.

### 1268 – Hierarchische Treiber
**Entscheidung:** JA  
Treiber werden als hierarchische Ursache-Wirkungs-Ketten dargestellt.

### 1269 – Top-3-Treiber
**Entscheidung:** JA  
Die Managementansicht zeigt zunächst die drei wichtigsten Treiber.

### 1270 – Vollständige Treiberliste
**Entscheidung:** JA  
Weitere relevante Treiber können vom Nutzer aufgeklappt werden.

### 1271 – Treiber → Events
**Entscheidung:** JA  
Treiber können bis zu den zugrunde liegenden Simulation Events zurückverfolgt werden.

### 1272 – Treibervergleich zwischen Szenarien
**Entscheidung:** JA  
Der Szenariovergleich erklärt nicht nur Ergebnisunterschiede, sondern auch deren wesentliche Treiber.

### 1273 – Automatische Management-Erklärung
**Entscheidung:** JA  
Das System erzeugt kurze Management-Erklärungen aus strukturierten KPI-, Treiber- und Eventdaten. Diese Erklärungen sind regelbasiert, datenbasiert und auf die tatsächlichen Simulationsergebnisse zurückführbar.

## Übergeordnete Regel 1249–1273

Die KPI-Architektur folgt der Informationskette:

**KPI → Ziel → Unsicherheit → Treiber → Ursache-Wirkung → Event → Management-Erklärung**

Die Management-Ebene bleibt kompakt. Weitere analytische und technische Details werden über Drill-down und progressive Offenlegung zugänglich.


---

# Entscheidungen 1274–1298 – KPI-Detailanalyse, Zeitreihen und Monte-Carlo-Analyse

### 1274 – Eigene KPI-Detailseite
**Entscheidung:** JA  
Die KPI-Detailansicht ist eine vollständige Analyse-Seite und nicht lediglich
ein aufgeklapptes Dashboard-Element.

### 1275 – KPI-Zusammenfassung im Drill-down
**Entscheidung:** JA  
Die Detailseite zeigt oben weiterhin die wichtigste KPI-Zusammenfassung.

### 1276 – Standard-Zeitraum
**Entscheidung:** JA  
Die Zeitreihe zeigt standardmäßig den gesamten verfügbaren Simulationszeitraum.

### 1277 – Zeitraum einschränken
**Entscheidung:** JA  
Der Nutzer kann den betrachteten Zeitraum bei Bedarf einschränken.

### 1278 – Historie und Simulation im Zeitreihen-Chart
**Entscheidung:** JA, klar getrennt  
Historische Ebene A und simulierte Ebene B dürfen gemeinsam dargestellt werden,
müssen aber visuell eindeutig getrennt bleiben.

### 1279 – Ende historischer Daten
**Entscheidung:** JA  
Die historische Linie reicht nur bis zum tatsächlichen Ende der historischen
Daten und wird nicht künstlich in die Zukunft verlängert.

### 1280 – Übergang Historie → Simulation
**Entscheidung:** JA  
Die Simulation darf am Ende der historischen Daten sichtbar anschließen.

### 1281 – Simulations-Baseline
**Entscheidung:** JA  
Der Startpunkt bzw. die Baseline der Simulation wird im Chart explizit markiert.

### 1282 – Zielwert im Chart
**Entscheidung:** JA  
Der Zielwert wird als eigene Linie oder Zielmarke dargestellt.

### 1283 – Zielpfad
**Entscheidung:** JA  
Zeitabhängige Ziele können als Zielpfad statt nur als horizontale Ziellinie
dargestellt werden.

### 1284 – P10/P90 im Zeitreihen-Chart
**Entscheidung:** JA  
P10–P90 wird bei Zeitreihen als Unsicherheitsband dargestellt.

### 1285 – Visuelle Gewichtung des Unsicherheitsbands
**Entscheidung:** JA  
Das Unsicherheitsband bleibt dezent, damit die Medianlinie und der Zielpfad
klar erkennbar bleiben.

### 1286 – Umschalten statistischer Hauptkennzahlen
**Entscheidung:** NEIN  
Der Median bleibt der verbindliche Management-Hauptwert. Andere statistische
Kennzahlen werden nicht als gleichwertige Hauptdarstellung angeboten.

### 1287 – Mittelwert in der Detailanalyse
**Entscheidung:** JA  
Der Mittelwert bleibt in der analytischen Detailansicht verfügbar.

### 1288 – Monte-Carlo-Verteilung
**Entscheidung:** JA  
Die KPI-Detailansicht zeigt neben der Zeitreihe auch die Verteilung der
Monte-Carlo-Ergebnisse.

### 1289 – Histogramm
**Entscheidung:** JA  
Das Histogramm ist zunächst die Standarddarstellung der Monte-Carlo-Verteilung.

### 1290 – P10/Median/P90 in der Verteilung
**Entscheidung:** JA  
P10, Median und P90 werden direkt in der Verteilung markiert.

### 1291 – Einzelne Runs untersuchen
**Entscheidung:** JA  
Einzelne Monte-Carlo-Runs bleiben untersuchbar.

### 1292 – Run-Detailansicht
**Entscheidung:** JA  
Ein einzelner Run kann ausgewählt und in seiner Entwicklung detailliert
analysiert werden.

### 1293 – Szenario-/Versionsinformationen eines Runs
**Entscheidung:** JA  
Ein ausgewählter Run zeigt seine zugehörige Parameter- und Szenarioversion in
der technischen Detailansicht.

### 1294 – Run-Liste im Management-Dashboard
**Entscheidung:** NEIN  
Die vollständige Run-Liste gehört in die Analyse-/Audit-Ebene und nicht in die
normale Managementansicht.

### 1295 – „Warum?“ / Treiber
**Entscheidung:** JA  
Die KPI-Detailansicht besitzt einen klaren Bereich für Ursachen und Treiber.

### 1296 – Top-3-Treiber
**Entscheidung:** JA  
Die Managementdarstellung beginnt mit den drei wichtigsten Treibern.

### 1297 – Quantifizierung der Treiber
**Entscheidung:** JA  
Treiber werden quantitativ dargestellt, sofern ihre Wirkung messbar ist.

### 1298 – Navigation von Treibern zu Ursachen/Events
**Entscheidung:** JA  
Von einem Treiber kann direkt zu den zugrunde liegenden Faktoren und
Simulation Events navigiert werden.

## Übergeordnete Regel 1274–1298

Die KPI-Detailanalyse folgt der Kette:

**KPI-Zusammenfassung → Zeitreihe → Ziel → Unsicherheit → Monte-Carlo-Verteilung → Treiber → Faktoren/Events**

Dabei gilt weiterhin die klare Trennung:

**Historische Realität (Ebene A) ≠ Simulation (Ebene B)**

Die Managementansicht bleibt reduziert; analytische und technische Details werden
über Drill-down und progressive Offenlegung zugänglich.


---

# Entscheidungen 1299–1323 – KPI-Zeitreihen, Zielsemantik und statistische Aussagekraft

### 1299 – Standarddarstellung der KPI-Zeitreihe
**Entscheidung:** JA  
Die KPI-Zeitreihe zeigt standardmäßig Median sowie P10–P90 und nicht die
einzelnen Monte-Carlo-Runs.

### 1300 – Einzelne Runs einblenden
**Entscheidung:** JA  
Einzelne Runs können optional in der Analyseansicht als zusätzliche Pfade
eingeblendet werden.

### 1301 – Begrenzung sichtbarer Einzel-Runs
**Entscheidung:** JA  
Es gibt eine maximale Anzahl gleichzeitig eingeblendeter Einzel-Runs, zunächst
maximal 5.

### 1302 – Run-Auswahl
**Entscheidung:** JA  
Einzelne Runs werden über einen technischen Run-Selektor bzw. die Run-ID
ausgewählt.

### 1303 – Kennzeichnung einzelner Runs
**Entscheidung:** JA  
Ein ausgewählter Einzel-Run wird eindeutig von Median und P10–P90 getrennt
dargestellt.

### 1304 – Absolute Werte vs. Baseline-Veränderung
**Entscheidung:** JA  
Der Nutzer kann in der Analyseansicht zwischen absoluten Werten und der
Veränderung gegenüber der Baseline wechseln.

### 1305 – Prozentuale Veränderung
**Entscheidung:** JA  
Eine prozentuale Veränderung ist zusätzlich verfügbar.

### 1306 – Darstellungsumschaltung
**Entscheidung:** JA  
Die Umschaltung verändert ausschließlich die Darstellung und nicht die
zugrunde liegenden Simulationsdaten.

### 1307 – Baseline-Kennzeichnung
**Entscheidung:** JA  
Die Baseline bleibt auch in Veränderungsdarstellungen eindeutig erkennbar.

### 1308 – Monats-/Jahresdarstellung
**Entscheidung:** JA  
Bei Finanz-KPIs kann, sofern fachlich sinnvoll, zwischen Monats- und
Jahresdarstellung gewechselt werden.

### 1309 – ARR-Berechnung
**Entscheidung:** JA  
ARR wird weiterhin ausschließlich aus MRR × 12 berechnet.

### 1310 – KPI-Zielrichtung
**Entscheidung:** JA  
Die UI berücksichtigt automatisch die fachliche Zielrichtung eines KPIs;
bei Churn ist beispielsweise ein niedrigerer Wert besser.

### 1311 – Zentrale KPI-Semantik
**Entscheidung:** JA  
Zielrichtung und weitere KPI-Semantik werden zentral im KPI-Modell definiert
und nicht in einzelnen UI-Komponenten dupliziert.

### 1312 – KPI ohne Ziel
**Entscheidung:** JA  
Eine KPI kann ohne definiertes Ziel normal dargestellt werden.

### 1313 – Keine künstliche Zielwahrscheinlichkeit
**Entscheidung:** JA  
Eine KPI ohne Ziel erhält keine künstlich erzeugte
Zielerreichungswahrscheinlichkeit.

### 1314 – Zeitabhängige Zielerreichung
**Entscheidung:** JA  
Zielerreichung kann zeitabhängig bewertet werden.

### 1315 – Aktuell erreicht vs. am Zieltermin erreicht
**Entscheidung:** JA  
Die Anwendung unterscheidet zwischen aktuell erreicht und am Zieltermin
voraussichtlich erreicht.

### 1316 – Dynamischer Zielstatus
**Entscheidung:** JA  
Ein bereits erreichtes Ziel kann später wieder als gefährdet gelten, wenn die
Prognose unter den Zielpfad fällt.

### 1317 – Schwellenwerte für Zielstatus
**Entscheidung:** JA  
Probabilistische Zielstatusklassen verwenden feste, dokumentierte Schwellen.

### 1318 – Zentrale Schwellenwerte
**Entscheidung:** JA  
Die Schwellenwerte werden zentral definiert.

### 1319 – Nutzerkonfiguration der Schwellen
**Entscheidung:** NEIN  
Die Schwellenwerte sind in V1 keine frei konfigurierbaren Nutzerparameter.

### 1320 – Erklärung des Zielstatus
**Entscheidung:** JA  
Die Detailansicht zeigt nachvollziehbar, welche Schwelle zum jeweiligen
Zielstatus geführt hat.

### 1321 – Aggregierte Zielbewertung
**Entscheidung:** JA  
Ein Zielstatus entsteht nicht ausschließlich aufgrund eines einzelnen
Monte-Carlo-Runs, sondern aus der aggregierten statistischen Betrachtung.

### 1322 – Statistische Aussagekraft
**Entscheidung:** JA  
Bei geringer Run-Anzahl wird transparent gekennzeichnet, dass die statistische
Aussagekraft eingeschränkt sein kann.

### 1323 – Ergebnisse trotz eingeschränkter Aussagekraft
**Entscheidung:** JA  
Ergebnisse werden grundsätzlich weiterhin angezeigt, aber mit einem deutlichen
Hinweis auf die eingeschränkte statistische Aussagekraft.

## Übergeordnete Regel 1299–1323

Die KPI- und Zielanalyse trennt konsequent:

**Darstellung → Statistik → Zielsemantik → Zielstatus**

Der Median bleibt der Management-Hauptwert. Einzelne Runs dienen der Analyse.
Zielrichtung und Schwellenwerte werden zentral fachlich definiert und nicht in
UI-Komponenten dupliziert.


# Entscheidungen 1324–1348 – Versionierung, Reproduzierbarkeit und Simulation Clock

### 1324 – Schema-Version
**Entscheidung:** JA  
Jede Simulation speichert neben der Modellversion auch eine Schema-Version.

### 1325 – Schema-Kompatibilitätsprüfung
**Entscheidung:** JA  
Ein Run wird beim Laden gegen seine gespeicherte Schema-Version geprüft.

### 1326 – Alte Runs
**Entscheidung:** JA, Read-only  
Alte Runs dürfen weiterhin angezeigt werden, auch wenn ihre Schema-Version veraltet ist.

### 1327 – Migration vor erneuter Berechnung
**Entscheidung:** JA  
Ein veralteter Run muss vor einer erneuten Berechnung auf das aktuelle Schema migriert werden.

### 1328 – Migration protokollieren
**Entscheidung:** JA  
Jede Migration wird vollständig protokolliert.

### 1329 – Originaldaten erhalten
**Entscheidung:** JA  
Eine Migration überschreibt die ursprünglichen Run-Daten nicht, sondern erzeugt eine neue Version.

### 1330 – Original vs. migriert
**Entscheidung:** JA  
Original-Run und migrierter Run werden eindeutig unterschieden.

### 1331 – Rückverweis auf Original
**Entscheidung:** JA  
Ein migrierter Run verweist weiterhin auf ursprünglichen Seed und ursprüngliche Parameter.

### 1332 – Nicht reproduzierbare Runs
**Entscheidung:** JA  
Nicht reproduzierbare alte Runs werden ausdrücklich als „nicht reproduzierbar“ gekennzeichnet.

### 1333 – Historische Nutzung
**Entscheidung:** JA, aber nicht als aktuelle Prognose  
Nicht reproduzierbare Runs dürfen für historische Analysen verwendet werden.

### 1334 – Run-Typ
**Entscheidung:** JA  
Runs besitzen einen Typ, z. B. `BASELINE`, `SCENARIO`, `REPRODUCTION`, `MIGRATION`.

### 1335 – Reproduktion als eigener Run
**Entscheidung:** JA  
Ein reproduzierter Run wird als eigener Run gespeichert und ersetzt den Original-Run nicht.

### 1336 – Simulation Run vs. Analyse Run
**Entscheidung:** JA, konzeptionell vorbereiten  
Die Architektur bereitet eine spätere Trennung von Simulation Runs und reinen Analyse Runs vor.

### 1337 – Determinismus und Zufall
**Entscheidung:** JA  
Deterministische Berechnungen und Zufallsprozesse werden strikt getrennt.

### 1338 – Pure Simulationsfunktionen
**Entscheidung:** JA  
Zentrale Simulationsfunktionen werden möglichst pure bzw. side-effect-free implementiert.

### 1339 – State nicht direkt aus UI
**Entscheidung:** JA  
UI-Komponenten dürfen den Simulations-State nicht direkt verändern.

### 1340 – State-Änderungen über Commands/Services
**Entscheidung:** JA  
State-Änderungen erfolgen ausschließlich über definierte Commands bzw. Services.

### 1341 – Read-only Snapshot während Run
**Entscheidung:** JA  
Die UI erhält während eines laufenden Runs nur einen read-only Snapshot des Simulationszustands.

### 1342 – Interne Zeiteinheit
**Entscheidung:** JA  
Die Simulation arbeitet intern mit Monat als zentraler Zeiteinheit; die UI kann bei Bedarf Quartal/Jahr aggregieren.

### 1343 – Tagesgenauigkeit
**Entscheidung:** JA  
Zeitabhängige Prozesse wie Sales Cycle und Workload unterstützen trotzdem Tagesgenauigkeit.

### 1344 – Simulation Clock
**Entscheidung:** JA  
Es gibt eine zentrale Simulation Clock für den aktuellen simulierten Tag/Monat.

### 1345 – UI-Zugriff auf Clock
**Entscheidung:** NEIN  
Die Simulation Clock kann nicht direkt von UI-Komponenten verändert werden.

### 1346 – Explizites Startdatum
**Entscheidung:** JA  
Jeder Run beginnt mit einem exakt definierten Startdatum und nicht implizit mit „jetzt“.

### 1347 – Baseline-Zeitraum 2026
**Entscheidung:** JA  
Das Basisjahr 2026 wird als eigener Baseline-Zeitraum mit Start- und Enddatum modelliert.

### 1348 – Mehrjährige Simulation
**Entscheidung:** JA  
Die Zeitarchitektur wird von Beginn an für Simulationen über mehrere Jahre ausgelegt.


# ARCHITECTURE_DECISIONS – Addendum 1349–1398

This addendum records the decisions accepted with the user's response "alle".
It is intended to be merged into the project's canonical `ARCHITECTURE_DECISIONS.md`.

## Decisions 1349–1373

- **1349:** Simulation Clock besitzt Tick-Nummer.
- **1350:** Tick ist deterministisch aus vorherigem State, Parametern und RNG-State ableitbar.
- **1351:** Ein Tick kann mehrere Events erzeugen.
- **1352:** Event-Reihenfolge innerhalb eines Ticks ist deterministisch.
- **1353:** Pro Tick wird der bisherige State als Berechnungsbasis eingefroren.
- **1354:** Innerhalb eines Ticks erzeugte Folge-Events wirken erst im nächsten Berechnungsschritt.
- **1355:** Keine künstliche vollständige Lead→Won-Kette innerhalb eines einzelnen Ticks.
- **1356:** Definierte Event-Prioritätsklassen.
- **1357:** Prioritätsreihenfolge ist Bestandteil der Modellversion.
- **1358:** Fällige bestehende Vorgänge werden vor der Erzeugung neuer Vorgänge bearbeitet.
- **1359:** Neue Leads gelangen frühestens ab dem nächsten Tick in die Qualifizierungs-/Sales-Logik.
- **1360:** Zeitabhängige Vorgänge besitzen explizites `dueAt`/Fälligkeitsdatum.
- **1361:** `dueAt` führt bei fehlender Kapazität nicht automatisch zum Abschluss.
- **1362:** Fehlende Kapazität erzeugt Warteschlange bzw. Verzögerung.
- **1363:** Queue-/Waiting-Time wird messbar gespeichert.
- **1364:** Queue Time fließt in die Bottleneck-Analyse ein.
- **1365:** Sales Queue besitzt eine persistente Projektion.
- **1366:** Priorität wartender Vorgänge wird dynamisch neu berechnet.
- **1367:** Aktive Vorgänge werden nicht durch höher priorisierte Vorgänge verdrängt.
- **1368:** Nach Abschluss einer Bearbeitungsphase darf ein Vorgang neu priorisiert werden.
- **1369:** Bearbeitungsschritte eines Sales-Vorgangs werden nachvollziehbar dokumentiert.
- **1370:** Sales Cycle muss bis zu seinen zeitlichen Ursachen erklärbar sein.
- **1371:** Gesamt-Sales-Cycle und einzelne Zeitanteile werden gespeichert.
- **1372:** Analytics unterscheidet Prozesszeit von Kapazitätswartezeit.
- **1373:** Diese Unterscheidung wird in der Managementansicht als Ursache eines Sales-Cycle-Problems dargestellt.

## Entscheidungen 1374–1398

- **1374:** Customer Success erhält ein eigenes Workload-/Queue-Modell.
- **1375:** CS-Workload kann abhängig von Kundentyp, Paket, Nutzerzahl und Health variieren.
- **1376:** Customer Success besitzt eine priorisierte Warteschlange.
- **1377:** CS-Priorisierung berücksichtigt Health, Churn-Risiko, Kundenwert und Vorgangsalter.
- **1378:** Hohes Churn-Risiko kann die CS-Priorität erhöhen.
- **1379:** Customer Value darf die CS-Priorität erhöhen, aber nicht allein bestimmen.
- **1380:** CS-Priorität wird dynamisch neu berechnet.
- **1381:** Aktive CS-Vorgänge werden nicht preempted.
- **1382:** CS-Wartezeit und Bearbeitungszeit werden getrennt gespeichert.
- **1383:** Daraus wird eine CS Queue Time gebildet.
- **1384:** CS Queue Time darf in Customer-Health-/Churn-Logik einfließen.
- **1385:** Der Einfluss einzelner Verspätungen auf Churn ist begrenzt.
- **1386:** Customer Health wird auf einer Skala von 0–100 geführt.
- **1387:** Health wird durch mehrere Faktoren bestimmt.
- **1388:** Zu den Health-Faktoren gehören insbesondere Onboarding, Support-Erfahrung, Nutzung/Engagement und offene Probleme.
- **1389:** Sinkende Health erhöht das Churn-Risiko.
- **1390:** Churn-Risiko bleibt probabilistisch und führt nicht ab einem einzelnen Health-Schwellenwert automatisch zu Churn.
- **1391:** `CUSTOMER_CHURNED` markiert den Kunden dauerhaft als beendet.
- **1392:** Churned Kunden werden in V1 nicht automatisch reaktiviert.
- **1393:** Re-Engagement ist ein separater Prozess und keine Rückgängigmachung des Churn-Events.
- **1394:** Erfolgreiches Re-Engagement erzeugt einen neuen Deal-/Akquisitionsvorgang.
- **1395:** Der neue Vorgang referenziert den ursprünglichen Vorgang über `parentDealId` oder eine vergleichbare Referenz.
- **1396:** Ursprüngliche Kunden-/Deal-Historie bleibt unverändert.
- **1397:** Analytics unterscheidet Churn-Ursachen nach Health-Problemen, CS-Kapazität und allgemeinem Churn-Niveau.
- **1398:** Daraus kann automatisch ein Customer-Success-Bottleneck bzw. Risikotreiber abgeleitet werden.

## Übergeordnete Regel

Sales und Customer Success verwenden ein konsistentes Kapazitätsmodell:

**Vorgang → Workload → Priorität → Queue → Kapazität → Wartezeit → Ergebnis**

Customer Success ergänzt:

**CS-Kapazität → Wartezeit/Bearbeitung → Customer Health → Churn-Risiko → Churn**

**Nächste Entscheidungsnummer: 1399**

---

# 11. Aktueller Entscheidungsstand

**Dokumentationsstand:** Entscheidungen bis **1398** dokumentiert.

**Nächste Entscheidungsnummer:** **1399**

**Masterdatei:** `ARCHITECTURE_DECISIONS.md`


---

# Entscheidungen 1449–1473 – State Machines, atomare Transitions und Analytics-Konsistenz

### 1449 – State Transitions
**Entscheidung:** JA  
Jede fachliche State-Änderung erfolgt ausschließlich über eine definierte State Transition.

### 1450 – Validierung von State Transitions
**Entscheidung:** JA  
Jede Transition prüft anhand des aktuellen Zustands, ob sie fachlich zulässig ist.

### 1451 – Explizite State Machines
**Entscheidung:** JA  
Wichtige Entitäten wie Leads, Deals und Kunden verwenden explizite State Machines.

### 1452 – Erlaubte Übergänge
**Entscheidung:** JA  
State Machines lassen ausschließlich fachlich erlaubte Übergänge zu.

### 1453 – Kein direkter Funnel-Sprung
**Entscheidung:** JA  
Ein Lead darf beispielsweise nicht direkt von `NEW` zu `WON` springen.

### 1454 – Voraussetzungen für WON
**Entscheidung:** JA  
Ein Deal kann nur bei erfüllten fachlichen Voraussetzungen `WON` werden.

### 1455 – Entstehung eines Kunden
**Entscheidung:** JA  
Ein Kunde entsteht nur über einen gültigen fachlichen Übergang, insbesondere `DEAL_WON`.

### 1456 – CUSTOMER_CHURNED
**Entscheidung:** JA  
`CUSTOMER_CHURNED` ist nur für einen aktuell aktiven Kunden zulässig.

### 1457 – Ungültige Transition
**Entscheidung:** JA  
Eine ungültige Transition erzeugt einen strukturierten Fehler und wird nicht stillschweigend ignoriert.

### 1458 – Fachlicher vs. technischer Fehler
**Entscheidung:** JA  
Fachlich ungültige Zustände und technische Verarbeitungsfehler werden getrennt behandelt.

### 1459 – Fachlich ungültiges Event
**Entscheidung:** JA  
Ein fachlich ungültiges Event wird nicht als technischer Engine-Crash behandelt, sondern fachlich abgewiesen und diagnostiziert.

### 1460 – Audit abgewiesener Transitions
**Entscheidung:** JA  
Auch abgewiesene State Transitions bleiben im Audit nachvollziehbar.

### 1461 – State bei fehlgeschlagener Transition
**Entscheidung:** JA  
Der vorherige gültige State bleibt bei einer fehlgeschlagenen Transition unverändert.

### 1462 – Keine Teiländerungen
**Entscheidung:** JA  
Eine fehlgeschlagene Transition darf keine teilweise veränderte State-Struktur hinterlassen.

### 1463 – Atomare State Transition
**Entscheidung:** JA  
Eine State Transition ist atomar: vollständig erfolgreich oder vollständig verworfen.

### 1464 – Validierung vor Übernahme
**Entscheidung:** JA  
Die Event-Pipeline validiert zuerst die Transition und übernimmt erst danach den neuen State.

### 1465 – Analytics nach State-Commit
**Entscheidung:** JA  
Der neue State wird erst nach erfolgreicher Transition für nachfolgende Analytics sichtbar.

### 1466 – Keine Zwischenzustände in Analytics
**Entscheidung:** JA  
Analytics dürfen niemals auf halb abgeschlossene State Transitions zugreifen.

### 1467 – Snapshot je abgeschlossenem Tick
**Entscheidung:** JA  
Jeder abgeschlossene Tick erzeugt einen konsistenten State Snapshot.

### 1468 – Snapshot als Analytics-Grundlage
**Entscheidung:** JA  
Dieser Snapshot bildet die Grundlage für Dashboard- und KPI-Berechnungen des jeweiligen Ticks.

### 1469 – Analytics nur lesend
**Entscheidung:** JA  
Analytics lesen den Simulations-State, verändern ihn aber niemals direkt.

### 1470 – Deterministische Analytics
**Entscheidung:** JA  
Identischer State und identische Parameter liefern bei Analytics deterministisch dasselbe Ergebnis.

### 1471 – Invariantenprüfung
**Entscheidung:** JA  
Nach jedem Tick können zentrale Simulations-Invarianten geprüft werden.

### 1472 – Invariantenverstoß
**Entscheidung:** JA  
Ein Invariantenverstoß markiert den Run diagnostisch als fehlerhaft; er wird nicht stillschweigend korrigiert.

### 1473 – Zentrale Invarianten
**Entscheidung:** JA  
Die Prüfung überwacht insbesondere Regeln wie `ARR = MRR × 12`, keinen aktiven MRR nach Churn und gültige Funnel-Zustände.

## Übergeordnete Regel 1449–1473

**Event → Validierung → atomare State Transition → konsistenter Snapshot → Analytics**

Fachliche Zustände werden ausschließlich über definierte Übergänge verändert.
Fehlerhafte Transitions hinterlassen keinen partiell veränderten State.
Analytics arbeiten ausschließlich lesend auf konsistenten Snapshots.

---

# Aktueller Entscheidungsstand

**Dokumentationsstand:** Entscheidungen bis **1873** dokumentiert.

**Nächste Entscheidungsnummer:** **1874**

**Architekturphase:** Entscheidungsfragen vorerst abgeschlossen.

**Aktueller Arbeitsmodus:** Gap-Analyse des vorhandenen Projektcodes gegen die beschlossene Zielarchitektur.

**Masterdatei:** `ARCHITECTURE_DECISIONS.md`

## Nächster fachlicher Schritt

Die bestehende Implementierung wird nicht pauschal ersetzt. Sie wird systematisch gegen die
Architektur geprüft:

**Bestand → Architekturabgleich → GAP-Liste → Priorisierung → gezieltes Refactoring/Ergänzen → Tests**

Die vorhandenen und bereits als relevant dokumentierten Simulationskomponenten werden dabei
auf Konformität, Wiederverwendbarkeit und notwendige Änderungen geprüft.
