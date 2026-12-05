import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Play } from 'lucide-react';
import { byName } from '@/data/assetIndex';
import { photosBetween } from '@/data/feed';

import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import styles from './Summer2026Section.module.css';

const PINK_CLOUD_BG = byName('nayeon', 'pinkbunny_cloud_1920.png');
const PINK_CLOUD_GIF = byName('nayeon', 'pinkbunny_cloud.gif');
const BLUE_CLOUD_GIF = byName('nayeon', 'bunny_cloud.gif');

const SUMMER_FILMS = Array.from({ length: 10 }, (_, idx) => ({
  num: String(idx + 1).padStart(2, '0'),
  src: `/media/vid/feed/summer${idx + 1}.mp4`,
  title: `Summer of NewJeans · Film ${String(idx + 1).padStart(2, '0')} / 10`,
  date: '2026.07.22',
  rot: idx % 2 === 0 ? -2.2 : 2.1,
}));

const MILESTONE_STATS = [
  { value: '4', label: 'Years since “Attention” debuted on July 22, 2022' },
  { value: '16', label: 'Discography tracks spanning five distinct visual eras' },
  { value: '2,668', label: 'Official feed photos & clips preserved across 2022-2026' },
  { value: '1,007', label: 'Archived site assets, stickers, loops & studies in this tribute' },
];

export const Summer2026Section: React.FC = () => {
  const { open } = useLightbox();
  const picks2026 = photosBetween('summer-2026');

  // Separate July 2026 photos (tucked into the 10-film collage) from the rest of 2026
  const julyPhotos = useMemo(
    () => picks2026.filter((p) => p.date.startsWith('2026-07')),
    [picks2026],
  );
  const other2026Photos = useMemo(
    () => picks2026.filter((p) => !p.date.startsWith('2026-07')),
    [picks2026],
  );

  const filmGallery = useMemo(
    () =>
      SUMMER_FILMS.map((f) => ({
        kind: 'video' as const,
        src: f.src,
        title: f.title,
        date: f.date,
        source: '@NewJeans_ADOR',
      })),
    [],
  );

  const otherGallery = useMemo(
    () =>
      other2026Photos.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [other2026Photos],
  );

  return (
    <section
      id="y2026"
      className={styles.section}
      style={{ backgroundImage: `url(${PINK_CLOUD_BG})` }}
      aria-label="Summer of NewJeans: 2026"
    >
      <div className={styles.cloudWash} aria-hidden="true" />
      <img loading="lazy" decoding="async"
        src={PINK_CLOUD_GIF}
        alt=""
        aria-hidden="true"
        className={`${styles.floatCloud} ${styles.cloudTR} float-gentle`}
        style={{ '--dur': '7.4s', '--rot': '5deg' } as React.CSSProperties}
      />
      <img loading="lazy" decoding="async"
        src={BLUE_CLOUD_GIF}
        alt=""
        aria-hidden="true"
        className={`${styles.floatCloud} ${styles.cloudML} float-gentle`}
        style={{ '--dur': '8.2s', '--rot': '-6deg' } as React.CSSProperties}
      />

      <div className={`container ${styles.inner}`}>
        <header className={`${styles.header} sd-reveal`}>
          <span className={styles.kicker}>CHAPTER 7 · JULY 22, 2026</span>
          <h2 className={styles.heading}>Summer of NewJeans.</h2>
          <p className={styles.lead}>
            On the fourth anniversary of their debut, ten short films and new summer photographs
            appeared on the official accounts without notice: Minji, Hanni, Haerin, and Hyein
            together for the first time since 2024. ADOR stated that further plans would be shared
            once talks with the members conclude.
          </p>
        </header>

        {/* Loose collage of all 10 July 2026 films with July photos tucked between them */}
        <div className={styles.collage} aria-label="Ten July 2026 Summer of NewJeans films">
          {SUMMER_FILMS.map((film, idx) => {
            const tuckedPhoto = julyPhotos[idx];
            return (
              <React.Fragment key={film.num}>
                <motion.button
                  type="button"
                  className={styles.filmPrint}
                  style={{ '--rot': `${film.rot}deg` } as React.CSSProperties}
                  whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  onClick={() => open(filmGallery[idx], filmGallery, idx)}
                >
                  <span className={styles.filmFrame}>
                    <AutoVideo src={film.src} label={film.title} className={styles.filmVid} />
                    <span className={styles.filmPlayBadge} aria-hidden="true">
                      <Play size={14} fill="currentColor" /> SOUND
                    </span>
                  </span>
                  <span className={styles.filmMeta}>
                    <span className={`osd ${styles.filmTag}`}>SUMMER OF NEWJEANS · {film.num}/10</span>
                    <span className="camera-date">'26 07 22</span>
                  </span>
                </motion.button>

                {tuckedPhoto && (
                  <button
                    type="button"
                    className={`taped-print ${styles.tuckedPhoto}`}
                    style={{ transform: `rotate(${idx % 2 === 0 ? 3.2 : -3.4}deg)` }}
                    onClick={() =>
                      open({
                        kind: 'image',
                        src: tuckedPhoto.src,
                        title: `Summer of NewJeans Photo · ${tuckedPhoto.date}`,
                        date: tuckedPhoto.stamp,
                        source: tuckedPhoto.acct,
                      })
                    }
                  >
                    <span className="taped-print-tape" aria-hidden="true" />
                    <img decoding="async" src={tuckedPhoto.src} alt={`Inspect July 2026 photo from ${tuckedPhoto.date}`} loading="lazy" />
                    <span className="camera-date">{tuckedPhoto.stamp}</span>
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Rest of 2026 feed prints ending with the October 28 clip */}
        <div className={styles.restBlock}>
          <h3 className={styles.subHeading}>The rest of 2026 on the official feed</h3>
          <div className={styles.restGrid}>
            {other2026Photos.map((p, idx) => (
              <button
                key={p.key}
                type="button"
                className={`taped-print ${styles.restPrint}`}
                style={{ transform: `rotate(${idx % 2 === 0 ? -2.2 : 2.2}deg)` }}
                onClick={() => open(otherGallery[idx], otherGallery, idx)}
              >
                <span className="taped-print-tape" aria-hidden="true" />
                <img decoding="async" src={p.src} alt={`Inspect 2026 feed photo from ${p.date}`} loading="lazy" />
                <span className="camera-date">{p.stamp}</span>
              </button>
            ))}

            {/* Final October 28, 2026 clip */}
            <button
              type="button"
              className={`${styles.filmPrint} ${styles.octCard}`}
              onClick={() =>
                open({
                  kind: 'video',
                  src: '/media/vid/feed/oct26.mp4',
                  title: 'Official Clip · October 28, 2026',
                  date: '2026.10.28',
                  source: '@NewJeans_ADOR',
                })
              }
            >
              <span className={styles.filmFrame}>
                <AutoVideo
                  src="/media/vid/feed/oct26.mp4"
                  label="October 28, 2026 official clip"
                  className={styles.octVid}
                />
                <span className={styles.filmPlayBadge} aria-hidden="true">
                  <Play size={14} fill="currentColor" /> PLAY CLIP
                </span>
              </span>
              <span className={styles.filmMeta}>
                <span className={`osd ${styles.filmTag}`}>LATEST CLIP · @NEWJEANS_ADOR</span>
                <span className="camera-date">'26 10 28</span>
              </span>
            </button>
          </div>
        </div>

        {/* Milestone Stat Cards */}
        <div className={styles.statsGrid} aria-label="Milestones as of November 2026">
          {MILESTONE_STATS.map((st) => (
            <div key={st.label} className={styles.statCard}>
              <strong className={styles.statValue}>{st.value}</strong>
              <p className={styles.statLabel}>{st.label}</p>
            </div>
          ))}
        </div>

        {/* Sign-off */}
        <div className={styles.signOff}>
          <p className={styles.signOffEn}>See you next summer, Bunnies.</p>
          <p className={styles.signOffKr}>다음 여름에 또 만나요</p>
          <a href="/archive/" className="btn btn--primary">
            <span className="btn__roll"><span>Open the archive</span><span aria-hidden="true">Open the archive</span></span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
