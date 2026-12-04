import { byName, allUrls } from '@/data/assetIndex';
import { FEED_PICKS, type FeedPick } from '@/data/feedPicks';

export interface LaneItem {
  id: string;
  kind: 'print' | 'sprite' | 'sleeve';
  src: string;
  xPct: number; // horizontal position along the foreground track (0..100%)
  yPct: number; // vertical position inside the sticky band (10..66%)
  width: number;
  rot: number;
  dateStamp?: string;
  caption?: string;
  source?: string;
}

export interface LaneBandData {
  id: string;
  tape: string;
  span: string;
  nextLabel: string;
  nextHref: string;
  tStart: number; // 0..1 continuous mural pan start
  tEnd: number;   // 0..1 continuous mural pan end
  accent: string;
  items: LaneItem[];
}

interface RawMemory {
  id: string;
  kind: 'print' | 'sprite' | 'sleeve';
  src: string;
  width?: number;
  dateStamp?: string;
  caption?: string;
  source?: string;
}

/**
 * Arranges 22-26 memories across 3 organic staggered height tiers (upper, mid, lower)
 * so the Memory Lane tape feels densely populated and lively from edge to edge
 * without hiding the top/bottom VHS OSD overlays.
 */
function weaveLane(prefix: string, raw: RawMemory[]): LaneItem[] {
  const valid = raw.filter((item) => Boolean(item.src));
  const yPattern = [14, 48, 26, 56, 16, 42, 22, 54, 18, 46, 28, 52];
  const rotPattern = [-6, 5, -4, 7, -7, 4, -5, 6, -3, 8, -6, 5];
  const count = Math.max(1, valid.length - 1);

  return valid.map((item, idx) => {
    const baseWidth =
      item.width ??
      (item.kind === 'print'
        ? idx % 3 === 0
          ? 162
          : idx % 3 === 1
            ? 146
            : 154
        : item.kind === 'sleeve'
          ? 144
          : 126);

    // Spread from 2% to 94% with slight organic jitter so nothing looks like a rigid grid
    const linearX = 2 + (idx / count) * 91;
    const jitterX = idx % 2 === 0 ? -0.7 : 0.8;
    const xPct = Number(Math.max(1.5, Math.min(94.5, linearX + jitterX)).toFixed(2));
    const yPct = yPattern[idx % yPattern.length] + (idx % 4 === 0 ? 2 : -1);
    const rot = rotPattern[idx % rotPattern.length];

    return {
      id: `${prefix}-${item.id}-${idx}`,
      kind: item.kind,
      src: item.src,
      xPct,
      yPct,
      width: baseWidth,
      rot,
      dateStamp: item.dateStamp,
      caption: item.caption,
      source: item.source,
    };
  });
}

function printsFrom(picks: FeedPick[], limit = picks.length): RawMemory[] {
  return picks.slice(0, limit).map((p) => ({
    id: p.key,
    kind: 'print',
    src: p.src,
    dateStamp: p.stamp,
    caption: `${p.acct} · ${p.date}`,
    source: p.acct,
  }));
}

function interleave(prints: RawMemory[], accents: RawMemory[]): RawMemory[] {
  const out: RawMemory[] = [];
  const total = prints.length + accents.length;
  let pi = 0;
  let ai = 0;
  for (let i = 0; i < total; i++) {
    // Sprinkle an accent sprite/sleeve every ~2 prints
    if (ai < accents.length && (i % 3 === 0 || pi >= prints.length)) {
      out.push(accents[ai++]);
    } else if (pi < prints.length) {
      out.push(prints[pi++]);
    }
  }
  return out;
}

const igHype = allUrls('igHypeBoy');
const lfGetUp = allUrls('lfGetUp');
const lkPpg1 = allUrls('lkPpg1');
const lkPpg2 = allUrls('lkPpg2');
const lkMurakami = allUrls('lkMurakami');
const v1c3Doodles = allUrls('v1c3', (n) => n.startsWith('--'));
const lkMiigo = allUrls('lkMiigo');
const v2PbNewJeans = allUrls('v2PbNewJeans');
const v2PbNudake = allUrls('v2PbNudake');
const pressRoom = allUrls('pressRoom');
const orkr24Sg = allUrls('orkr24Sg');
const orkr24Bc = allUrls('orkr24Bc');
const wowow = allUrls('wowow');
const cookieProfiles = allUrls('cookieProfiles');

export const MEMORY_LANES: LaneBandData[] = [
  {
    id: 'lane-1',
    tape: 'TAPE 01',
    span: '2022.07 → 2022.08',
    nextLabel: 'NEW JEANS',
    nextHref: '/era/new-jeans/',
    tStart: 0.0,
    tEnd: 0.17,
    accent: '#8FA3FF',
    items: weaveLane(
      'l1',
      interleave(printsFrom(FEED_PICKS.e1, 15), [
        { id: 'v1-title', kind: 'sprite', src: byName('v1', 'title.png'), width: 170, caption: 'newjeans.kr v1 title mark', source: 'newjeans.kr (v1)' },
        { id: 'sl-hype1', kind: 'sleeve', src: igHype[0], caption: 'Hype Boy fan sleeve study', source: '@hwgyousun' },
        { id: 'v1-phoning', kind: 'sprite', src: byName('v1', 'phoning-icon.png'), width: 112, caption: '2022 Phoning heart icon', source: 'newjeans.kr (v1)' },
        { id: 'cp-minji', kind: 'print', src: cookieProfiles[0], dateStamp: "'22 08 01", caption: 'Cookie Profile — Debut Era', source: 'ADOR' },
        { id: 'v1-kiosk', kind: 'sprite', src: byName('v1', 'id-card-icon.png'), width: 110, caption: 'Club ID Kiosk sprite', source: 'newjeans.kr (v1)' },
        { id: 'v1-meta', kind: 'print', src: byName('v1', 'meta-card.jpg'), dateStamp: "'22 07 22", caption: 'newjeans.kr v1 pixel banner', source: 'newjeans.kr (v1)' },
        { id: 'dump-3', kind: 'sprite', src: byName('hooyounghoo', 'NJ-logo-dump-03.png'), width: 144, caption: 'Debut era logo study', source: 'hooyounghoo.com' },
        { id: 'cp-hanni', kind: 'print', src: cookieProfiles[1], dateStamp: "'22 08 01", caption: 'Cookie Profile — Debut Era', source: 'ADOR' },
        { id: 'v1-shop', kind: 'sprite', src: byName('v1', 'shop-icon.png'), width: 118, caption: 'Hype Boy skater bunny', source: 'newjeans.kr (v1)' },
      ]),
    ),
  },
  {
    id: 'lane-2',
    tape: 'TAPE 02',
    span: '2022.09 → 2022.12',
    nextLabel: 'DITTO & OMG',
    nextHref: '/era/ditto-omg/',
    tStart: 0.17,
    tEnd: 0.34,
    accent: '#F2C9A0',
    items: weaveLane(
      'l2',
      interleave(printsFrom(FEED_PICKS.e2, 14), [
        { id: 'melody', kind: 'sprite', src: byName('v2Main', 'icon-melody-card.gif'), width: 118, caption: 'Ditto Melody Card desktop icon', source: 'newjeans.kr (v2)' },
        { id: 'wlogo1', kind: 'sprite', src: byName('hooyounghoo', 'NJ-winter-logo-01.png'), width: 152, caption: 'Winter emblem study', source: 'hooyounghoo.com' },
        { id: 'sg-pr1', kind: 'print', src: pressRoom[0], dateStamp: "'22 12", caption: '2023 Season’s Greetings Room 722', source: 'press-room.kr' },
        { id: 'doorhanger', kind: 'sprite', src: byName('nayeon', 'nj_sg_doorhanger.gif'), width: 124, caption: 'Room 722 door hanger', source: 'nayeon-kim.com' },
        { id: 'pb-st1', kind: 'sprite', src: v2PbNewJeans[0], width: 108, caption: 'OMG Photo Booth sticker', source: 'newjeans.kr (v2)' },
        { id: 'digicam', kind: 'sprite', src: byName('v2Main', 'icon-photo-booth.png'), width: 128, caption: 'Sticker-bombed Photo Booth camera', source: 'newjeans.kr (v2)' },
        { id: 'sg-pr2', kind: 'print', src: pressRoom[2], dateStamp: "'23 01", caption: '2023 Season’s Greetings editorial', source: 'press-room.kr' },
        { id: 'wlogo-anim', kind: 'sprite', src: byName('hooyounghoo', 'NJ-winter-logo-1.gif'), width: 138, caption: 'Animated winter mark', source: 'hooyounghoo.com' },
        { id: 'nudake', kind: 'sprite', src: v2PbNudake[0], width: 102, caption: 'NUDAKE winter bunny sticker', source: 'newjeans.kr (v2)' },
        { id: 'keyring', kind: 'sprite', src: byName('nayeon', 'nj_sg_keyring.gif'), width: 116, caption: 'Room 722 key tag', source: 'nayeon-kim.com' },
      ]),
    ),
  },
  {
    id: 'lane-3',
    tape: 'TAPE 03',
    span: '2023.01 → 2023.07',
    nextLabel: 'GET UP',
    nextHref: '/era/get-up/',
    tStart: 0.34,
    tEnd: 0.51,
    accent: '#FF9ACB',
    items: weaveLane(
      'l3',
      interleave(printsFrom(FEED_PICKS.e3, 16), [
        { id: 'getup-logo', kind: 'sprite', src: byName('v3', 'logo-get-up.png'), width: 174, caption: 'Get Up EP logo', source: 'newjeans.kr (v3)' },
        { id: 'jelly1', kind: 'sprite', src: lfGetUp.find((u) => u.includes('jelly-01')) || lfGetUp[0], width: 112, caption: 'Get Up jelly sprite', source: 'LINE FRIENDS' },
        { id: 'ppg1', kind: 'sprite', src: lkPpg1[0], width: 124, caption: 'Official Powerpuff Girls sticker', source: 'LINE & Kakao (PPG V.1)' },
        { id: 'jp3-heart', kind: 'sprite', src: byName('jp3', 'logo.png'), width: 168, caption: 'Get Up heart-cutout wordmark', source: 'newjeans.jp' },
        { id: 'bl-bunny', kind: 'sprite', src: byName('bunnyland', 'bunny.png'), width: 110, caption: 'Spotify Bunnyland 3D bunny', source: 'bunnyland.kr' },
        { id: 'ppg2', kind: 'sprite', src: lkPpg2[2] || lkPpg1[4], width: 120, caption: 'Official PPG V.2 sticker', source: 'LINE & Kakao (PPG V.2)' },
        { id: 'heart5', kind: 'sprite', src: byName('v3', 'logo-heart-5.png'), width: 118, caption: 'Candy heart logo asset', source: 'newjeans.kr (v3)' },
        { id: 'jelly3', kind: 'sprite', src: lfGetUp.find((u) => u.includes('jelly-03')) || lfGetUp[2], width: 108, caption: 'Get Up jelly sprite', source: 'LINE FRIENDS' },
      ]),
    ),
  },
  {
    id: 'lane-4',
    tape: 'TAPE 04',
    span: '2023.08 → 2024.04',
    nextLabel: 'HOW SWEET',
    nextHref: '/era/how-sweet/',
    tStart: 0.51,
    tEnd: 0.68,
    accent: '#F7EC55',
    items: weaveLane(
      'l4',
      interleave(printsFrom(FEED_PICKS.e4, 14), [
        { id: 'v1c3-1', kind: 'sleeve', src: v1c3Doodles[0], width: 154, caption: 'How Sweet cyber-doodle poster', source: 'v1c3v1c3v1c3.gmbh' },
        { id: 'miigo1', kind: 'sprite', src: lkMiigo[0], width: 124, caption: 'Miigo illustration', source: 'Miigo (@miigoring)' },
        { id: 'sg24-1', kind: 'print', src: orkr24Sg[0], dateStamp: "'24 01", caption: '2024 Season’s Greetings 365', source: 'o-r-k-r.kr' },
        { id: 'bgum-logo', kind: 'sleeve', src: allUrls('igHaanbink')[0], width: 158, caption: 'Bubble Gum custom logotype', source: '@haanbink' },
        { id: 'cyber-nj', kind: 'sprite', src: byName('shop2', 'NJ_LOGO_x320.png'), width: 162, caption: 'Geometric NewJeans wordmark', source: 'shop.newjeans-official.us' },
        { id: 'sg24-2', kind: 'print', src: orkr24Sg[2], dateStamp: "'24 02", caption: '2024 Season’s Greetings 365', source: 'o-r-k-r.kr' },
        { id: 'v1c3-2', kind: 'sleeve', src: v1c3Doodles[2] || v1c3Doodles[1], width: 150, caption: 'How Sweet street graphic', source: 'v1c3v1c3v1c3.gmbh' },
        { id: 'miigo2', kind: 'sprite', src: lkMiigo[3] || lkMiigo[1], width: 122, caption: 'Miigo character sticker', source: 'Miigo (@miigoring)' },
        { id: 'jp2-puffy', kind: 'sprite', src: byName('jp2', 'logo.png'), width: 164, caption: 'Puffy outlined NewJeans wordmark', source: 'newjeans.jp' },
        { id: 'sg24-3', kind: 'print', src: orkr24Sg[4], dateStamp: "'24 03", caption: '2024 Season’s Greetings 365', source: 'o-r-k-r.kr' },
      ]),
    ),
  },
  {
    id: 'lane-5',
    tape: 'TAPE 05',
    span: '2024.05 → 2024.06',
    nextLabel: 'SUPERNATURAL',
    nextHref: '/era/supernatural/',
    tStart: 0.68,
    tEnd: 0.84,
    accent: '#6CE38A',
    items: weaveLane(
      'l5',
      interleave(printsFrom(FEED_PICKS.e5, 14), [
        { id: 'mura1', kind: 'sprite', src: lkMurakami[0], width: 122, caption: 'Murakami flower sticker', source: 'LINE & Kakao (Murakami)' },
        { id: 'bc-banner', kind: 'sleeve', src: orkr24Bc[0], width: 154, caption: 'Bunnies Camp 2024 Tokyo banner', source: 'o-r-k-r.kr' },
        { id: 'jp4-fc', kind: 'sprite', src: byName('jp4', 'fclogo.png'), width: 156, caption: 'Japan Official Fanclub emblem', source: 'newjeans.jp' },
        { id: 'rn-anim1', kind: 'sleeve', src: byName('pivote', '2024_newjeans_RIGHTNOW_01.gif'), width: 162, caption: 'Right Now animation frame 01', source: 'studiopivote.com' },
        { id: 'wowow1', kind: 'print', src: wowow[0], dateStamp: "'24 06 26", caption: 'Bunnies Camp Tokyo Dome — WOWOW', source: 'WOWOW Japan' },
        { id: 'mura4', kind: 'sprite', src: lkMurakami[4], width: 120, caption: 'Murakami character sticker', source: 'LINE & Kakao (Murakami)' },
        { id: 'jp2-club', kind: 'sprite', src: byName('jp2', 'fclogo_color.png'), width: 126, caption: 'Bunnies Club collector sticker', source: 'newjeans.jp' },
        { id: 'rn-anim3', kind: 'sleeve', src: byName('pivote', '2024_newjeans_RIGHTNOW_03.gif'), width: 158, caption: 'Right Now animation frame 03', source: 'studiopivote.com' },
        { id: 'wowow2', kind: 'print', src: wowow[2] || wowow[1], dateStamp: "'24 06 27", caption: 'Tokyo Dome Night 2 — WOWOW', source: 'WOWOW Japan' },
        { id: 'mura8', kind: 'sprite', src: lkMurakami[8] || lkMurakami[2], width: 118, caption: 'Murakami collab sticker', source: 'LINE & Kakao (Murakami)' },
      ]),
    ),
  },
  {
    id: 'lane-6',
    tape: 'TAPE 06',
    span: '2024.07 → 2026',
    nextLabel: 'THE PAUSE',
    nextHref: '/pause/',
    tStart: 0.84,
    tEnd: 1.0,
    accent: '#C9CEE0',
    items: weaveLane(
      'l6',
      interleave(
        [...printsFrom(FEED_PICKS.pause, 10), ...printsFrom(FEED_PICKS.y2026, 10)],
        [
          { id: 'pink-cloud', kind: 'sprite', src: byName('nayeon', 'pinkbunny_cloud.gif'), width: 162, caption: 'Pink bunny cloud animation', source: 'nayeon-kim.com' },
          { id: 'cp1', kind: 'print', src: cookieProfiles[0], dateStamp: "'22 → '26", caption: 'From summer 2022 to summer 2026', source: 'ADOR' },
          { id: 'blue-cloud', kind: 'sprite', src: byName('nayeon', 'bunny_cloud.gif'), width: 158, caption: 'Bunny cloud study', source: 'nayeon-kim.com' },
          { id: 'cp2', kind: 'print', src: cookieProfiles[2], dateStamp: "'22 → '26", caption: 'Memories down the lane', source: 'ADOR' },
        ],
      ),
    ),
  },
];
