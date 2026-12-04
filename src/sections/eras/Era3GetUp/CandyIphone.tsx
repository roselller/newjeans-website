import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { byName } from '@/data/assetIndex';
import { FEED_PICKS } from '@/data/feedPicks';
import { useAudio } from '@/context/AudioContext';
import { useLightbox } from '@/context/LightboxContext';
import styles from './Era3GetUp.module.css';

type AppId = 'home' | 'logo' | 'rhythm' | 'rewards' | 'photos';

const HEARTS = [
  { label: 'Pink', src: byName('v3', 'logo-heart-1.png'), bg: '#FFE0F0' },
  { label: 'Sky', src: byName('v3', 'logo-heart-2.png'), bg: '#DFF3FF' },
  { label: 'Mint', src: byName('v3', 'logo-heart-3.png'), bg: '#DEFCEB' },
  { label: 'Butter', src: byName('v3', 'logo-heart-4.png'), bg: '#FFF7D6' },
  { label: 'Lilac', src: byName('v3', 'logo-heart-5.png'), bg: '#EDE4FF' },
];

const RHYTHM_TRACKS = [
  { id: 'e3-bgm-1', short: 'NewJeans - New Jeans', title: 'Track 01 · New Jeans Loop', src: '/media/audio/newjeans-kr-3-bgm-1.mp3', color: '#5DB8F0' },
  { id: 'e3-bgm-2', short: 'NewJeans - Super Shy', title: 'Track 02 · Super Shy Loop', src: '/media/audio/newjeans-kr-3-bgm-2.mp3', color: '#FF7DBE' },
  { id: 'e3-bgm-3', short: 'NewJeans - ETA', title: 'Track 03 · ETA Loop', src: '/media/audio/newjeans-kr-3-bgm-3.mp3', color: '#9D7BFF' },
  { id: 'e3-bgm-4', short: 'NewJeans - Cool With You', title: 'Track 04 · Cool With You', src: '/media/audio/newjeans-kr-3-bgm-4.mp3', color: '#6CCFC9' },
  { id: 'e3-bgm-5', short: 'NewJeans - Get Up', title: 'Track 05 · Get Up Interlude', src: '/media/audio/newjeans-kr-3-bgm-5.mp3', color: '#F59ED2' },
  { id: 'e3-bgm-6', short: 'NewJeans - ASAP', title: 'Track 06 · ASAP Loop', src: '/media/audio/newjeans-kr-3-bgm-6.mp3', color: '#A3A8FF' },
];

const REWARDS = [
  { label: 'Phoning Badge 01', src: byName('v3', 'reward1.png') },
  { label: 'Phoning Badge 02', src: byName('v3', 'reward3.png') },
  { label: 'Phoning Badge 03', src: byName('v3', 'reward4.png') },
  { label: 'Phoning Badge 04', src: byName('v3', 'reward5.png') },
];

// Authentic 2x2 tilted 3D sticker layout from real newjeans.kr v3
const HOME_APPS: { id: Exclude<AppId, 'home'>; name: string; icon: string; rot: number }[] = [
  { id: 'rhythm', name: 'Get Rhythm', icon: byName('v3', 'btn-getrhythm.png'), rot: -10 },
  { id: 'logo', name: 'Logo Maker', icon: byName('v3', 'btn-logomaker.png'), rot: 9 },
  { id: 'rewards', name: 'Phoning', icon: byName('v3', 'btn-phoning.png'), rot: -8 },
  { id: 'photos', name: 'Photos', icon: byName('v3', 'btn-photos.png'), rot: 8 },
];

const IPHONE_MOCKUP = byName('v3', 'iphone-mockup.png');
const BG_SUB = byName('v3', 'bg-sub.png');
const MAIN_TITLE = byName('v3', 'main-title.png');
const CONTROL_BAR_BG = byName('v3', 'bg-control-bar.png');
const BOTTOM_NAV = byName('v3', 'bottom-navigation-bar.png');

export const CandyIphone: React.FC = () => {
  const [app, setApp] = useState<AppId>('home');
  const [heartIdx, setHeartIdx] = useState(4);
  const [rewardIdx, setRewardIdx] = useState(0);
  const [miniTrackIdx, setMiniTrackIdx] = useState(0);
  const { currentId, isPlaying, toggle, play } = useAudio();
  const { open } = useLightbox();

  const activeBarTrack = RHYTHM_TRACKS[miniTrackIdx];
  const barPlaying = currentId === activeBarTrack.id && isPlaying;

  const stepBarTrack = (delta: number) => {
    const nextIdx = (miniTrackIdx + delta + RHYTHM_TRACKS.length) % RHYTHM_TRACKS.length;
    setMiniTrackIdx(nextIdx);
    if (barPlaying) {
      const next = RHYTHM_TRACKS[nextIdx];
      play(next.id, next.src, { loop: true, label: next.title });
    }
  };

  const summerFeed = FEED_PICKS.e3;
  const summerGallery = useMemo(
    () =>
      summerFeed.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [summerFeed],
  );

  return (
    <div className={styles.v3PhoneFrame} aria-label="Interactive Get Up iPhone">
      <div
        className={styles.v3PhoneScreen}
        style={{ backgroundImage: `url(${BG_SUB})` }}
      >
        <div className={styles.iosStatus}>
          <span>08:02</span>
          <span>LTE ▮▮▮</span>
        </div>

        {app !== 'home' && (
          <div className={styles.appTopBar}>
            <button
              type="button"
              className={styles.iosBackBtn}
              onClick={() => setApp('home')}
              aria-label="Back to iPhone Home"
            >
              <ChevronLeft size={16} />
              <span>Home</span>
            </button>
            <span className={styles.appTopTitle}>
              {app === 'logo' && 'Logo Maker'}
              {app === 'rhythm' && 'Get Rhythm'}
              {app === 'rewards' && 'Phoning Rewards'}
              {app === 'photos' && 'Summer 2023 Roll'}
            </span>
          </div>
        )}

        <div className={styles.appViewport}>
          <AnimatePresence mode="wait">
            {app === 'home' && (
              <motion.div
                key="home"
                className={styles.homeScreen}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.16 }}
              >
                {/* Authentic glossy New JEANS title over pearlescent sky */}
                <div className={styles.v3TitleWrap}>
                  <img loading="lazy" decoding="async" src={MAIN_TITLE} alt="New JEANS Get Up" className={styles.v3MainTitle} />
                </div>

                {/* Authentic 2x2 naked tilted 3D sticker app buttons */}
                <div className={styles.stickerAppGrid}>
                  {HOME_APPS.map((item) => (
                    <motion.button
                      key={item.id}
                      type="button"
                      className={styles.stickerAppBtn}
                      initial={{ rotate: item.rot }}
                      whileHover={{ y: -5, rotate: 0, scale: 1.08 }}
                      whileTap={{ scale: 0.93 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                      onClick={() => setApp(item.id)}
                      aria-label={item.name}
                    >
                      <img loading="lazy" decoding="async" src={item.icon} alt="" className={styles.stickerAppIcon} />
                      <span className="sr-only">{item.name}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Authentic glossy pink capsule player bar (bg-control-bar.png) */}
                <div
                  className={styles.pinkControlBar}
                  style={{ backgroundImage: `url(${CONTROL_BAR_BG})` }}
                >
                  <span className={styles.pinkBarTitle}>{activeBarTrack.short}</span>
                  <div className={styles.pinkBarBtns}>
                    <button
                      type="button"
                      className={styles.pinkBarBtn}
                      onClick={() => stepBarTrack(-1)}
                      aria-label="Previous Get Up loop"
                    >
                      <SkipBack size={16} fill="currentColor" />
                    </button>
                    <button
                      type="button"
                      className={styles.pinkBarBtn}
                      onClick={() =>
                        toggle(activeBarTrack.id, activeBarTrack.src, {
                          loop: true,
                          label: activeBarTrack.title,
                        })
                      }
                      aria-label={barPlaying ? 'Pause Get Up loop' : 'Play Get Up loop'}
                      aria-pressed={barPlaying}
                    >
                      {barPlaying ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
                    </button>
                    <button
                      type="button"
                      className={styles.pinkBarBtn}
                      onClick={() => stepBarTrack(1)}
                      aria-label="Next Get Up loop"
                    >
                      <SkipForward size={16} fill="currentColor" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {app === 'logo' && (
              <motion.div
                key="logo"
                className={styles.logoMaker}
                style={{ background: HEARTS[heartIdx].bg }}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.16 }}
              >
                <div className={styles.logoCanvas}>
                  <motion.img
                    key={heartIdx}
                    src={HEARTS[heartIdx].src}
                    alt={`${HEARTS[heartIdx].label} candy heart`}
                    className={styles.heartLayer}
                    initial={{ scale: 0.72, rotate: -10, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  />
                  <img loading="lazy" decoding="async"
                    src={byName('v3', 'logo-new.png')}
                    alt="New logo overlay"
                    className={styles.newWordLayer}
                  />
                </div>
                <p className={styles.logoCaption}>Pick a candy heart behind “New”</p>
                <div className={styles.heartPicker} role="radiogroup" aria-label="Candy heart color">
                  {HEARTS.map((h, i) => (
                    <button
                      key={h.label}
                      type="button"
                      role="radio"
                      aria-checked={i === heartIdx}
                      className={`${styles.heartBtn} ${i === heartIdx ? styles.heartBtnOn : ''}`}
                      onClick={() => setHeartIdx(i)}
                      aria-label={`${h.label} heart`}
                    >
                      <img loading="lazy" decoding="async" src={h.src} alt="" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {app === 'rhythm' && (
              <motion.div
                key="rhythm"
                className={styles.rhythmApp}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.16 }}
              >
                <p className={styles.rhythmNote}>6 official newjeans.kr v3 audio loops</p>
                <div className={styles.rhythmList}>
                  {RHYTHM_TRACKS.map((t, i) => {
                    const active = currentId === t.id && isPlaying;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        className={`${styles.rhythmRow} ${active ? styles.rhythmRowActive : ''}`}
                        onClick={() => {
                          setMiniTrackIdx(i);
                          toggle(t.id, t.src, { loop: true, label: t.title });
                        }}
                        aria-pressed={active}
                      >
                        <span className={styles.rhythmDot} style={{ background: t.color }}>
                          {active ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
                        </span>
                        <span className={styles.rhythmTitle}>{t.title}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {app === 'rewards' && (
              <motion.div
                key="rewards"
                className={styles.rewardsApp}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.16 }}
              >
                <motion.button
                  key={rewardIdx}
                  type="button"
                  className={styles.rewardCard}
                  initial={{ rotateY: 45, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  whileHover={{ scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onClick={() => setRewardIdx((r) => (r + 1) % REWARDS.length)}
                  aria-label="Next Phoning reward badge"
                >
                  <img loading="lazy" decoding="async" src={REWARDS[rewardIdx].src} alt={REWARDS[rewardIdx].label} />
                </motion.button>
                <p className={styles.rewardLabel}>
                  {REWARDS[rewardIdx].label} ({rewardIdx + 1} / {REWARDS.length})
                </p>
                <div className={styles.rewardDots}>
                  {REWARDS.map((r, i) => (
                    <button
                      key={r.label}
                      type="button"
                      className={`${styles.rewardDot} ${i === rewardIdx ? styles.rewardDotOn : ''}`}
                      onClick={() => setRewardIdx(i)}
                      aria-label={`Show ${r.label}`}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {app === 'photos' && (
              <motion.div
                key="photos"
                className={styles.photosApp}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.16 }}
              >
                <div className={styles.iosPhotoGrid}>
                  {summerFeed.map((p, idx) => (
                    <button
                      key={p.key}
                      type="button"
                      className={styles.iosPhotoBtn}
                      onClick={() => open(summerGallery[idx], summerGallery, idx)}
                      aria-label={`View summer 2023 photo from ${p.date}`}
                    >
                      <img decoding="async" src={p.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Authentic Safari bottom bar from newjeans.kr v3 */}
        <button
          type="button"
          className={styles.safariBarBtn}
          onClick={() => setApp('home')}
          aria-label="Return to iPhone Home screen"
        >
          <img loading="lazy" decoding="async" src={BOTTOM_NAV} alt="" className={styles.safariBarImg} />
        </button>
      </div>

      {/* Real transparent-center iPhone chassis overlay */}
      <img loading="lazy" decoding="async" src={IPHONE_MOCKUP} alt="" aria-hidden="true" className={styles.v3PhoneBezel} />
    </div>
  );
};
