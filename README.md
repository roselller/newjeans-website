# NewJeans — "Down Memory Lane"

A fan-made interactive single-page scroll tribute tracing **NewJeans** from their July 2022 debut through 2026. Each discography era inhabits its own design system—typography, palette, interactive devices, audio, and pasted scrapbook artifacts—connected by six continuous panoramic **Memory Lane** scroll bands.

> **Disclaimer:** Unofficial fan-made tribute created for archival and artistic appreciation. Not affiliated with or endorsed by ADOR or HYBE.

---

## Features

- **Right-Side Vertical Discography Shelf** (`<= 960px` collapses into a sticky top horizontal strip): Dark frosted-glass collector's shelf stacking all 16 tracks (`Attention` → `Supernatural`) across 5 release groups with era-specific fonts, pull-out hover/active states, scroll-spy highlighting, and global audio controls.
- **Six Continuous Memory Lane Bands (`TAPE 01` → `TAPE 06`):** CSS `animation-timeline: view()` panoramic mural scroll panning with automatic Motion (`useScroll` + `useTransform`) cross-browser fallback, 144 densely layered foreground dated polaroids, fan sleeves, and era sprites, plus VHS `VT323` on-screen display overlays.
- **Five Era Worlds + Epilogue Chapters:**
  - **Era 1 · New Jeans (Jul–Aug 2022):** `newjeans.kr` v1 sculptural silver 3D phone on pure white, debut-day vertical teasers, Club ID Card Kiosk (25 cards), starry moving-logos gallery, denim blueprint "My Album", and 2022 Phoning Y2K collage + two-tier blue perspective dock.
  - **Era 2 · Ditto & OMG (Dec 2022–Jan 2023):** `newjeans.kr` v2 snowy cabin & bunny desktop, sticker-bombed silver digicam, animated `WINTER COMES` Melody Card, truly draggable macOS windows, and a working drag-and-drop Photo Booth with PNG export.
  - **Era 3 · Get Up (Jul 2023):** `newjeans.kr` v3 starry cloud field + working Candy iPhone (Logo Maker, 6-track Get Rhythm, Phoning Rewards, Summer 2023 Photos), halftone pink official Powerpuff Girls comic, Bunnyland 3D flip cards, and ASAP / bunini scrapbook collage.
  - **Era 4 · How Sweet (Apr–May 2024):** `newjeans.kr` v4 pitch-black rainbow bubble wall + titanium iPhone, Spring 2024 "365" & Miigo clippings, 30-clip Runway choreographer, Record Shop brick wall with 5 member voice key-rings, and live-tiling Wallpaper Wall.
  - **Era 5 · Supernatural (Jun 2024):** Tokyo CRT TV wall & VHS tracklist, Right Now Murakami world with taped Studio Pivote character sheets, Bunnies Camp 2024 Tokyo Dome jumbotron, and `newjeans.jp` bunini showcase.
  - **The Pause (Nov 2024 → Dec 2025):** Plain, dark, neutral factual timeline, softened feed contact sheet, and archived `ador.world` loops.
  - **Summer of NewJeans (2026) & Archive:** Ten July 2026 short films with tucked prints, milestone stats, and a searchable/filterable archive of 1,007 design assets + 2,668 official feed posts with a global keyboard-accessible Lightbox.
- **Accessibility & Motion:** `≥ 44px` touch targets, `prefers-reduced-motion` and `prefers-reduced-transparency` fallbacks, muted inline autoplaying loops, and singleton audio playback.

---

## Project Structure

```text
├── assets-src/              # Original 4-panel panoramic mural source plates
├── public/
│   ├── data/                # Lazy-loaded archive & feed JSON manifests
│   └── media/               # Compiled static images, animated WebPs, audio, fonts & H.264 clips
├── scripts/
│   └── prepare-assets.py    # Reproducible static asset & mural stitching pipeline
├── src/
│   ├── components/          # DiscographyShelf, MemoryLaneBand, ScrapbookArtifact, LightboxModal, AutoVideo
│   ├── context/             # AudioContext (singleton player), LightboxContext
│   ├── data/                # Discography, Memory Lane tapes, timeline, credits, asset indexes
│   ├── sections/            # Intro, Eras 1–5, The Pause, Summer 2026, Archive
│   └── styles/              # Global design tokens, scroll-driven animations & a11y fallbacks
├── tests/
│   └── verify.spec.ts       # Playwright end-to-end desktop, tablet, mobile & reduced-motion suite
└── index.html
```

---

## Getting Started

```bash
npm install
npm run dev       # Start local Vite dev server
npm run build     # Type-check (tsc -b) and build production bundle to dist/
npm run preview   # Preview production build at http://localhost:4173
```

### Running Tests

```bash
npm run build
npx playwright test --reporter=list
```
