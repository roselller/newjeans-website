import React from 'react';
import { motion } from 'motion/react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { byName } from '@/data/assetIndex';
import { useAudio } from '@/context/AudioContext';
import { useLightbox } from '@/context/LightboxContext';
import { ScrapbookArtifact } from '@/components/ScrapbookArtifact';
import styles from './IntroSection.module.css';

const LETTERS = [
  { ch: 'N', font: "'DM Serif Display', serif", color: '#8FA3FF', era: '2022 · New Jeans' },
  { ch: 'e', font: "'Pinyon Script', cursive", color: '#FBF6EC', era: '2022–23 · Ditto' },
  { ch: 'w', font: "'IM Fell English SC', serif", color: '#F2C9A0', era: '2023 · OMG' },
  { ch: 'J', font: "'Leckerli One', cursive", color: '#FF9ACB', era: '2023 · Get Up' },
  { ch: 'e', font: "'Fredoka', sans-serif", color: '#8ED1F0', era: '2023 · Get Up' },
  { ch: 'a', font: "'Rubik Bubbles', sans-serif", color: '#F7EC55', era: '2024 · How Sweet' },
  { ch: 'n', font: "'Rubik Mono One', sans-serif", color: '#FF4FA3', era: '2024 · How Sweet' },
  { ch: 's', font: "'Bungee', sans-serif", color: '#6CE38A', era: '2024 · Supernatural' },
];

const ERA_LINKS = [
  { href: '#e1', title: 'New Jeans', year: '2022.07', font: "'DM Serif Display', serif", color: '#8FA3FF' },
  { href: '#e2', title: 'Ditto & OMG', year: '2022.12', font: "'Pinyon Script', cursive", color: '#F2C9A0' },
  { href: '#e3', title: 'Get Up', year: '2023.07', font: "'Leckerli One', cursive", color: '#FF9ACB' },
  { href: '#e4', title: 'How Sweet', year: '2024.05', font: "'Rubik Bubbles', sans-serif", color: '#F7EC55' },
  { href: '#e5', title: 'Supernatural', year: '2024.06', font: "'Bungee', sans-serif", color: '#6CE38A' },
  { href: '#pause', title: 'The Pause', year: '2024–25', font: 'var(--font-ui)', color: '#C9CEE0' },
  { href: '#y2026', title: 'Summer 2026', year: '2026.07', font: 'var(--font-ui)', color: '#FFC3DF' },
  { href: '#archive', title: 'Archive', year: '2,668+', font: 'var(--font-ui)', color: '#A5C4FF' },
];

const MEMBERS = [
  { name: 'Minji', src: byName('cookieProfiles', 'MINJI.jpg'), rot: -5 },
  { name: 'Hanni', src: byName('cookieProfiles', 'HANNI.jpg'), rot: 3 },
  { name: 'Danielle', src: byName('cookieProfiles', 'DANIELLE.jpg'), rot: -2 },
  { name: 'Haerin', src: byName('cookieProfiles', 'HAERIN.jpg'), rot: 4 },
  { name: 'Hyein', src: byName('cookieProfiles', 'HYEIN.jpg'), rot: -4 },
];

const CHIPTUNE_URL = '/media/audio/newjeans-kr-1-chiptune.mp3';
const BUNNY_AVATAR = byName('bunnyIcons', 'Light Stick App Icon');
const INTRO_STICKERS = [
  { src: byName('jp2', 'fclogo_color.png'), title: '2023 Bunnies Club Sticker', source: 'newjeans.jp', cls: 'stTL', rot: -11 },
  { src: byName('jp3', 'logo.png'), title: 'Get Up Heart-Cutout NewJEANS Sticker', source: 'newjeans.jp', cls: 'stTR', rot: 9 },
  { src: byName('v1', 'phoning-icon.png'), title: '2022 Phoning Heart Collage Sticker', source: 'newjeans.kr v1', cls: 'stBL', rot: -8 },
  { src: byName('bunnyland', 'bunny.png'), title: 'Spotify Bunnyland 3D Bunny', source: 'bunnyland.kr', cls: 'stBR', rot: 10 },
];

export const IntroSection: React.FC = () => {
  const { currentId, isPlaying, toggle } = useAudio();
  const { open } = useLightbox();
  const chipOn = currentId === 'intro-chiptune' && isPlaying;

  const memberGallery = MEMBERS.map((m) => ({
    kind: 'image' as const,
    src: m.src,
    title: `${m.name} — Cookie Profile Photo (2022)`,
    source: 'Cookie Profile Photos · ADOR',
  }));

  return (
    <section id="top" className={styles.hero} aria-label="Intro — Tape 00">
      <img loading="lazy" decoding="async"
        src="/media/lane/memory-lane-mural.webp"
        alt=""
        aria-hidden="true"
        className={styles.bgMural}
      />
      <div className={styles.vignette} aria-hidden="true" />

      {INTRO_STICKERS.map((st) => (
        <ScrapbookArtifact
          key={st.cls}
          src={st.src}
          title={st.title}
          source={st.source}
          variant="sticker"
          rotate={st.rot}
          className={`${styles.cornerSticker} ${styles[st.cls]}`}
        />
      ))}

      <div className={`container ${styles.inner}`}>
        <div className={styles.osdBadge}>
          <img loading="lazy" decoding="async" src={BUNNY_AVATAR} alt="" className={styles.avatar} />
          <span className={`osd ${styles.osdText}`}>PLAY ▶ TAPE 00 · REWIND TO 2022.07.22</span>
        </div>

        <h1 className={styles.wordmark} aria-label="NewJeans">
          {LETTERS.map((l, idx) => (
            <motion.span
              key={`${l.ch}-${idx}`}
              className={styles.letter}
              style={{ fontFamily: l.font, color: l.color }}
              title={l.era}
              initial={{ opacity: 0, y: 26, rotate: idx % 2 === 0 ? -4 : 4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              whileHover={{ y: -12, scale: 1.07, rotate: idx % 2 === 0 ? -3 : 3 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
                delay: idx * 0.045,
              }}
            >
              {l.ch}
            </motion.span>
          ))}
        </h1>

        <p className={styles.koreanSub}>뉴진스 · down memory lane</p>
        <p className={styles.lead}>
          Five releases, five worlds. From July 2022 to 2026, each chapter wears the typography,
          palette, sprites, and interactive spirit of its era—stitched together by a continuous
          scroll down memory lane.
        </p>

        <div className={styles.actions}>
          <a href="#lane-1" className={styles.primaryBtn}>
            <Play size={16} fill="currentColor" />
            <span>Start the tape</span>
          </a>
          <button
            type="button"
            onClick={() =>
              toggle('intro-chiptune', CHIPTUNE_URL, {
                loop: true,
                label: 'newjeans.kr v1 Chiptune',
                volume: 0.55,
              })
            }
            aria-pressed={chipOn}
            className={`${styles.soundBtn} ${chipOn ? styles.soundBtnActive : ''}`}
          >
            {chipOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            <span>{chipOn ? 'Pause v1 chiptune' : 'Play v1 chiptune'}</span>
            {chipOn && (
              <span className={styles.eq} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </button>
        </div>

        <nav aria-label="Jump to chapter" className={styles.eraList}>
          {ERA_LINKS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              className={styles.eraCard}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            >
              <span
                className={styles.eraTitle}
                style={{ fontFamily: item.font, color: item.color }}
              >
                {item.title}
              </span>
              <span className={`osd ${styles.eraYear}`}>{item.year}</span>
            </motion.a>
          ))}
        </nav>

        <div className={styles.memberRow} aria-label="NewJeans members">
          {MEMBERS.map((m, idx) => (
            <motion.button
              key={m.name}
              type="button"
              className={`taped-print ${styles.memberPrint}`}
              style={{ '--rot': `${m.rot}deg` } as React.CSSProperties}
              initial={{ rotate: m.rot }}
              whileHover={{ y: -10, rotate: 0, scale: 1.05, zIndex: 5 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              onClick={() => open(memberGallery[idx], memberGallery, idx)}
              aria-label={`View ${m.name} portrait`}
            >
              <span className="taped-print-tape" aria-hidden="true" />
              <img loading="lazy" decoding="async" src={m.src} alt={m.name} className={styles.memberImg} />
              <span className={`osd ${styles.memberCap}`}>{m.name.toUpperCase()}</span>
            </motion.button>
          ))}
        </div>

        <p className={`osd ${styles.credit}`}>
          Original panoramic memory-lane mural illustrated for this tribute · Official photos &amp;
          clips: @NewJeans_twt / @NewJeans_ADOR
        </p>
      </div>
    </section>
  );
};
