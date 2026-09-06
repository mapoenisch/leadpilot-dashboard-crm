# Asset-Nachweis: Produkt-Roadmap Backdrop

- **Dateiname:** `roadmap-backdrop.webp`
- **Speicherort:** `public/assets/roadmap/roadmap-backdrop.webp`
- **Abmessungen:** 1600 × 900 Pixel
- **Dateigröße:** 39.202 Bytes (~38,3 KB; Budget: maximal 320 KB)
- **Erstellungsdatum:** 2026-09-06
- **Quelle:** selbst erstellt (prozedurales Rendering)
- **Verwendeter Prompt / Spezifikation:**
  > „Dunkle, topografische und perspektivische Trasse mit geschwungener Cyan- (#00D9C6) und mintfarbener (#7CEFE6) Licht-Route und Meilenstein-Stationen auf tiefem Schiefergrün (#030C0B, #081716). Keine Texte, keine Zahlen, keine Personen, keine Logos, keine UI-Buttons und keine fachlichen Symbole.“
- **Nutzungszweck & Einbindung:**
  - Rein dekoratives, räumliches Hintergrundelement hinter den semantischen DOM-Timeline-Karten auf dem Executive Cockpit (`RoadmapSnapshot.tsx`).
  - Kennzeichnung im Markup: `alt=""`, `aria-hidden="true"`, `loading="lazy"`, feste Dimensionen `width="1600"` / `height="900"`.
  - **Hinweis:** Rein dekorativ, enthält keine Produktdaten. Bei Bildausfall oder Ladeverzögerung greift ein tokenbasierter CSS-Gradient-Fallback ohne Funktions- oder Informationsverlust. Alle echten Versionen, Meilensteine, Status und Beschreibungen liegen als zugängliches DOM darüber.
