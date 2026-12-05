# NewJeans: Down Memory Lane

A fan-made tribute that follows **NewJeans** from July 2022 to July 2026 as one pair of jeans. The denim starts raw indigo and washes out year by year, and every release gets its own pocket: the reconstructed newjeans.kr v1 to v4 sites, the Murakami collaboration, the Summer 2026 collage and a searchable archive.

> **Disclaimer:** Unofficial fan-made tribute for archival and artistic appreciation. Not affiliated with or endorsed by ADOR, HYBE or NewJeans.

See [DESIGN.md](DESIGN.md) for the concept, palette, type, motion language and the legibility math.

## Preview

![Animated walkthrough](docs/preview/preview-walkthrough.gif)

## Routes

| Route | What it is |
|---|---|
| `/` | Hero wordmark, the wardrobe index of thirteen chapters (five side pockets sit between the main eras), five member patches |
| `/era/new-jeans`, `/era/ditto-omg`, `/era/get-up`, `/era/how-sweet`, `/era/supernatural` | One era each: care-tag header, Memory Lane mural pan, the rebuilt era world, next pocket |
| `/pause` | Nov 2024 to Dec 2025, the palest wash |
| `/summer-2026` | Ten July 2026 films and prints |
| `/archive` | 1,007 design assets and 2,668 official feed posts, filterable |
| `404` | "This pocket is empty." |

## Stack

Astro 7 (static) with React islands for the era worlds. GSAP and Lenis share one ticker, OGL draws the twill ground, and `nanostores` hold audio and lightbox state so sound survives page changes. The wear driver is `src/motion/wear.ts`.

```text
src/
  engine/      scroll, reveals, loader, page transition (one GSAP clock)
  motion/      wear driver + twill shader, chrome auto-hide, setup
  layouts/     Base.astro (head, SEO, persisted chrome)
  pages/       index, era/[slug], pause, summer-2026, archive, 404
  components/  Chrome, Loader, SiteFooter, ChapterPage, MemoryLaneBand, LightboxModal
  sections/    ported era worlds, Summer 2026, Pause, Archive
  stores/      audio + lightbox nanostores
  data/        site copy, chapters, lanes, credits, asset indexes
  styles/      tokens, base, fonts, legacy (ported islands)
public/        media, self-hosted woff2 fonts, og.png, favicon, robots.txt
```

## Getting Started

```bash
npm install
npm run dev       # Start the Astro dev server
npm run build     # Type-check (astro check) and build static output to dist/
npm run preview   # Preview the build at http://localhost:4321
```

### Running Tests

```bash
npm run build
npx playwright test --reporter=list
```

## Theme assets
`node scripts/prepare-theme-assets.mjs` rebuilds the sticker/doodle/logo webp, the Latin font subsets (needs the source files in `~/Downloads`) and the release covers and tracklists (public iTunes lookup API). `node scripts/check-contrast.mjs` asserts every chapter's title ink reads on its ground. See DESIGN.md, "Era theming pass", for the palette table, font mapping, assumptions and licence flags.
