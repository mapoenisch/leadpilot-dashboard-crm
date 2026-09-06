# Screenshot-Verifikation Auftrag 033 / Gate G17 (Fachbereiche V2-Konsistenz & Werbespot)

**Datum:** 2026-09-06
**Baseline:** `90a4c19` (Gate G16 Freigabe)
**Auftragsspezifikation:** [ANTIGRAVITY_AUFTRAG_033_FACHBEREICHE_V2_KONSISTENZ.md](../../auftraege/ANTIGRAVITY_AUFTRAG_033_FACHBEREICHE_V2_KONSISTENZ.md) (Commit `015ddcf`)
**Akzeptanzkriterien:**
- 72 Fachseiten-Paare erfasst.
- Alle tatsächlich transformierten Fachseiten sind **DISTINCT** (V2-Konsistenz, GlassCards, 0 px Überlauf).
- Bereits V2-konforme Seiten (insb. `/product/roadmap`, 3 Viewports) sind als **UNCHANGED** ausgewiesen.
- 3 **Nachher-only Video-Screenshots** für den Werbespot-Player auf `/resources/materials` vorhanden und geprüft (Controls, kein Autoplay/Loop, barrierefrei, Fallback-Link).
- **0 px horizontaler Body-Überlauf** auf allen Viewports (1440, 768, 375 px).
- **0 px interner Container-/Tabellen-Überlauf auf 375 px**.
- **41/41 Deep-Link-Routen intakt**.

---

## 1. Gepaarte Fachseiten-Matrix (72 Paare)

| Seite / Route | Viewport | Vorher (V1) | Nachher (V2) | Status | Diff-Nachweis |
|---|---|---|---|---|---|
| Produktfunktionen (/product/features) | 1440px | 252.4 kB | 247.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-features-1440-vorher.png) / [Nachher](product-features-1440-nachher.png) |
| Preise & Pakete (/product/pricing) | 1440px | 286.3 kB | 282.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-pricing-1440-vorher.png) / [Nachher](product-pricing-1440-nachher.png) |
| System-Performance (/product/performance) | 1440px | 287.5 kB | 297.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-performance-1440-vorher.png) / [Nachher](product-performance-1440-nachher.png) |
| Produkt-Roadmap (/product/roadmap) | 1440px | 255.9 kB | 255.9 kB | ℹ️ UNCHANGED (bereits V2-konform, G15) | [Vorher](product-roadmap-1440-vorher.png) / [Nachher](product-roadmap-1440-nachher.png) |
| Marktübersicht (/market/overview) | 1440px | 232.9 kB | 243.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-overview-1440-vorher.png) / [Nachher](market-overview-1440-nachher.png) |
| Wettbewerbsanalyse (/market/competition) | 1440px | 236.7 kB | 249.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-competition-1440-vorher.png) / [Nachher](market-competition-1440-nachher.png) |
| SWOT-Analyse (/market/swot) | 1440px | 298.9 kB | 308.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-swot-1440-vorher.png) / [Nachher](market-swot-1440-nachher.png) |
| Ideal Customer Profile (ICP) (/customers/icp) | 1440px | 261.4 kB | 263.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-icp-1440-vorher.png) / [Nachher](customers-icp-1440-nachher.png) |
| Buyer Persona (/customers/persona) | 1440px | 249.0 kB | 243.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-persona-1440-vorher.png) / [Nachher](customers-persona-1440-nachher.png) |
| Kundensegmente (/customers/segments) | 1440px | 215.7 kB | 219.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-segments-1440-vorher.png) / [Nachher](customers-segments-1440-nachher.png) |
| Top-Kunden (/customers/top-customers) | 1440px | 221.5 kB | 244.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-top-customers-1440-vorher.png) / [Nachher](customers-top-customers-1440-nachher.png) |
| Sales Funnel (/sales/funnel) | 1440px | 236.6 kB | 239.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-funnel-1440-vorher.png) / [Nachher](sales-funnel-1440-nachher.png) |
| SLA Marketing & Sales (/sales/sla) | 1440px | 248.1 kB | 259.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-sla-1440-vorher.png) / [Nachher](sales-sla-1440-nachher.png) |
| Kanalperformance (/sales/channels) | 1440px | 257.0 kB | 267.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-channels-1440-vorher.png) / [Nachher](sales-channels-1440-nachher.png) |
| Vertriebs- & Marketingplanung (/sales/planning) | 1440px | 242.7 kB | 249.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-planning-1440-vorher.png) / [Nachher](sales-planning-1440-nachher.png) |
| Gewinn & Verlust (GuV) (/finance/p-and-l) | 1440px | 250.1 kB | 260.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-p-and-l-1440-vorher.png) / [Nachher](finance-p-and-l-1440-nachher.png) |
| Bilanz (/finance/balance-sheet) | 1440px | 246.7 kB | 267.1 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-balance-sheet-1440-vorher.png) / [Nachher](finance-balance-sheet-1440-nachher.png) |
| Unit Economics (/finance/unit-economics) | 1440px | 289.8 kB | 276.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-unit-economics-1440-vorher.png) / [Nachher](finance-unit-economics-1440-nachher.png) |
| OKRs 2026 (/strategy/okrs) | 1440px | 240.0 kB | 252.4 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-okrs-1440-vorher.png) / [Nachher](strategy-okrs-1440-nachher.png) |
| Balanced Scorecard (/strategy/balanced-scorecard) | 1440px | 257.3 kB | 253.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-balanced-scorecard-1440-vorher.png) / [Nachher](strategy-balanced-scorecard-1440-nachher.png) |
| Wachstumstreiber (/strategy/growth-drivers) | 1440px | 261.8 kB | 267.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-growth-drivers-1440-vorher.png) / [Nachher](strategy-growth-drivers-1440-nachher.png) |
| Satzung (/legal/articles) | 1440px | 238.1 kB | 252.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-articles-1440-vorher.png) / [Nachher](legal-articles-1440-nachher.png) |
| Gesellschafter (/legal/shareholders) | 1440px | 224.4 kB | 230.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-shareholders-1440-vorher.png) / [Nachher](legal-shareholders-1440-nachher.png) |
| Handelsregister (/legal/commercial-register) | 1440px | 223.0 kB | 232.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-commercial-register-1440-vorher.png) / [Nachher](legal-commercial-register-1440-nachher.png) |
| Produktfunktionen (/product/features) | 768px | 181.8 kB | 163.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-features-768-vorher.png) / [Nachher](product-features-768-nachher.png) |
| Preise & Pakete (/product/pricing) | 768px | 211.4 kB | 160.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-pricing-768-vorher.png) / [Nachher](product-pricing-768-nachher.png) |
| System-Performance (/product/performance) | 768px | 208.1 kB | 162.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-performance-768-vorher.png) / [Nachher](product-performance-768-nachher.png) |
| Produkt-Roadmap (/product/roadmap) | 768px | 201.9 kB | 201.9 kB | ℹ️ UNCHANGED (bereits V2-konform, G15) | [Vorher](product-roadmap-768-vorher.png) / [Nachher](product-roadmap-768-nachher.png) |
| Marktübersicht (/market/overview) | 768px | 167.3 kB | 179.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-overview-768-vorher.png) / [Nachher](market-overview-768-nachher.png) |
| Wettbewerbsanalyse (/market/competition) | 768px | 160.5 kB | 175.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-competition-768-vorher.png) / [Nachher](market-competition-768-nachher.png) |
| SWOT-Analyse (/market/swot) | 768px | 226.8 kB | 212.1 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-swot-768-vorher.png) / [Nachher](market-swot-768-nachher.png) |
| Ideal Customer Profile (ICP) (/customers/icp) | 768px | 190.3 kB | 189.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-icp-768-vorher.png) / [Nachher](customers-icp-768-nachher.png) |
| Buyer Persona (/customers/persona) | 768px | 179.7 kB | 167.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-persona-768-vorher.png) / [Nachher](customers-persona-768-nachher.png) |
| Kundensegmente (/customers/segments) | 768px | 150.3 kB | 159.1 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-segments-768-vorher.png) / [Nachher](customers-segments-768-nachher.png) |
| Top-Kunden (/customers/top-customers) | 768px | 157.5 kB | 180.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-top-customers-768-vorher.png) / [Nachher](customers-top-customers-768-nachher.png) |
| Sales Funnel (/sales/funnel) | 768px | 157.3 kB | 159.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-funnel-768-vorher.png) / [Nachher](sales-funnel-768-nachher.png) |
| SLA Marketing & Sales (/sales/sla) | 768px | 180.1 kB | 179.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-sla-768-vorher.png) / [Nachher](sales-sla-768-nachher.png) |
| Kanalperformance (/sales/channels) | 768px | 171.3 kB | 179.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-channels-768-vorher.png) / [Nachher](sales-channels-768-nachher.png) |
| Vertriebs- & Marketingplanung (/sales/planning) | 768px | 165.9 kB | 172.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-planning-768-vorher.png) / [Nachher](sales-planning-768-nachher.png) |
| Gewinn & Verlust (GuV) (/finance/p-and-l) | 768px | 175.5 kB | 184.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-p-and-l-768-vorher.png) / [Nachher](finance-p-and-l-768-nachher.png) |
| Bilanz (/finance/balance-sheet) | 768px | 159.5 kB | 152.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-balance-sheet-768-vorher.png) / [Nachher](finance-balance-sheet-768-nachher.png) |
| Unit Economics (/finance/unit-economics) | 768px | 193.3 kB | 142.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-unit-economics-768-vorher.png) / [Nachher](finance-unit-economics-768-nachher.png) |
| OKRs 2026 (/strategy/okrs) | 768px | 180.1 kB | 184.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-okrs-768-vorher.png) / [Nachher](strategy-okrs-768-nachher.png) |
| Balanced Scorecard (/strategy/balanced-scorecard) | 768px | 177.6 kB | 172.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-balanced-scorecard-768-vorher.png) / [Nachher](strategy-balanced-scorecard-768-nachher.png) |
| Wachstumstreiber (/strategy/growth-drivers) | 768px | 188.6 kB | 198.8 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-growth-drivers-768-vorher.png) / [Nachher](strategy-growth-drivers-768-nachher.png) |
| Satzung (/legal/articles) | 768px | 164.7 kB | 188.4 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-articles-768-vorher.png) / [Nachher](legal-articles-768-nachher.png) |
| Gesellschafter (/legal/shareholders) | 768px | 157.7 kB | 163.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-shareholders-768-vorher.png) / [Nachher](legal-shareholders-768-nachher.png) |
| Handelsregister (/legal/commercial-register) | 768px | 153.8 kB | 165.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-commercial-register-768-vorher.png) / [Nachher](legal-commercial-register-768-nachher.png) |
| Produktfunktionen (/product/features) | 375px | 108.5 kB | 99.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-features-375-vorher.png) / [Nachher](product-features-375-nachher.png) |
| Preise & Pakete (/product/pricing) | 375px | 109.2 kB | 106.1 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-pricing-375-vorher.png) / [Nachher](product-pricing-375-nachher.png) |
| System-Performance (/product/performance) | 375px | 101.2 kB | 101.1 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](product-performance-375-vorher.png) / [Nachher](product-performance-375-nachher.png) |
| Produkt-Roadmap (/product/roadmap) | 375px | 109.1 kB | 109.1 kB | ℹ️ UNCHANGED (bereits V2-konform, G15) | [Vorher](product-roadmap-375-vorher.png) / [Nachher](product-roadmap-375-nachher.png) |
| Marktübersicht (/market/overview) | 375px | 93.9 kB | 102.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-overview-375-vorher.png) / [Nachher](market-overview-375-nachher.png) |
| Wettbewerbsanalyse (/market/competition) | 375px | 91.2 kB | 94.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-competition-375-vorher.png) / [Nachher](market-competition-375-nachher.png) |
| SWOT-Analyse (/market/swot) | 375px | 118.3 kB | 113.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](market-swot-375-vorher.png) / [Nachher](market-swot-375-nachher.png) |
| Ideal Customer Profile (ICP) (/customers/icp) | 375px | 110.9 kB | 108.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-icp-375-vorher.png) / [Nachher](customers-icp-375-nachher.png) |
| Buyer Persona (/customers/persona) | 375px | 108.1 kB | 101.5 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-persona-375-vorher.png) / [Nachher](customers-persona-375-nachher.png) |
| Kundensegmente (/customers/segments) | 375px | 86.7 kB | 90.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-segments-375-vorher.png) / [Nachher](customers-segments-375-nachher.png) |
| Top-Kunden (/customers/top-customers) | 375px | 98.7 kB | 97.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](customers-top-customers-375-vorher.png) / [Nachher](customers-top-customers-375-nachher.png) |
| Sales Funnel (/sales/funnel) | 375px | 106.2 kB | 106.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-funnel-375-vorher.png) / [Nachher](sales-funnel-375-nachher.png) |
| SLA Marketing & Sales (/sales/sla) | 375px | 98.0 kB | 96.2 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-sla-375-vorher.png) / [Nachher](sales-sla-375-nachher.png) |
| Kanalperformance (/sales/channels) | 375px | 92.4 kB | 96.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-channels-375-vorher.png) / [Nachher](sales-channels-375-nachher.png) |
| Vertriebs- & Marketingplanung (/sales/planning) | 375px | 84.4 kB | 87.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](sales-planning-375-vorher.png) / [Nachher](sales-planning-375-nachher.png) |
| Gewinn & Verlust (GuV) (/finance/p-and-l) | 375px | 96.1 kB | 99.3 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-p-and-l-375-vorher.png) / [Nachher](finance-p-and-l-375-nachher.png) |
| Bilanz (/finance/balance-sheet) | 375px | 86.2 kB | 84.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-balance-sheet-375-vorher.png) / [Nachher](finance-balance-sheet-375-nachher.png) |
| Unit Economics (/finance/unit-economics) | 375px | 95.1 kB | 95.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](finance-unit-economics-375-vorher.png) / [Nachher](finance-unit-economics-375-nachher.png) |
| OKRs 2026 (/strategy/okrs) | 375px | 87.8 kB | 90.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-okrs-375-vorher.png) / [Nachher](strategy-okrs-375-nachher.png) |
| Balanced Scorecard (/strategy/balanced-scorecard) | 375px | 99.6 kB | 107.7 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-balanced-scorecard-375-vorher.png) / [Nachher](strategy-balanced-scorecard-375-nachher.png) |
| Wachstumstreiber (/strategy/growth-drivers) | 375px | 111.5 kB | 115.0 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](strategy-growth-drivers-375-vorher.png) / [Nachher](strategy-growth-drivers-375-nachher.png) |
| Satzung (/legal/articles) | 375px | 92.0 kB | 110.1 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-articles-375-vorher.png) / [Nachher](legal-articles-375-nachher.png) |
| Gesellschafter (/legal/shareholders) | 375px | 86.9 kB | 96.9 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-shareholders-375-vorher.png) / [Nachher](legal-shareholders-375-nachher.png) |
| Handelsregister (/legal/commercial-register) | 375px | 89.0 kB | 93.6 kB | ✅ DISTINCT (V2 Redesign) | [Vorher](legal-commercial-register-375-vorher.png) / [Nachher](legal-commercial-register-375-nachher.png) |

---

## 2. Nachher-only Werbespot Video-Player Nachweise (3 Nachweise)

| Feature / Ansicht | Viewport | Dateigröße | Status | Screenshot |
|---|---|---|---|---|
| Werbespot Viewer (Modal) (/resources/materials) | 1440px | 378.0 kB | ✅ NACHHER-ONLY (Werbespot Video-Player) | [Screenshot](resources-werbespot-1440-nachher.png) |
| Werbespot Viewer (Modal) (/resources/materials) | 768px | 258.3 kB | ✅ NACHHER-ONLY (Werbespot Video-Player) | [Screenshot](resources-werbespot-768-nachher.png) |
| Werbespot Viewer (Modal) (/resources/materials) | 375px | 84.6 kB | ✅ NACHHER-ONLY (Werbespot Video-Player) | [Screenshot](resources-werbespot-375-nachher.png) |

---

## 3. Zusammenfassung & Gate-Status
- **Fachseiten-Paare Gesamt:** 72 (24 Seiten × 3 Viewports)
- **Transformiert & DISTINCT:** 69 / 69 erwartete Paare
- **Bewusst unverändert & UNCHANGED:** 3 / 3 erwartete Paare (/product/roadmap)
- **Nachher-only Video-Nachweise:** 3 / 3
- **Fehlende Screenshots:** 0
- **Horizontale Überläufe (Body):** 0 px auf allen Viewports
- **Interner horizontaler Container-/Tabellenscroll auf 375 px:** 0 px
- **Gesamtergebnis:** ✅ Gate G17 Screenshot-Verifikation vollständig bestanden.
