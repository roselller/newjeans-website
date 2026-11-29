import React, { useMemo } from 'react';
import { Play } from 'lucide-react';
import { byName } from '@/data/assetIndex';
import { FEED_PICKS } from '@/data/feedPicks';
import { PAUSE_TIMELINE } from '@/data/timeline';
import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import styles from './EraPauseSection.module.css';

const MONO_PORTRAITS = [
  { name: 'Minji', src: byName('jp1', 'minji.jpg') },
  { name: 'Hanni', src: byName('jp1', 'hanni.jpg') },
  { name: 'Danielle', src: byName('jp1', 'danielle.jpg') },
  { name: 'Haerin', src: byName('jp1', 'haerin.jpg') },
  { name: 'Hyein', src: byName('jp1', 'hyein.jpg') },
];

const CLIPS_2025 = [
  { src: '/media/vid/feed/pause1.mp4', label: 'Official Clip · 2025.03.30', date: '2025.03.30' },
  { src: '/media/vid/feed/pause2.mp4', label: 'Official Clip · 2025.05.06', date: '2025.05.06' },
  { src: '/media/vid/feed/pause3.mp4', label: 'Official Clip · 2025.10.05', date: '2025.10.05' },
];

const ADOR_LOOPS = [
  { src: '/media/vid/ador-intro.mp4', label: 'ador.world — Intro Loop' },
  { src: '/media/vid/ador-0701.mp4', label: 'ador.world — 0701 Loop' },
  { src: '/media/vid/ador-0722.mp4', label: 'ador.world — 0722 Loop' },
  { src: '/media/vid/ador-jelly.mp4', label: 'ador.world — Jelly Loop' },
];

export const EraPauseSection: React.FC = () => {
  const { open } = useLightbox();
  const pauseFeed = FEED_PICKS.pause;

  const pauseGallery = useMemo(
    () =>
      pauseFeed.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [pauseFeed],
  );

  return (
    <section id="pause" className={styles.section} aria-label="The pause — November 2024 to December 2025">
      <div className="container">
        {/* Sticky Intro + Plain Chronological Timeline */}
        <div className={styles.timelineGrid}>
          <div className={styles.stickyCol}>
            <span className={`osd ${styles.osdPause}`}>❚❚ PAUSE · 2024.11 → 2025.12</span>
            <h2 className={styles.heading}>The long pause.</h2>
            <p className={styles.intro}>
              What followed was a dispute between the members and their label, argued in public and
              in court. Here are the dates, plainly, without taking sides.
            </p>

            <div className={styles.monoRow} aria-label="Monochrome portraits from newjeans.jp v1">
              {MONO_PORTRAITS.map((m) => (
                <img
                  key={m.name}
                  src={m.src}
                  alt={m.name}
                  className={styles.monoImg}
                  loading="lazy"
                />
              ))}
            </div>
            <p className={styles.monoCap}>Monochrome portraits archived from the first newjeans.jp.</p>
          </div>

          <ol className={styles.timeline}>
            {PAUSE_TIMELINE.map((entry) => (
              <li key={entry.date} className={styles.timelineItem}>
                <time className={styles.timeLabel}>{entry.date}</time>
                <p className={styles.eventText}>{entry.event}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Softened, greyed contact sheet + 3 vertical 2025 clips */}
        <div className={styles.block}>
          <h3 className={styles.subHeading}>Official feed, November 2024 – December 2025</h3>
          <p className={styles.subCopy}>
            A quiet contact sheet from @NewJeans_ADOR and @NewJeans_twt across the hiatus period.
            Select any frame to inspect in full color.
          </p>

          <div className={styles.contactSheet}>
            {pauseFeed.map((p, idx) => (
              <button
                key={p.key}
                type="button"
                className={styles.sheetCell}
                onClick={() => open(pauseGallery[idx], pauseGallery, idx)}
                aria-label={`Inspect archived feed photo from ${p.date}`}
              >
                <img src={p.src} alt="" loading="lazy" />
                <span>{p.date.replace(/-/g, '.')}</span>
              </button>
            ))}
          </div>

          <div className={styles.verticalClips}>
            {CLIPS_2025.map((clip, i) => (
              <button
                key={clip.src}
                type="button"
                className={styles.clipCard}
                onClick={() =>
                  open(
                    {
                      kind: 'video',
                      src: clip.src,
                      title: clip.label,
                      date: clip.date,
                      source: '@NewJeans_ADOR',
                    },
                    CLIPS_2025.map((c) => ({
                      kind: 'video' as const,
                      src: c.src,
                      title: c.label,
                      date: c.date,
                      source: '@NewJeans_ADOR',
                    })),
                    i,
                  )
                }
                aria-label={`Play ${clip.label} with audio`}
              >
                <AutoVideo src={clip.src} label={clip.label} className={styles.clipVid} />
                <span className={styles.clipBar}>
                  <Play size={13} fill="currentColor" /> {clip.date}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Preserved pre-redesign ador.world loops */}
        <div className={styles.block}>
          <h3 className={styles.subHeading}>ador.world, before the 2025 redesign</h3>
          <p className={styles.subCopy}>
            Archived motion loops preserved from the original ADOR label website.
          </p>
          <div className={styles.adorGrid}>
            {ADOR_LOOPS.map((loop) => (
              <figure key={loop.label} className={styles.adorCard}>
                <AutoVideo src={loop.src} label={loop.label} className={styles.adorVid} />
                <figcaption className={styles.adorCap}>{loop.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
