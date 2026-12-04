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
  kind: 'era' | 'page';
}

const lanePrint = (lane: number, n = 0) =>
  MEMORY_LANES[lane].items.filter((i) => i.kind === 'print')[n]?.src ?? MEMORY_LANES[lane].items[0].src;

export const CHAPTERS: Chapter[] = [
  {
    slug: 'new-jeans', href: '/era/new-jeans/', title: 'New Jeans', date: '2022.07', span: 'July to August 2022',
    tracks: 'Attention · Hype Boy · Cookie · Hurt',
    lead: 'Four tracks, one summer, and a launch site built as a Y2K phone you could poke. The first pair, still raw.',
    font: "'DM Serif Display', serif", color: '#A9B7FF', wear: 0, lane: 0, key: lanePrint(0),
    kind: 'era',
  },
  {
    slug: 'ditto-omg', href: '/era/ditto-omg/', title: 'Ditto & OMG', date: '2022.12', span: 'December 2022 to January 2023',
    tracks: 'Ditto · OMG',
    lead: 'Winter arrives as a desktop: draggable windows, a photo booth, snow on the screen.',
    font: "'Pinyon Script', cursive", color: '#F2C9A0', wear: 0.104, lane: 1, key: lanePrint(1),
    kind: 'era',
  },
  {
    slug: 'get-up', href: '/era/get-up/', title: 'Get Up', date: '2023.07', span: 'July 2023',
    tracks: 'New Jeans · Super Shy · ETA · Cool With You · Get Up · ASAP',
    lead: 'Six tracks, played through a candy-coloured phone, with a scrapbook for the rest.',
    font: "'Leckerli One', cursive", color: '#FF9ACB', wear: 0.25, lane: 2, key: lanePrint(2),
    kind: 'era',
  },
  {
    slug: 'how-sweet', href: '/era/how-sweet/', title: 'How Sweet', date: '2024.05', span: 'April to May 2024',
    tracks: 'Bubble Gum · How Sweet',
    lead: 'Bubble-letter NEWJEANS, a titanium phone and a wall of Miigo stickers.',
    font: "'Rubik Bubbles', sans-serif", color: '#F7EC55', wear: 0.458, lane: 3, key: lanePrint(3),
    kind: 'era',
  },
  {
    slug: 'supernatural', href: '/era/supernatural/', title: 'Supernatural', date: '2024.06', span: 'June 2024',
    tracks: 'Right Now · Supernatural',
    lead: 'A Takashi Murakami collaboration: six chrome televisions, flower worlds, a CRT headline.',
    font: "'Bungee', sans-serif", color: '#6CE38A', wear: 0.479, lane: 4, key: lanePrint(4),
    kind: 'era',
  },
  {
    slug: 'pause', href: '/pause/', title: 'The Pause', date: '2024 / 25', span: 'August 2024 onward',
    tracks: 'A timeline',
    lead: 'The quiet stretch, set down plainly, one dated line at a time. The knee of the jeans is the palest part.',
    font: "'Host Grotesk', sans-serif", color: '#C9CEE0', wear: 0.82, lane: 5, key: lanePrint(5, 1),
    kind: 'page',
  },
  {
    slug: 'summer-2026', href: '/summer-2026/', title: 'Summer 2026', date: '2026.07', span: 'July 2026',
    tracks: 'Ten prints',
    lead: 'A collage from July 2026: film prints, polaroids, a bunny ice-cream cup.',
    font: "'Host Grotesk', sans-serif", color: '#FFC3DF', wear: 1, lane: null, key: lanePrint(5, 3),
    kind: 'page',
  },
  {
    slug: 'archive', href: '/archive/', title: 'Archive', date: '2,668 items', span: '2022 to 2026',
    tracks: 'Every photo and clip',
    lead: 'Every photo and clip from the official feeds, filterable, loaded only when you get here.',
    font: "'Host Grotesk', sans-serif", color: '#A5C4FF', wear: 0.74, lane: null, key: lanePrint(5, 2),
    kind: 'page',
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
