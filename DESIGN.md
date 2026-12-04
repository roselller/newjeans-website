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
A generic model asked for "a fan site for a K-pop group" lands on a dark gradient hero, a grid of member cards and neon. Changed: ground is woven twill (shader) instead of a gradient, chrome is a leather patch and care tag, navigation is a wardrobe index of eight chapters instead of a rail, and the long scroll is split into chapter pages.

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
`/` home (hero wordmark, wardrobe index of 8 chapters, five member patches) · `/era/new-jeans`, `/era/ditto-omg`, `/era/get-up`, `/era/how-sweet`, `/era/supernatural` · `/pause` · `/summer-2026` · `/archive` · designed 404 ("This pocket is empty").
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
