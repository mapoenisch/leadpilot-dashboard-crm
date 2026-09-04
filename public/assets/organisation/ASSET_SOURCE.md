# Asset-Nachweis: Team-Struktur Backdrop

- **Dateiname:** `team-structure-backdrop.webp`
- **Speicherort:** `public/assets/organisation/team-structure-backdrop.webp`
- **Abmessungen:** 1600 × 900 Pixel
- **Dateigröße:** 21.402 Bytes (~20,9 KB; Budget: maximal 320 KB)
- **Erstellungsdatum:** 2026-09-05
- **Quelle:** selbst erstellt (prozedurales Rendering via `scripts/generateTeamBackdrop.py`)
- **Verwendeter Prompt / Spezifikation:**
  > „Dunkle, topografische und technische Netzwerkfläche mit dezenten cyan- (#00D9C6) und orangefarbenen (#FF7A3D) Lichtkanten auf tiefem Schiefergrün (#061613). Keine Texte, keine Zahlen, keine Personen, keine Logos, keine Organigramm-Boxen und keine fachlichen Symbole.“
- **Nutzungszweck & Einbindung:**
  - Rein dekoratives Hintergrundelement hinter den semantischen DOM-Organigrammkarten auf `/organisation/team` (`TeamStructurePage.tsx`).
  - Kennzeichnung im Markup: `alt=""`, `aria-hidden="true"`, `loading="lazy"`, feste Dimensionen `width="1600"` / `height="900"`.
  - **Hinweis:** Rein dekorativ, enthält keine Produktdaten. Bei Bildausfall oder Ladeverzögerung greift ein tokenbasierter CSS-Gradient-Fallback ohne Funktions- oder Informationsverlust.
