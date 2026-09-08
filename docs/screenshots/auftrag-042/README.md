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
| 1440px | deeplink | [dashboard-1440-vorher-deeplink.png](./dashboard-1440-vorher-deeplink.png) | 1365.5 kB<br>`14a26af5c9aedf53f8c764c1dd047494a380299f3435b8e2cae0d2e98584b745` | [dashboard-1440-nachher-deeplink.png](./dashboard-1440-nachher-deeplink.png) | 1711.6 kB<br>`17aaa5e0a2a29757a62ddfa97f96053b4694f1ca04c93d6949b54c484b024d8e` | ✅ DISTINCT |
| 1440px | reload | [dashboard-1440-vorher-reload.png](./dashboard-1440-vorher-reload.png) | 1362.7 kB<br>`9f2216ad29d33a4b489debcfb1d20f4eb3ad52319a1def31f0477141b135e228` | [dashboard-1440-nachher-reload.png](./dashboard-1440-nachher-reload.png) | 1711.6 kB<br>`677bb6afcaaaf1fa0c98267e04aabe18d4d4f02ec7e2da34a3b3389c89b6a80d` | ✅ DISTINCT |
| 768px | deeplink | [dashboard-768-vorher-deeplink.png](./dashboard-768-vorher-deeplink.png) | 1142.1 kB<br>`bbabe15e9f3bc9ec7383d2e8871b4fb9ac44f0ecfb54f0832d4779ed7f3005a3` | [dashboard-768-nachher-deeplink.png](./dashboard-768-nachher-deeplink.png) | 1417.8 kB<br>`0128e78c1ef0c10d8200719744f99f71bae4e4b1a78c32f1e2a8c55b4b8da3df` | ✅ DISTINCT |
| 768px | reload | [dashboard-768-vorher-reload.png](./dashboard-768-vorher-reload.png) | 1142.1 kB<br>`bbabe15e9f3bc9ec7383d2e8871b4fb9ac44f0ecfb54f0832d4779ed7f3005a3` | [dashboard-768-nachher-reload.png](./dashboard-768-nachher-reload.png) | 1417.8 kB<br>`0128e78c1ef0c10d8200719744f99f71bae4e4b1a78c32f1e2a8c55b4b8da3df` | ✅ DISTINCT |
| 375px | deeplink | [dashboard-375-vorher-deeplink.png](./dashboard-375-vorher-deeplink.png) | 1020.8 kB<br>`0c364f5bba93771af666bb6c1694f0a25e3295e942dd733c76b5e0ff83aca241` | [dashboard-375-nachher-deeplink.png](./dashboard-375-nachher-deeplink.png) | 1267.0 kB<br>`0fcbc746abae37acc604907034efbc7bca2478c574cd2419404bd03aec38761a` | ✅ DISTINCT |
| 375px | reload | [dashboard-375-vorher-reload.png](./dashboard-375-vorher-reload.png) | 1020.8 kB<br>`0c364f5bba93771af666bb6c1694f0a25e3295e942dd733c76b5e0ff83aca241` | [dashboard-375-nachher-reload.png](./dashboard-375-nachher-reload.png) | 1267.0 kB<br>`0fcbc746abae37acc604907034efbc7bca2478c574cd2419404bd03aec38761a` | ✅ DISTINCT |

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
| [dashboard-1440-nachher-deeplink.png](./dashboard-1440-nachher-deeplink.png) | `nachher` | 1440px | deeplink | 1711.6 kB (1752630 B) | `17aaa5e0a2a29757a62ddfa97f96053b4694f1ca04c93d6949b54c484b024d8e` |
| [dashboard-1440-nachher-reload.png](./dashboard-1440-nachher-reload.png) | `nachher` | 1440px | reload | 1711.6 kB (1752636 B) | `677bb6afcaaaf1fa0c98267e04aabe18d4d4f02ec7e2da34a3b3389c89b6a80d` |
| [dashboard-768-nachher-deeplink.png](./dashboard-768-nachher-deeplink.png) | `nachher` | 768px | deeplink | 1417.8 kB (1451830 B) | `0128e78c1ef0c10d8200719744f99f71bae4e4b1a78c32f1e2a8c55b4b8da3df` |
| [dashboard-768-nachher-reload.png](./dashboard-768-nachher-reload.png) | `nachher` | 768px | reload | 1417.8 kB (1451830 B) | `0128e78c1ef0c10d8200719744f99f71bae4e4b1a78c32f1e2a8c55b4b8da3df` |
| [dashboard-375-nachher-deeplink.png](./dashboard-375-nachher-deeplink.png) | `nachher` | 375px | deeplink | 1267.0 kB (1297384 B) | `0fcbc746abae37acc604907034efbc7bca2478c574cd2419404bd03aec38761a` |
| [dashboard-375-nachher-reload.png](./dashboard-375-nachher-reload.png) | `nachher` | 375px | reload | 1267.0 kB (1297384 B) | `0fcbc746abae37acc604907034efbc7bca2478c574cd2419404bd03aec38761a` |

---

## 3. Nachweis 0px Horizontaler Overflow & DOM-Integrität

- **Desktop (1440×900)**: 0px horizontaler Overflow sowohl bei direktem Deep-Link als auch nach `Page.reload`. 12-Spalten-Grid mit den 3 Kern-Karten, ARR-Flächendiagramm (8 Spalten), ARR-Mix (4 Spalten), Funnel (8 Spalten) und Activity-Feed (4 Spalten).
- **Tablet (768×1024)**: 0px horizontaler Overflow. Logisch einspaltig gestapelt in spezifizierter Reihenfolge.
- **Mobile (375×812)**: 0px horizontaler Overflow. Alle Panels mit `min-width: 0`, Tabellenalternativen vollständig lesbar und ohne Clip.
