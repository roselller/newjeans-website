// All site copy and chapter data in one place. SITE.url is a placeholder until a real domain exists.
import { MEMORY_LANES } from '@/data/lanes';
import { byName } from '@/data/assetIndex';

export const SITE = {
  name: 'NewJeans: Down Memory Lane',
  short: 'Down Memory Lane',
  url: 'https://newjeans-down-memory-lane.example', // PLACEHOLDER: replace with the production URL
  description:
    'A fan-made tribute that follows NewJeans from July 2022 to 2026, one world per release, as a pair of jeans that fades with every year. Not affiliated with ADOR or HYBE.',
  disclaimer: 'Fan-made tribute. Not affiliated with ADOR, HYBE or NewJeans.',
} as const;

export interface Theme {
  ink: string;       // text-safe on the chapter's resting ground (>= 3:1 for display, checked by scripts/check-contrast.mjs)
  fill: string;      // brand fill: sleeves, plates, tag bands (never used for text on the ground)
  accents: string[]; // extra palette steps (from the owner's NJZ fonts sheet; derived ones are marked in DESIGN.md)
  face: string;      // CSS font-family for the h1
  faceFile?: string; // woff2 under /fonts to preload for the h1
  fx?: 'halftone';   // title treatment
  lead?: string;     // font-family for the lead paragraph
  weight?: number;   // title weight (Google Sans titles are set bold)
}

export interface Chapter {
  slug: string;
  href: string;
  title: string;
  date: string;
  span: string;
  tracks: string;
  lead: string;
  font: string;
  color: string; // accent used on dark grounds
  wear: number; // pinned wear value (0 raw → 1 worn)
  lane: number | null; // memory lane band shown above the world
  key: string; // preview image
  kind: 'era' | 'side' | 'page';
  releases: string[]; // iTunes collection ids shown as covers and tracklists
  theme: Theme;
  stickers: string[]; // My Album pieces used as decoration
  doodle?: string;    // My Album doodle used as a faint wallpaper
  parent?: string;    // side pockets sit under a main era
}

const lanePrint = (lane: number, n = 0) =>
  MEMORY_LANES[lane].items.filter((i) => i.kind === 'print')[n]?.src ?? MEMORY_LANES[lane].items[0].src;
const cover = (id: string) => `/media/covers/${id}.webp`;

// Release ids (public iTunes collection ids, see src/data/releases.json)
export const R = {
  ep1: '1635469682', ditto: '1657231957', omg: '1659513441', zero: '1678545730', beYou: '1688797578', zeroJid: '1692987809',
  superShy: '1692686264', getUp: '1695951888', atcy: '1704145215', gods: '1833057824', demon: '6785338023', njwmx: '1719868691',
  howSweet: '1744448415', supernatural: '1750576829',
} as const;

const T = (t: Theme) => t;

export const CHAPTERS: Chapter[] = [
  {
    slug: 'new-jeans', href: '/era/new-jeans/', title: 'New Jeans', date: '2022.07', span: 'July to August 2022',
    tracks: 'Attention · Hype Boy · Cookie · Hurt',
    lead: 'Four tracks, one summer, and a launch site built as a Y2K phone you could poke. The first pair, still raw.',
    font: "'Village', sans-serif", color: '#95E443', wear: 0, lane: 0, key: lanePrint(0), kind: 'era',
    releases: [R.ep1],
    theme: T({ ink: '#95E443', fill: '#0E2E85', accents: ['#28A9E2', '#ED029C', '#4E76FF', '#FFFF00', '#A781F8', '#0AFE2D'],
      face: "'Village', 'Arial Narrow', sans-serif", faceFile: 'village', fx: 'halftone', lead: "'Honey Pocaline', 'Google Sans', sans-serif" }),
    stickers: ['bunny-sticker', 'bunny-sticker-1', 'bunny-sticker-2', '22-sticker', 'ador-chocolate-sticker', 'nj-flower-sticker', 'nwjns-flower-crown-sticker'],
    doodle: 'nwjns-doodle',
  },
  {
    slug: 'ditto-omg', href: '/era/ditto-omg/', title: 'Ditto & OMG', date: '2022.12', span: 'December 2022 to January 2023',
    tracks: 'Ditto · OMG',
    lead: 'Winter arrives as a desktop: draggable windows, a photo booth, snow on the screen.',
    font: "'Pinyon Script', cursive", color: '#F2C9A0', wear: 0.104, lane: 1, key: lanePrint(1), kind: 'era',
    releases: [R.ditto, R.omg],
    theme: T({ ink: '#F2C9A0', fill: '#981324', accents: ['#040404', '#FBF6EC'], face: "'Pinyon Script', cursive", faceFile: 'pinyon-script-400-normal' }),
    stickers: ['ador-chocolate-sticker', 'ador-keys-sticker', 'ador-ball-sticker', 'hyein-and-minji', 'flower-sticker', 'sticker-4'],
    doodle: 'star-doodles',
  },
  {
    slug: 'zero', href: '/era/zero/', title: 'Zero', date: '2023.04', span: 'April to June 2023',
    tracks: 'Zero · Be Who You Are · Zero (J.I.D Remix)',
    lead: 'A Coca-Cola collaboration in three parts: a bright jingle, a turntable and a remix.',
    font: "'Bungee', sans-serif", color: '#FF8A9B', wear: 0.1875, lane: null, key: cover(R.zero), kind: 'side', parent: 'ditto-omg',
    releases: [R.zero, R.beYou, R.zeroJid],
    theme: T({ ink: '#FF8A9B', fill: '#B20A23', accents: ['#C81838', '#F4F1EA', '#084848'], face: "'Bungee', sans-serif", faceFile: 'bungee-400-normal' }),
    stickers: ['sticker-2', 'hanni-sticker-1', 'sticker', 'skateboarding-bunny-sticker', 'newjeans-sticker'],
    doodle: 'doodle-2',
  },
  {
    slug: 'get-up', href: '/era/get-up/', title: 'Get Up', date: '2023.07', span: 'July 2023',
    tracks: 'New Jeans · Super Shy · ETA · Cool With You · Get Up · ASAP',
    lead: 'Six tracks, played through a candy-coloured phone, with a scrapbook for the rest.',
    font: "'Leckerli One', cursive", color: '#FF94B9', wear: 0.25, lane: 2, key: lanePrint(2), kind: 'era',
    releases: [R.getUp, R.superShy],
    theme: T({ ink: '#FF94B9', fill: '#5C448C', accents: ['#68C4EC', '#1C74B3'], face: "'Leckerli One', cursive", faceFile: 'leckerli-one-400-normal' }),
    stickers: ['hanni-sticker', 'cat-doodle', 'nj-flower-sticker', 'sticker-1', 'minji-sticker-1', 'haerin-sticker-b'],
    doodle: 'cat-doodle',
  },
  {
    slug: 'a-time-called-you', href: '/era/a-time-called-you/', title: 'A Time Called You', date: '2023.09', span: 'September 2023',
    tracks: 'Beautiful Restriction',
    lead: 'One song for a Netflix time-slip drama, sung in the dusty brick of its poster.',
    font: "'Charter ITC', serif", color: '#E9A79E', wear: 0.2917, lane: null, key: cover(R.atcy), kind: 'side', parent: 'get-up',
    releases: [R.atcy],
    theme: T({ ink: '#E9A79E', fill: '#843832', accents: ['#BDB7AE', '#8E9497'], face: "'Charter ITC', 'Charis SIL', Georgia, serif", faceFile: 'charter' }),
    stickers: ['sticker-3', 'hyein-sticker-b', 'flower-sticker', 'ador-keys-sticker'],
    doodle: 'flower-doodle',
  },
  {
    slug: 'gods', href: '/era/gods/', title: 'Gods', date: '2023.10', span: 'October 2023',
    tracks: 'Gods',
    lead: 'The theme for the 2023 League of Legends World Championship, drawn in steel and rose.',
    font: "'Bungee', sans-serif", color: '#DF99A1', wear: 0.3125, lane: null, key: cover(R.gods), kind: 'side', parent: 'get-up',
    releases: [R.gods],
    theme: T({ ink: '#DF99A1', fill: '#2A3851', accents: ['#D2D1D6', '#130A16'], face: "'Bungee', sans-serif", faceFile: 'bungee-400-normal' }),
    stickers: ['7-sticker', 'sticker-5', 'danielle-sticker-b', 'star-doodles'],
    doodle: 'star-doodles',
  },
  {
    slug: 'my-demon', href: '/era/my-demon/', title: 'My Demon', date: '2023.11', span: 'November 2023',
    tracks: 'Our Night Is More Beautiful Than Your Day',
    lead: 'A drama soundtrack single, two tracks in warm candlelight tones.',
    font: "'IM Fell English SC', serif", color: '#E1BCB0', wear: 0.3333, lane: null, key: cover(R.demon), kind: 'side', parent: 'get-up',
    releases: [R.demon],
    theme: T({ ink: '#E1BCB0', fill: '#7C5D4C', accents: ['#D19F87', '#050807'], face: "'IM Fell English SC', serif", faceFile: 'im-fell-english-sc-400-normal' }),
    stickers: ['haerin-sticker-b', 'flower-sticker', 'sticker-1-b', 'sticker-b'],
    doodle: 'flower-doodle',
  },
  {
    slug: 'njwmx', href: '/era/njwmx/', title: 'NJWMX', date: '2023.12', span: 'December 2023',
    tracks: 'Twelve remixes of New Jeans and OMG',
    lead: 'The two EPs, taken apart and rebuilt by the producers 250 and FRNK, in a field of green.',
    font: "'Rubik Mono One', sans-serif", color: '#8FE08F', wear: 0.3542, lane: null, key: cover(R.njwmx), kind: 'side', parent: 'get-up',
    releases: [R.njwmx],
    theme: T({ ink: '#8FE08F', fill: '#113F11', accents: ['#F4F1EA'], face: "'Rubik Mono One', sans-serif", faceFile: 'rubik-mono-one-400-normal' }),
    stickers: ['hanni-sticker', 'nwjns-flower-crown-sticker', 'sticker-5', 'haerin-sticker-b'],
    doodle: 'njs-doodle',
  },
  {
    slug: 'how-sweet', href: '/era/how-sweet/', title: 'How Sweet', date: '2024.05', span: 'April to May 2024',
    tracks: 'Bubble Gum · How Sweet',
    lead: 'Bubble-letter NEWJEANS, a titanium phone and a wall of Miigo stickers.',
    font: "'Rubik Bubbles', sans-serif", color: '#F8795A', wear: 0.458, lane: 3, key: lanePrint(3), kind: 'era',
    releases: [R.howSweet],
    theme: T({ ink: '#FFA48E', fill: '#265890', accents: ['#E3765A', '#F26C53', '#F8795A'], face: "'Rubik Bubbles', sans-serif", faceFile: 'rubik-bubbles-400-normal' }),
    stickers: ['hyein-sticker', 'sticker-4', 'dannielle-and-hanni', 'flower-sticker'],
    doodle: 'doodle',
  },
  {
    slug: 'supernatural', href: '/era/supernatural/', title: 'Supernatural', date: '2024.06', span: 'June 2024',
    tracks: 'Right Now · Supernatural',
    lead: 'A Takashi Murakami collaboration: six chrome televisions, flower worlds, a CRT headline.',
    font: "'Bungee', sans-serif", color: '#E7FF79', wear: 0.479, lane: 4, key: lanePrint(4), kind: 'era',
    releases: [R.supernatural],
    theme: T({ ink: '#E7FF79', fill: '#46BCE3', accents: ['#C9E8FA', '#F8D1E3', '#FFFAC6', '#E8EFBB', '#FF5B1E'], face: "'Bungee', sans-serif", faceFile: 'bungee-400-normal' }),
    stickers: ['flower-sticker', 'nj-flower-sticker', 'bunny-sticker-1', 'nwjns-flower-crown-sticker', 'sticker-3'],
    doodle: 'flower-doodle',
  },
  {
    slug: 'pause', href: '/pause/', title: 'The Pause', date: '2024 / 25', span: 'August 2024 onward',
    tracks: 'A timeline',
    lead: 'The quiet stretch, set down plainly, one dated line at a time. The knee of the jeans is the palest part.',
    font: "'Sloop Script', cursive", color: '#C9CEE0', wear: 0.82, lane: 5, key: lanePrint(5, 1), kind: 'page',
    releases: [],
    theme: T({ ink: '#0F1626', fill: '#F4F1EA', accents: ['#6F8DB8'], face: "'Sloop Script', 'Pinyon Script', cursive", faceFile: 'sloop-script', lead: "'Charter ITC', 'Charis SIL', Georgia, serif" }),
    stickers: ['flower-sticker', 'sticker-b', 'ador-keys-sticker'],
    doodle: 'doodle-3',
  },
  {
    slug: 'summer-2026', href: '/summer-2026/', title: 'Summer 2026', date: '2026.07', span: 'July 2026',
    tracks: 'Ten prints',
    lead: 'A collage from July 2026: film prints, polaroids, a bunny ice-cream cup.',
    font: "'Google Sans', sans-serif", color: '#FFC3DF', wear: 1, lane: null, key: lanePrint(5, 3), kind: 'page',
    releases: [],
    theme: T({ ink: '#0F1626', fill: '#F8D1E3', accents: ['#C9E8FA', '#FFFAC6'], face: "'Google Sans', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif", faceFile: 'google-sans-400_700-normal', weight: 700 }),
    stickers: ['sticker-b', 'ador-ball-sticker', 'sticker-1', 'haerin-sticker-b'],
    doodle: 'flower-doodle',
  },
  {
    slug: 'archive', href: '/archive/', title: 'Archive', date: '2,668 items', span: '2022 to 2026',
    tracks: 'Every photo and clip',
    lead: 'Every photo and clip from the official feeds, filterable, loaded only when you get here.',
    font: "'Google Sans', sans-serif", color: '#A5C4FF', wear: 0.74, lane: null, key: lanePrint(5, 2), kind: 'page',
    releases: [],
    theme: T({ ink: '#0F1626', fill: '#C9E8FA', accents: ['#6F8DB8'], face: "'Google Sans', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif", faceFile: 'google-sans-400_700-normal', weight: 700 }),
    stickers: ['sticker-2', 'sticker-4', 'newjeans-sticker'],
    doodle: 'doodle-1',
  },
];

export const bySlug = (slug: string) => CHAPTERS.find((c) => c.slug === slug)!;
export const nextOf = (slug: string) => {
  const i = CHAPTERS.findIndex((c) => c.slug === slug);
  return CHAPTERS[(i + 1) % CHAPTERS.length];
};

export const MEMBERS = [
  { name: 'Minji', src: byName('cookieProfiles', 'MINJI.jpg') },
  { name: 'Hanni', src: byName('cookieProfiles', 'HANNI.jpg') },
  { name: 'Danielle', src: byName('cookieProfiles', 'DANIELLE.jpg') },
  { name: 'Haerin', src: byName('cookieProfiles', 'HAERIN.jpg') },
  { name: 'Hyein', src: byName('cookieProfiles', 'HYEIN.jpg') },
];

// The wordmark: eight letters, eight eras. Optical size/baseline nudges keep one cap-height feel.
export const WORDMARK = [
  { ch: 'N', font: "'DM Serif Display', serif", color: '#A9B7FF', scale: 1, dy: 0, era: '2022 · New Jeans' },
  { ch: 'e', font: "'Pinyon Script', cursive", color: '#FBF6EC', scale: 1.12, dy: 0.04, era: '2022 · Ditto' },
  { ch: 'w', font: "'IM Fell English SC', serif", color: '#F2C9A0', scale: 1.02, dy: 0, era: '2023 · OMG' },
  { ch: 'J', font: "'Leckerli One', cursive", color: '#FF9ACB', scale: 1.04, dy: 0.06, era: '2023 · Get Up' },
  { ch: 'e', font: "'Fredoka', sans-serif", color: '#8ED1F0', scale: 1, dy: 0, era: '2023 · Get Up' },
  { ch: 'a', font: "'Rubik Bubbles', sans-serif", color: '#F7EC55', scale: 1, dy: 0, era: '2024 · How Sweet' },
  { ch: 'n', font: "'Rubik Mono One', sans-serif", color: '#FF4FA3', scale: 0.86, dy: 0, era: '2024 · How Sweet' },
  { ch: 's', font: "'Bungee', sans-serif", color: '#6CE38A', scale: 0.9, dy: 0, era: '2024 · Supernatural' },
];

// wear (0..1) → the date the readout shows: 2022.07 + 48 months
export function wearToDate(w: number) {
  const months = Math.round(Math.max(0, Math.min(1, w)) * 48);
  const y = 2022 + Math.floor((6 + months) / 12);
  const m = ((6 + months) % 12) + 1;
  return `${y}.${String(m).padStart(2, '0')}`;
}
