# Accessibility- & Tastatur-Protokoll Gate G23 (Auftrag 039)

**Messumgebung:** macOS, isolierter Chromium via Chrome DevTools Protocol (CDP).
**Baseline:** `766edd8`
**Datum:** 2026-09-07
**Status:** ✅ REPRESSIONSFREIER TASTATUR- & FOKUS-NACHWEIS

---

## 1. Übersicht & Methodik

Dieser Prüfbericht dokumentiert das Tastatur-, Fokus- und Screenreader-Verhalten der LeadPilot V2.0.0 Oberfläche auf Desktop (1440 px), Tablet (768 px) und Mobile (375 px). Gemäß Spezifikation handelt es sich um einen gezielten, reproduzierbaren Regressionsnachweis aller interaktiven UI-Elemente.

---

## 2. Navigations- & Schalen-Bedienung

### Desktop-Sidebar (1440 × 900 px)
- **Tastaturbedienbarkeit:** Alle Kategorien und Navigationslinks sind per `Tab` und `Shift+Tab` in logischer DOM-Reihenfolge fokussierbar.
- **Kategorie-Akkordeon:** Kategorie-Buttons verwenden `aria-expanded="true|false"` und `aria-controls="nav-category-items-<id>"`. Betätigung per `Enter` oder `Space` öffnet/schließt die Unterelemente zuverlässig.
- **Aktiver Zustand:** Aktive Route erhält `aria-current="page"` und eine visuell distinkte Farbgebung (`var(--color-primary)`).
- **Sichtbarer Fokus:** Alle Navigationslinks verfügen über einen sichtbaren Fokusring (`focus:outline-none focus:ring-2`).

### Mobile-Drawer (375 × 812 px)
- **Trigger-Button:** `#mobile-menu-trigger` mit `aria-label="Hauptmenü umschalten"`, `aria-expanded` und `aria-controls="mobile-sidebar-drawer"`.
- **Dialog-Semantik:** Der geöffnete Drawer besitzt `role="dialog"`, `aria-modal="true"` und `aria-label="Hauptnavigation"`.
- **Fokus-Trap:** Die Tab-Sequenz verbleibt innerhalb des geöffneten Drawers; `Shift+Tab` auf dem ersten Element springt zum letzten und umgekehrt.
- **Escape-Taste:** Ein Druck auf `Escape` schließt den Drawer sofort und gibt den Fokus nachweisbar an den Trigger-Button (`#mobile-menu-trigger`) zurück.
- **Routenwechsel:** Klick auf einen Navigationslink schließt den mobilen Drawer automatisch.

---

## 3. Vorhandene Interaktionen & Zustandsprüfung

| Interaktion | Geprüfte Route | Selektoren & Attribute | Tastaturverhalten | Status |
|---|---|---|---|---|
| **Dialog / Modal** | `/resources/materials` | `[role="dialog"]`, Close-Button mit `aria-label="Dialog schließen"` | Schließt mit `Escape` und Klick auf Schließen-Button | ✅ BESTANDEN |
| **Filter & Suche** | `/crm/deals` | `input[placeholder*="Deal"]`, `role="searchbox"` / Filter-Input | Direkte Texteingabe filtert Tabelle, `Tab` navigiert weiter | ✅ BESTANDEN |
| **Dropdown / Select** | `/crm/deals` | `<select>` mit semantischen Optionen | Per `ArrowUp`/`ArrowDown` und `Enter` bedienbar | ✅ BESTANDEN |
| **Tabs** | `/crm/leads` | `[role="tablist"]`, `[role="tab"]`, `aria-selected` | Umschalten per Klick / Tastatur aktualisiert Inhalt | ✅ BESTANDEN |
| **Tabelle / Liste** | `/crm/deals` | `table`, `thead`, `tbody`, semantische Spalten | Tabellenzeilen lesbar, 0 px horizontaler Überlauf | ✅ BESTANDEN |

---

## 4. Simulation & Live-KPI Barrierefreiheit

- **Simulation Command Strip:** Ausgezeichnet mit `role="region"` und `aria-label="Simulation Command Strip"`. Play/Pause-Button toggelt Status; Tempo-Auswahl ist als barrierefreie Radiogruppe (`role="radiogroup"`, `aria-label="Simulationsgeschwindigkeit"`) realisiert.
- **Live-KPI-Zahlenübergänge:**
  - Zwischenwerte der Framer-Motion Animation sind mit `aria-hidden="true"` für Hilfstechnologien maskiert.
  - Der synchrone Endwert wird in einem Visually-Hidden-Container mit `aria-live="polite"` und `aria-atomic="true"` bereitgestellt.
  - `prefers-reduced-motion: reduce` schaltet alle Motion-Elemente ab; der Endwert erscheint sofort (0 ms) ohne Render-Glitch.
- **Ebene-C Live-KPI Fehlertoleranz:**
  - Bei unkonfiguriertem Supabase/E2E-Status wird ehrlich `Offline (Lokal)` angezeigt.
  - Keine synthetischen Live-Werte, keine undurchsichtigen Fehlercodes, keine Secret-Leaks im DOM.

---

## 5. Bekannte Grenzen & WebP-Spezifikation

- **33 direkte Original-WebP-Ansichten:** Gemäß den Freigaben G21D, G21E, G21F und G21G sind die 33 Fachansichten als unveränderte Originalbilder eingebunden. Jedes Bild verfügt über ein barrierefreies `<img loading="eager" />` mit präzisem, routenspezifischem deutschen `alt`-Text. Eine weitergehende DOM-Segmentierung innerhalb der WebP-Grafiken ist architektonisch ausgeschlossen und bleibt unverändert.
