# ANTIGRAVITY AUFTRAG 037B: Executive-Cockpit – sichtbares Enterprise-Redesign

> **Gate:** G21B – visuelle Nacharbeit zu G21  
> **Branch:** `codex/v2.0.0`  
> **Baseline:** `a66fc9a`  
> **Status:** BEREIT ZUR AUSFÜHRUNG  
> **Rolle:** Antigravity baut. Codex prüft ausschließlich.

## 1. Einziger Auftrag

Das Dashboard `/dashboard` muss sichtbar der verbindlichen LeadPilot-Enterprise-Referenz entsprechen. Die bisherige Lösung – klassische Karten mit einem schwach sichtbaren Hintergrundbild – ist **nicht** abnahmefähig.

Umsetzen darfst du ausschließlich das sichtbare Redesign des Executive-Cockpits. Nicht Bestandteil dieses Auftrags sind neue Datenlogik, neue KPIs, Supabase, n8n, Live-KPI-Verhalten, Routing, Seiten außerhalb von `/dashboard`, CRM-Listen, Simulation oder Animationen.

Die funktionierenden echten Stammdaten bleiben erhalten. Es werden keine Dummy-Werte, keine neuen fachlichen Texte und keine synthetischen Zeitreihen eingeführt.

## 2. Verbindliche visuelle Zielwirkung

Maßstab sind die vom Auftraggeber gelieferten Referenzen. Sie sind **Stilvorgabe, kein übernehmbares App-Asset**: Die Dateien enthalten Texte, Zahlen und UI-Inhalte und dürfen deshalb nicht in die Anwendung kopiert oder als Hintergrund verwendet werden.

- **`34Teamstruktur & Engpässe.png`** ist die verbindliche Kompositionsreferenz für Team: CEO-/Ops-Root oben, vier große räumliche Bereichsboxen darunter, sichtbare geschwungene Cyan-Verbindungen, Cyan für stabile Einheiten und Orange für Engpässe.
- **`17Releases & Roadmap.png`** ist die verbindliche Kompositionsreferenz für Roadmap: vertikale Timeline links, eine sichtbare Neon-Route in einer Landschafts-/Verlaufsebene rechts sowie eine klare Zielkarte.
- **`33HR-Kennzahlen.png`** und die Executive-/CRM-Entwürfe sind verbindliche Stilreferenzen für Informationsdichte, Rahmen, Typografie, Glows, dreidimensional wirkende Diagramme und den kontrollierten Orange-Einsatz.

Ein Hash-Unterschied, vorhandene WebP-Dateien oder grüne technische Tests reichen ausdrücklich nicht zur Abnahme. **Bis die Sichtprüfung den Referenzen stilistisch entspricht, darf G21B nicht freigegeben, gemergt oder veröffentlicht werden.**

Das Ergebnis muss auf den ersten Blick anders wirken als `a66fc9a`:

1. **Executive-KPIs und Charts:** Keine generische Kartenreihe. KPI-Flächen erhalten präzise technische Rahmen, abgestufte Glasflächen, sichtbare Kennzahlenhierarchie und sparsame Trendakzente. ARR- und MRR-Visualisierung erhalten dunkle Flächenverläufe, leuchtende Datenlinien/-balken, minimiertes Raster und hochwertige Tooltips. Lesbarkeit geht vor Glow.
2. **Teamstruktur & Engpässe:** Das vertikale Stapeln von Bereichskarten wird ersetzt. Desktop und Tablet zeigen eine echte räumliche Hierarchie: ein dominanter CEO-/Ops-Knoten oben, darunter vier klar getrennte, perspektivisch wirkende Bereichsknoten mit sichtbaren Verbindungslinien. Die Knoten wirken wie leuchtende gläserne 3D-Boxen; Risiken sind Orange. Name, Rolle, FTE und Engpass bleiben semantische DOM-Daten.
3. **Roadmap & Highlights:** Die aktuelle Timeline darf nicht nur vor einer Textur stehen. Die gesamte Panel-Fläche erhält eine sichtbare neonartige Weg-/Routenlandschaft mit Wegpunkten. Die echten Releases liegen als klare DOM-Timeline entlang dieser Route; sie bleiben lesbar und chronologisch.
4. **Pipeline-Snapshot:** Die Pipeline bleibt datengetreu, wirkt aber wie ein Management-Panel: hervorgehobene Summen, klare Stufen, Neon-Statusfarbe und spürbare Hover-/Focus-Zustände. Keine neue CRM-Funktionalität und keine Änderung der Datenableitung.
5. **Mobile:** Auf 375px wird Desktop-3D nicht verkleinert. Die räumlichen Knoten und Route linearisieren sich zu kräftig gerahmten DOM-Karten ohne horizontalen Scrollen.

## 3. Hybrid-3D-Regel für statische Daten

- Dekorative WebP-Ebenen liefern Tiefe, Licht, leere räumliche Box-Silhouetten oder Routen – niemals Texte, Namen, Zahlen, Logos, Status oder Geschäftskennzahlen.
- Sichtbare Informationen werden darüber als HTML-DOM positioniert und bleiben screenreaderfähig, selektierbar sowie bei 375px responsiv.
- Für Desktop/Tablet sind gezielte, relative Überlagerungen zulässig; für Mobile wird auf ein stabiles einspaltiges DOM-Layout umgestellt.
- `alt=""` und `aria-hidden="true"` sind für rein dekorative Bilder Pflicht. Jedes neue/ersetzte Asset erhält eine vollständige `ASSET_SOURCE.md` mit Zweck, Herkunft, Abmessungen und Dateigröße. Budget: höchstens 320 KB je WebP.
- Kein Canvas, kein WebGL, keine 3D-Bibliothek und keine Fotomontage eines Monitorrahmens.

## 4. Zulässige Dateien

| Datei | Erlaubte Änderung |
| --- | --- |
| `docs/auftraege/ANTIGRAVITY_AUFTRAG_037B_EXECUTIVE_COCKPIT_VISUELLES_REDESIGN.md` | Diese Spezifikation unverändert mitführen. |
| `src/components/executiveCockpit/ExecutiveCockpit.tsx` | Dashboard-Komposition und responsive Reihenfolge. |
| `src/components/executiveCockpit/CockpitPanel.tsx` | Sichtbare Panel-Architektur, Glas-, Licht- und Fokuszustände. |
| `src/components/executiveCockpit/CockpitKpiRail.tsx` | KPI-Hierarchie und rein visuelle Trendakzente aus vorhandenen Werten. |
| `src/components/executiveCockpit/TeamHrSnapshot.tsx` | Räumliches Hybrid-Organigramm mit semantischem DOM. |
| `src/components/executiveCockpit/RoadmapSnapshot.tsx` | Routenlandschaft und semantische Release-Timeline. |
| `src/components/executiveCockpit/PipelineSnapshot.tsx` | Visuelle Management-Aufbereitung ohne Datenlogikänderung. |
| `src/components/ui/charts/ManagementChart.tsx` | Darstellung, Tooltip- und Raster-Styling; keine Datenableitung. |
| `src/components/ui/charts/ManagementChartTooltip.tsx` | Lesbare Tooltip-Gestaltung. |
| `src/components/ui/charts/managementChartTheme.ts` | V2-Farben, Gradients und Chart-Tokens. |
| `src/styles/global.css` | Ausschließlich scoped Klassen mit Präfix `executive-v2-`. |
| `public/assets/organisation/team-structure-backdrop.webp` | Ersatz durch klar erkennbare, textfreie räumliche Team-Szene, falls erforderlich. |
| `public/assets/organisation/ASSET_SOURCE.md` | Asset-Nachweis. |
| `public/assets/roadmap/roadmap-backdrop.webp` | Ersatz durch klar erkennbare, textfreie Routenlandschaft, falls erforderlich. |
| `public/assets/roadmap/ASSET_SOURCE.md` | Asset-Nachweis. |
| `scripts/verifyExecutiveCockpitV2.ts` | Visuelle Struktur-Invarianten und Datenwahrheit prüfen. |
| `scripts/captureAuftrag037GateScreenshots.mjs` | Vollseite plus fokussierte Team-/Roadmap-Ausschnitte auf 1440, 768 und 375px. |
| `scripts/generateAuftrag037ScreenshotMatrix.mjs` | Matrix erweitern. |
| `docs/screenshots/auftrag-037/**` | Neue Bildnachweise und Matrix. |
| `docs/BUILD_LOG.md` | Builder-Bericht. |

## 5. Nicht verändern

- `src/simulation/**`, `src/types/**`, `src/context/**`, `src/services/data/**`, `src/services/db/supabaseClient.ts`, `src/features/resources/**`, `src/features/crm/**`
- `src/domain/executiveCockpitData.ts`, `src/hooks/**`, `src/services/liveKpi/**`, `src/components/liveKpi/**`
- Routen, Sidebar, Header, Datenquellen, Package-Abhängigkeiten und Branch `main`

## 6. Sichtbare Abnahmekriterien

1. Der 1440px-Vollseiten-Screenshot zeigt sofort ein räumliches Cockpit mit klarer Hierarchie. Team und Roadmap wirken als dominierende Datenwelten, nicht als normale Listen vor Hintergrundtextur.
2. Ein fokussierter Team-Ausschnitt entspricht in seiner Komposition sichtbar `34Teamstruktur & Engpässe.png`: CEO-/Ops-Root, vier räumliche Bereichsknoten auf einer Ebene darunter und klar erkennbare Verbindungen. Keine vertikale Standard-Kartenliste.
3. Ein fokussierter Roadmap-Ausschnitt entspricht in seiner Komposition sichtbar `17Releases & Roadmap.png`: links die Timeline, rechts die leuchtende Route und die Zielkarte. Keine lineare Standard-Timeline vor generischem Muster.
4. Alle Werte, Namen, FTE, Releases, Status und Pipeline-Werte bleiben echte DOM-Daten und stimmen mit den bestehenden Quellen überein.
5. Auf 768px und 375px sind alle Inhalte lesbar, ohne überlagerte Texte, abgeschnittene Knoten oder horizontalen Overflow.
6. `prefers-reduced-motion` bleibt respektiert; in diesem Auftrag sind keine neuen Animationen erforderlich.

## 7. Pflicht-Verifikation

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
git diff --check a66fc9a..HEAD
git diff --exit-code a66fc9a..HEAD -- src/simulation src/types src/context src/services/data src/services/db/supabaseClient.ts src/features/resources src/features/crm src/domain/executiveCockpitData.ts src/hooks src/services/liveKpi src/components/liveKpi
node scripts/captureAuftrag037GateScreenshots.mjs --stage=vorher
node scripts/captureAuftrag037GateScreenshots.mjs --stage=nachher
node scripts/generateAuftrag037ScreenshotMatrix.mjs
```

Nach der automatischen Verifikation ergänzt Antigravity den Builder-Bericht in `docs/BUILD_LOG.md`. Die Übergabe an Codex enthält Commit-ID und fokussierte Screenshots für Team und Roadmap. Kein Push.

Die formale Übergabe enthält zusätzlich eine kurze Gegenüberstellung: Welche Elemente der Team- und Roadmap-Referenz durch welche DOM- und Asset-Ebene umgesetzt wurden. Erst danach erfolgt die visuelle Codex-Abnahme.
