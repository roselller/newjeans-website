# DESIGN.md: NewJeans, Down Memory Lane

A fan-made tribute (not affiliated with ADOR or HYBE). This file records the decisions behind the redesign so later passes stay consistent.

## Brief
- Subject: NewJeans, July 2022 to July 2026. Audience: fans and curious visitors. Job: let people walk through every release world (the reconstructed newjeans.kr v1 to v4 sites, the Murakami collaboration, the Summer 2026 collage, a 2,668 item archive) without a 52,000 px scroll.
- Assets: all media in `public/media` (official feeds and site builds, credited in the footer). Placeholder: `SITE.url` in `src/data/site.ts` is not a real domain.

## Concept Card
- **Idea:** NewJeans, worn in over four years. The page is a pair of jeans whose denim fades as the story goes on.
- **Metaphor:** a well loved pair of jeans: raw indigo, contrast stitching, woven care tags, a leather patch, a hem.
- **Anchor:** the name. Jeans are the everyday garment that gets better with wear, and denim fades the way memory does. (No claim about what ADOR said is made anywhere in the copy.)
- **Signature:** the **wear driver** (`src/motion/wear.ts`). One variable, `wear` (0 = July 2022, raw indigo, to 1 = July 2026, washed out), drives the twill shader, the page ground, the ink flip, the stitch progress line and the corner readout. Pages and sections pin it with `data-wear`. Page transitions are a stitch wipe: a raw panel with contrast thread on its edge.
- **Emotion:** the first three seconds feel like opening a drawer and finding the jeans you wore that summer.
- **Motion verb:** *stitch and settle*. Lines sew in dashes, labels roll, fabric settles with an expo ease. Nothing bounces hard.
- **Screenshot:** the home hero: the eight era faces of the wordmark on raw twill, one orange thread beneath it.
- **Idle state:** the wordmark letters sway on slow, offset phases and the shader's worn patches drift (20 fps, paused when hidden, off under reduced motion).

## Genericness test
A generic model asked for "a fan site for a K-pop group" lands on a dark gradient hero, a grid of member cards and neon. Changed: ground is woven twill (shader) instead of a gradient, chrome is a leather patch and care tag, navigation is a wardrobe index of thirteen chapters (eight main, five side pockets) instead of a rail, and the long scroll is split into chapter pages.

## Palette
| Role | Value |
|---|---|
| ground, raw (wear 0) | `#16213D` |
| ground, worn (wear 1) | `#BCCBE0` (stops at 0.4 `#2F4A7C`, 0.7 `#6F8DB8`) |
| ink on dark | `#F2F4F8`, muted `#DCE3F1` |
| ink on light | `#0F1626`, muted `#141D35` |
| accent (thread) | `#E8A13A`, the only accent: stitches, focus, progress |
| curtain / patch | `#0B1222` / `#0F1626` |
| care tag | `#F4F1EA` with `#141A2C` type |

Legibility math: relative luminance of the ground crosses the dead zone (about 0.16 to 0.21, where neither ink reaches 4.5:1) between wear 0.56 and 0.64. Resting wear values avoid that band (home 0 / 0.25 / 0.5 / 1, chapters 0 to 0.48 and 0.74 to 1) and the ink flips at 0.60, so only mid tween frames pass through it. Fixed corner chips are solid patch colour, so they never depend on the ground.

## Type
- Labels, tags, headings: **Antonio** (condensed caps, the woven tag voice).
- Body and UI: **Host Grotesk** (variable woff2), system fallbacks for Hangul (Apple SD Gothic Neo, Malgun Gothic).
- Era faces (self-hosted woff2, loaded only where used): DM Serif Display, Pinyon Script, IM Fell English, Leckerli One, Fredoka, Rubik Bubbles, Rubik Mono One, Bungee, VT323, DotGothic16, Press Start 2P, Permanent Marker, Caveat, Syne, Silkscreen, Zen Maru Gothic. The wordmark uses eight of them, one per letter, with per-letter size and baseline nudges.
- SF Pro `.otf` and Noto Sans KR `.otf` (3 MB) were removed.

## Grid, shape, motion
- Fluid scale and spacing unit in `src/styles/tokens.css`. Radius 2 px for labels and tags, none for fabric, round only for rivets (count badge, dots).
- One ease family: expo out (`--ease-out`) for entrances and hovers, expo in-out for transitions. 0.4 to 0.9 s.
- Primary targets answer in the motion verb: buttons flood with thread and roll their label, rows draw a dashed underline and roll the title, the patch tips like a hanging label. Utility links change underline style.
- Clock: GSAP ticker drives Lenis, ScrollTrigger, the shader and the chrome. Era components still use `motion/react` springs for their own local interactions; that is a recorded deviation from the one-clock rule.

## Information architecture
`/` home (hero wordmark, wardrobe index of 13 chapters, five member patches) · main eras `/era/new-jeans`, `/era/ditto-omg`, `/era/get-up`, `/era/how-sweet`, `/era/supernatural` · side pockets `/era/zero` (Coca-Cola), `/era/a-time-called-you`, `/era/gods`, `/era/my-demon`, `/era/njwmx`, sewn in chronologically between the eras · `/pause` · `/summer-2026` · `/archive` · designed 404 ("This pocket is empty").
Chrome: leather patch (home), "Wardrobe" menu (full screen dialog), readout chip (date and wash), sound toggle. The chrome steps aside while scrolling down so it never covers content.

## Composition plan
```
HOME
 hero      [patch]                       [Wardrobe 8]     full bleed, wordmark across the width, thread, row of sub / lead / CTAs
 wardrobe  THE WARDROBE ............ note                 index list: 8 rows (no. / title in era face / date / tracks / arrow), pointer preview
 members   FIVE NAMES ON ONE LABEL                         five patches sewn on at staggered heights
 footer    FOUR YEARS, ONE PAIR.   chapter links, credits, disclaimer

CHAPTER
 head      chapter no / TITLE in era face / lead      care tag (rotated)
 lane      Memory Lane mural pan (pinned, 1250 px)
 hem       two rows of contrast stitching
 world     the era's rebuilt site
 next      NEXT POCKET: title in next era face
```

## Architecture notes
- Astro 7 static output, React islands (`client:load`, server rendered, so the content is in the HTML) for the era worlds; GSAP, Lenis and OGL for the engine; `nanostores` for audio and lightbox state so every island shares one player and audio survives navigation.
- Page `<h1>`, lead copy and landmarks live in `.astro` files.
- Failsafe: if the engine has not booted after 2.2 s (slow phones), `html.no-reveal` hides the loader and skips reveals so the page is never blank.
- Reduced motion: native scroll, no GL (CSS twill + flat ground), no reveals, no loader theatrics, content fully visible.

## Era theming pass (palette, fonts, covers, stickers)
Source of truth: the owner's "NJZ FONTS" sheet (hex per era) plus the font files they supplied. Every chapter now carries a `theme` in `src/data/site.ts`.

**Two-colour rule.** A brand hex is split into `ink` (text-safe on that chapter's resting ground, at least 3:1 for display type, asserted by `node scripts/check-contrast.mjs`) and `fill` (sleeve backing, plates, swatches; never text on the ground). Example: Ditto `#981324` is 1.6:1 on the ground, so it is a fill and the title ink is `#F2C9A0`.

| Chapter | Fill (from sheet) | Accents (from sheet) | Title face |
|---|---|---|---|
| New Jeans (Debut / NWJNS / Phoning) | `#0E2E85` | `#28A9E2` `#ED029C` `#4E76FF` `#FFFF00` `#A781F8` `#0AFE2D`, ink `#95E443` (Debut) | Village, halftone mask; lead in Honey Pocaline; Amador for serif headings; Alagard for the pixel UI; Fairfax Italic for the small italic line |
| Ditto & OMG | `#981324` | `#040404` | Pinyon Script |
| Zero (Coca-Cola) | `#B20A23` | `#C81838`, `#084848` (derived from the cover) | Bungee |
| Get Up | `#5C448C` | `#68C4EC` `#1C74B3`, ink `#FF94B9` | Leckerli One |
| A Time Called You | `#843832` (derived from the cover) | `#BDB7AE` `#8E9497` (derived) | ITC Charter |
| Gods | `#2A3851` (derived from the cover) | `#D2D1D6` `#130A16` (derived), ink `#DF99A1` (derived) | Bungee |
| My Demon | `#7C5D4C` (derived from the cover) | `#D19F87` `#050807` (derived), ink `#E1BCB0` (derived) | IM Fell English SC |
| NJWMX | `#113F11` | ink `#8FE08F` (lightened for contrast) | Rubik Mono One |
| How Sweet | `#265890` | `#E3765A` `#F26C53` `#F8795A`, ink `#FFA48E` | Rubik Bubbles |
| Supernatural | `#46BCE3` (B. Camp KR) | `#C9E8FA` `#F8D1E3` `#FFFAC6` `#E8EFBB` (bunini cafe), `#FF5B1E` (B. Camp JP), ink `#E7FF79` (B. Camp KR) | Bungee |
| The Pause | `#F4F1EA` | none | Sloop Script, lead in ITC Charter |

**Assumptions to confirm.** (1) The sheet gave Honey Pocaline, Village and Amador to the 2022 era together, so all three live on the New Jeans chapter. (2) Alagard and Fairfax Italic are the Debut specimen; they style the Y2K phone UI. (3) Sloop Script and ITC Charter come from the 2025 Season's Greetings art, so they style The Pause; Neue Haas Grotesk and Adobe Caslon were not supplied and Host Grotesk stands in. (4) Colours marked "derived" were sampled from the cover art, not taken from the sheet. (5) The B. Camp and bunini cafe hexes appear as the Supernatural palette and in its dye-lot swatches; no copy about those events was written.

**Licences.** Amador, Sloop Script and ITC Charter came from OnlineWebFonts, which sells commercial licences for some of its files. Confirm the licence covers web embedding before deploy. Faces are Latin subsets (2 to 18 KB each); fallbacks are Charis SIL/Georgia (Charter), DM Serif Display (Amador), Press Start 2P (Alagard).

**Covers and tracklists.** `scripts/prepare-theme-assets.mjs` pulls the 14 releases, covers (640 and 1200 px webp) and tracklists from Apple's public iTunes lookup API (Spotify's artist page is JavaScript-rendered and its API needs a key). Track and release links go to Apple Music. Spotify links are search links plus the artist page, because album ids are not available without an API key. Cover art belongs to the rights holders.

**Stickers.** `_My Album_` stickers, doodles and logos are trimmed to alpha webp in `public/media/album`. They are decorative only (`aria-hidden`, `alt=""`, `pointer-events: none`): a collage in each chapter header, a sticker layer drifting between the mural and the prints in every Memory Lane band, and a handful on the home hero.

**Text fitting.** Titles size from their container (`cqi`) using a per-face em-width, subtract the room taken by the cover sleeves, balance across two lines only when the title is longer than 13 characters, and are capped by viewport height. `text-wrap: balance` and `overflow-wrap: anywhere` cover the rest. Checked at 360, 390, 768, 1024 and 1440 px.

**Photo archive.** The fan-run NewJeans Photo Archive is linked from the Archive page and the credits. Nothing is copied from it.

## Immersion pass (wallpaper, collage, conveyors, logo roll, dates, videos)
- **Font roles.** Era faces for era words; `--f-era-label` only where the face stays legible as small caps (Village, Bungee, Charter, IM Fell, Rubik Mono, Alagard, Amador). General copy and anything without an era face is **Google Sans** (`/fonts/google-sans-400_700-normal.woff2`, from the Google Fonts CSS API under the OFL). Track and release titles use `--f-era` in mixed case so they never clip.
- **Wallpaper** (`Wallpaper.tsx`): a lazy `<img>` pinned to the viewport on desktop (`position: fixed` inside a `clip-path: inset(0)` section), so each section is a window onto one photo. Replaces flat colour fields and the one-card-per-photo layout.
- **Collage** (`Collage.tsx`): pinboard using each photo's real aspect ratio from `imageDims.json` (`scripts/image-dims.mjs`); frames `print`, `poster`, `tape`; dated captions.
- **Conveyor** (`Conveyor.tsx`): two identical sticker sets on a CSS marquee, paused offscreen by IntersectionObserver, `aria-hidden`, `pointer-events: none`. Sets live in `stickerSets.ts`.
- **Logo roll** (home hero + wordmark): GSAP timeline cycles every NewJeans logo already in the repo; paused offscreen; static under reduced motion.
- **Dates.** `spans.ts` gives each chapter a date span; `photosBetween(slug)` places feed photos, lanes and side-pocket prints strictly inside it. `scripts/check-dates.mjs` fails the build otherwise (173 items pass).
- **Videos.** `videos.ts` maps track names to official MV ids, each confirmed through YouTube oEmbed (`author_name` HYBE LABELS, NewJeans or League of Legends). Tracklists show Watch (click-to-load `youtube-nocookie` iframe, no request before the click), Apple Music, YouTube Music (watch link where an id is verified, search otherwise) and Spotify search. No Spotify API is used.
- **Probes.** `check-clipping`, `check-overlap`, `check-lane-overlap`, `check-dates`, `check-contrast` all pass on the production build.

### Assumptions to confirm
- Sticker sets are matched to eras by look (Powerpuff to Get Up, Murakami flower to Supernatural); no source file records their origin dates.
- Feed photos are placed by the date in their file name; member selfies without a date are not used as dated prints.
- Ditto uses the side A video, OMG the performance ver., Get Up the side B video; Zero is from the NewJeans channel.
- Beautiful Restriction, My Demon and NJWMX have no confirmed official video id, so they link to a YouTube Music search.
