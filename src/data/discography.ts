import { byName } from '@/data/assetIndex';

export interface CassetteSpine {
  id: string;
  anchor: string;
  title: string;
  date: string;
  eraId: string;
  bg: string;
  fg: string;
  font: string;
  fontSize?: string;
  icon: string;
}

export interface ReleaseGroup {
  id: string;
  label: string;
  tracks: CassetteSpine[];
}

const ICON_E1 = byName('bunnyIcons', 'Light Stick App Icon');
const ICON_E2 = byName('v2Main', 'icon-melody-card');
const ICON_E3 = byName('v3', 'logo-heart-5');
const ICON_E4 = byName('v4', 'intro-card-icon');
const ICON_E5 = byName('jp4', 'fclogo');

export const DISCOGRAPHY_GROUPS: ReleaseGroup[] = [
  {
    id: 'new-jeans',
    label: 'New Jeans (2022)',
    tracks: [
      {
        id: 'attention',
        anchor: '#s-attention',
        title: 'Attention',
        date: '22.07',
        eraId: 'e1',
        bg: '#2B3BD6',
        fg: '#FFFFFF',
        font: "'Antonio', sans-serif",
        icon: ICON_E1,
      },
      {
        id: 'hypeboy',
        anchor: '#s-hypeboy',
        title: 'Hype Boy',
        date: '22.07',
        eraId: 'e1',
        bg: '#3B4CE2',
        fg: '#FFFFFF',
        font: "'Antonio', sans-serif",
        icon: ICON_E1,
      },
      {
        id: 'cookie',
        anchor: '#s-cookie',
        title: 'Cookie',
        date: '22.08',
        eraId: 'e1',
        bg: '#1E2DA8',
        fg: '#E9FFB0',
        font: "'Antonio', sans-serif",
        icon: ICON_E1,
      },
      {
        id: 'hurt',
        anchor: '#s-hurt',
        title: 'Hurt',
        date: '22.08',
        eraId: 'e1',
        bg: '#5B6AE8',
        fg: '#FFFFFF',
        font: "'DM Serif Display', serif",
        fontSize: '15px',
        icon: ICON_E1,
      },
    ],
  },
  {
    id: 'omg',
    label: 'OMG (2022–2023)',
    tracks: [
      {
        id: 'ditto',
        anchor: '#s-ditto',
        title: 'Ditto',
        date: '22.12',
        eraId: 'e2',
        bg: '#1B2854',
        fg: '#FBF6EC',
        font: "'IM Fell English SC', serif",
        fontSize: '15px',
        icon: ICON_E2,
      },
      {
        id: 'omg',
        anchor: '#s-omg',
        title: 'OMG',
        date: '23.01',
        eraId: 'e2',
        bg: '#B3261E',
        fg: '#FBF6EC',
        font: "'IM Fell English SC', serif",
        fontSize: '15px',
        icon: ICON_E2,
      },
    ],
  },
  {
    id: 'get-up',
    label: 'Get Up (2023)',
    tracks: [
      {
        id: 'newjeans',
        anchor: '#s-newjeans',
        title: 'New Jeans',
        date: '23.07',
        eraId: 'e3',
        bg: '#5DB8F0',
        fg: '#1D1742',
        font: "'Fredoka', sans-serif",
        fontSize: '12px',
        icon: ICON_E3,
      },
      {
        id: 'supershy',
        anchor: '#s-supershy',
        title: 'Super Shy',
        date: '23.07',
        eraId: 'e3',
        bg: '#FF7DBE',
        fg: '#2A1845',
        font: "'Fredoka', sans-serif",
        fontSize: '12px',
        icon: ICON_E3,
      },
      {
        id: 'eta',
        anchor: '#s-eta',
        title: 'ETA',
        date: '23.07',
        eraId: 'e3',
        bg: '#8C6FF7',
        fg: '#FFFFFF',
        font: "'Fredoka', sans-serif",
        fontSize: '13px',
        icon: ICON_E3,
      },
      {
        id: 'coolwithyou',
        anchor: '#s-coolwithyou',
        title: 'Cool With You',
        date: '23.07',
        eraId: 'e3',
        bg: '#75C9C8',
        fg: '#162542',
        font: "'Fredoka', sans-serif",
        fontSize: '10.5px',
        icon: ICON_E3,
      },
      {
        id: 'getup',
        anchor: '#s-getup',
        title: 'Get Up',
        date: '23.07',
        eraId: 'e3',
        bg: '#F4A6D7',
        fg: '#2A2350',
        font: "'Leckerli One', cursive",
        fontSize: '13px',
        icon: ICON_E3,
      },
      {
        id: 'asap',
        anchor: '#s-asap',
        title: 'ASAP',
        date: '23.07',
        eraId: 'e3',
        bg: '#C8B6FF',
        fg: '#241B4B',
        font: "'Fredoka', sans-serif",
        fontSize: '12.5px',
        icon: ICON_E3,
      },
    ],
  },
  {
    id: 'how-sweet',
    label: 'How Sweet (2024)',
    tracks: [
      {
        id: 'bubblegum',
        anchor: '#s-bubblegum',
        title: 'Bubble Gum',
        date: '24.04',
        eraId: 'e4',
        bg: '#F6CE4A',
        fg: '#101012',
        font: "'Rubik Mono One', sans-serif",
        fontSize: '10px',
        icon: ICON_E4,
      },
      {
        id: 'howsweet',
        anchor: '#s-howsweet',
        title: 'How Sweet',
        date: '24.05',
        eraId: 'e4',
        bg: '#FF4FA3',
        fg: '#FFFFFF',
        font: "'Rubik Mono One', sans-serif",
        fontSize: '10.5px',
        icon: ICON_E4,
      },
    ],
  },
  {
    id: 'supernatural',
    label: 'Supernatural (2024)',
    tracks: [
      {
        id: 'rightnow',
        anchor: '#s-rightnow',
        title: 'Right Now',
        date: '24.06',
        eraId: 'e5',
        bg: '#16245C',
        fg: '#6CE38A',
        font: "'DotGothic16', sans-serif",
        fontSize: '13.5px',
        icon: ICON_E5,
      },
      {
        id: 'supernatural',
        anchor: '#s-supernatural',
        title: 'Supernatural',
        date: '24.06',
        eraId: 'e5',
        bg: '#0D1742',
        fg: '#E8EEF8',
        font: "'Bungee', sans-serif",
        fontSize: '10.5px',
        icon: ICON_E5,
      },
    ],
  },
];
