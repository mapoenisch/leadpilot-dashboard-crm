# Screenshot-Matrix Gate G26 (Auftrag 042: Live Performance Surface)

**Route:** `/dashboard` (Executive Dashboard)
**Baseline:** `e243dca` (`vorher`) vs Auftrag 042 Branch (`nachher`)
**Status:** ✅ FREIGEGEBEN (6/6 DISTINCT, 12/12 PNGs intakt)
**Horizontaler Overflow:** 0px auf allen Viewports (`scrollWidth === clientWidth`)
**DOM-Assertions:** Alle vier Visual-Test-IDs (`live-performance-arr-chart`, `live-performance-arr-mix`, `live-performance-funnel`, `live-performance-activity`) sowie `live-performance-section` und 3 `live-kpi-card` bestätigt.

---

## 1. Paarweiser Vorher-/Nachher-Vergleich (6 Paare)

| Viewport | Ladeweg | Vorher-Datei | Vorher (Größe / SHA-256) | Nachher-Datei | Nachher (Größe / SHA-256) | Status |
|---|---|---|---|---|---|---|
| 1440px | deeplink | [dashboard-1440-vorher-deeplink.png](./dashboard-1440-vorher-deeplink.png) | 1365.5 kB<br>`14a26af5c9aedf53f8c764c1dd047494a380299f3435b8e2cae0d2e98584b745` | [dashboard-1440-nachher-deeplink.png](./dashboard-1440-nachher-deeplink.png) | 1672.5 kB<br>`508d360b22a76c15207f6fd3454bedb37ddcc957e6000eae5fc93ced871a4b7f` | ✅ DISTINCT |
| 1440px | reload | [dashboard-1440-vorher-reload.png](./dashboard-1440-vorher-reload.png) | 1362.7 kB<br>`9f2216ad29d33a4b489debcfb1d20f4eb3ad52319a1def31f0477141b135e228` | [dashboard-1440-nachher-reload.png](./dashboard-1440-nachher-reload.png) | 1821.2 kB<br>`74019a2ad996a32592660066dc0e492743161129e757b7f382551f6050420b6a` | ✅ DISTINCT |
| 768px | deeplink | [dashboard-768-vorher-deeplink.png](./dashboard-768-vorher-deeplink.png) | 1142.1 kB<br>`bbabe15e9f3bc9ec7383d2e8871b4fb9ac44f0ecfb54f0832d4779ed7f3005a3` | [dashboard-768-nachher-deeplink.png](./dashboard-768-nachher-deeplink.png) | 1484.7 kB<br>`d9ecac523d3e3b76110449d4c989398471b40026ab166d0f84ae1636f626d6dc` | ✅ DISTINCT |
| 768px | reload | [dashboard-768-vorher-reload.png](./dashboard-768-vorher-reload.png) | 1142.1 kB<br>`bbabe15e9f3bc9ec7383d2e8871b4fb9ac44f0ecfb54f0832d4779ed7f3005a3` | [dashboard-768-nachher-reload.png](./dashboard-768-nachher-reload.png) | 1484.7 kB<br>`d9ecac523d3e3b76110449d4c989398471b40026ab166d0f84ae1636f626d6dc` | ✅ DISTINCT |
| 375px | deeplink | [dashboard-375-vorher-deeplink.png](./dashboard-375-vorher-deeplink.png) | 1020.8 kB<br>`0c364f5bba93771af666bb6c1694f0a25e3295e942dd733c76b5e0ff83aca241` | [dashboard-375-nachher-deeplink.png](./dashboard-375-nachher-deeplink.png) | 1326.8 kB<br>`b350bace2672e15fd55ee18bb05566f300a94258f586a4ba035ee1506ffcd6dc` | ✅ DISTINCT |
| 375px | reload | [dashboard-375-vorher-reload.png](./dashboard-375-vorher-reload.png) | 1020.8 kB<br>`0c364f5bba93771af666bb6c1694f0a25e3295e942dd733c76b5e0ff83aca241` | [dashboard-375-nachher-reload.png](./dashboard-375-nachher-reload.png) | 1326.8 kB<br>`b350bace2672e15fd55ee18bb05566f300a94258f586a4ba035ee1506ffcd6dc` | ✅ DISTINCT |

---

## 2. Vollständige Dateiliste mit exakten SHA-256 Hashes (12 PNGs)

| Dateiname | Stage | Viewport | Ladeweg | Dateigröße | SHA-256 Prüfsumme |
|---|---|---|---|---|---|
| [dashboard-1440-vorher-deeplink.png](./dashboard-1440-vorher-deeplink.png) | `vorher` | 1440px | deeplink | 1365.5 kB (1398270 B) | `14a26af5c9aedf53f8c764c1dd047494a380299f3435b8e2cae0d2e98584b745` |
| [dashboard-1440-vorher-reload.png](./dashboard-1440-vorher-reload.png) | `vorher` | 1440px | reload | 1362.7 kB (1395379 B) | `9f2216ad29d33a4b489debcfb1d20f4eb3ad52319a1def31f0477141b135e228` |
| [dashboard-768-vorher-deeplink.png](./dashboard-768-vorher-deeplink.png) | `vorher` | 768px | deeplink | 1142.1 kB (1169501 B) | `bbabe15e9f3bc9ec7383d2e8871b4fb9ac44f0ecfb54f0832d4779ed7f3005a3` |
| [dashboard-768-vorher-reload.png](./dashboard-768-vorher-reload.png) | `vorher` | 768px | reload | 1142.1 kB (1169501 B) | `bbabe15e9f3bc9ec7383d2e8871b4fb9ac44f0ecfb54f0832d4779ed7f3005a3` |
| [dashboard-375-vorher-deeplink.png](./dashboard-375-vorher-deeplink.png) | `vorher` | 375px | deeplink | 1020.8 kB (1045287 B) | `0c364f5bba93771af666bb6c1694f0a25e3295e942dd733c76b5e0ff83aca241` |
| [dashboard-375-vorher-reload.png](./dashboard-375-vorher-reload.png) | `vorher` | 375px | reload | 1020.8 kB (1045287 B) | `0c364f5bba93771af666bb6c1694f0a25e3295e942dd733c76b5e0ff83aca241` |
| [dashboard-1440-nachher-deeplink.png](./dashboard-1440-nachher-deeplink.png) | `nachher` | 1440px | deeplink | 1672.5 kB (1712645 B) | `508d360b22a76c15207f6fd3454bedb37ddcc957e6000eae5fc93ced871a4b7f` |
| [dashboard-1440-nachher-reload.png](./dashboard-1440-nachher-reload.png) | `nachher` | 1440px | reload | 1821.2 kB (1864923 B) | `74019a2ad996a32592660066dc0e492743161129e757b7f382551f6050420b6a` |
| [dashboard-768-nachher-deeplink.png](./dashboard-768-nachher-deeplink.png) | `nachher` | 768px | deeplink | 1484.7 kB (1520379 B) | `d9ecac523d3e3b76110449d4c989398471b40026ab166d0f84ae1636f626d6dc` |
| [dashboard-768-nachher-reload.png](./dashboard-768-nachher-reload.png) | `nachher` | 768px | reload | 1484.7 kB (1520379 B) | `d9ecac523d3e3b76110449d4c989398471b40026ab166d0f84ae1636f626d6dc` |
| [dashboard-375-nachher-deeplink.png](./dashboard-375-nachher-deeplink.png) | `nachher` | 375px | deeplink | 1326.8 kB (1358636 B) | `b350bace2672e15fd55ee18bb05566f300a94258f586a4ba035ee1506ffcd6dc` |
| [dashboard-375-nachher-reload.png](./dashboard-375-nachher-reload.png) | `nachher` | 375px | reload | 1326.8 kB (1358636 B) | `b350bace2672e15fd55ee18bb05566f300a94258f586a4ba035ee1506ffcd6dc` |

---

## 3. Nachweis 0px Horizontaler Overflow & DOM-Integrität

- **Desktop (1440×900)**: 0px horizontaler Overflow sowohl bei direktem Deep-Link als auch nach `Page.reload`. 12-Spalten-Grid mit den 3 Kern-Karten, ARR-Flächendiagramm (8 Spalten), ARR-Mix (4 Spalten), Funnel (8 Spalten) und Activity-Feed (4 Spalten).
- **Tablet (768×1024)**: 0px horizontaler Overflow. Logisch einspaltig gestapelt in spezifizierter Reihenfolge.
- **Mobile (375×812)**: 0px horizontaler Overflow. Alle Panels mit `min-width: 0`, Tabellenalternativen vollständig lesbar und ohne Clip.
