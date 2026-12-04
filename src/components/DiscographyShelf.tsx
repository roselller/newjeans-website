import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { DISCOGRAPHY_GROUPS } from '@/data/discography';
import { byName } from '@/data/assetIndex';
import { useAudio } from '@/context/AudioContext';
import styles from './DiscographyShelf.module.css';

const BRAND_ICON = byName('bunnyIcons', 'iMessage.jpg');

export const DiscographyShelf: React.FC = () => {
  const [activeEra, setActiveEra] = useState<string>('');
  const [isDesktopRail, setIsDesktopRail] = useState<boolean>(true);
  const { isPlaying, currentLabel, stop } = useAudio();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    setIsDesktopRail(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktopRail(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const ids = ['e1', 'e2', 'e3', 'e4', 'e5', 'pause', 'y2026', 'archive'];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveEra(visible[0].target.id);
        }
      },
      { threshold: [0.1, 0.35], rootMargin: '-80px 0px -30% 0px' },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <aside className={styles.railWrap} aria-label="Discography navigation rail">
      <nav aria-label="Discography shelf" className={`glass-shelf ${styles.nav} hide-scrollbar`}>
        <div className={styles.topBlock}>
          <a href="#top" className={styles.brand}>
            <img loading="lazy" decoding="async" src={BRAND_ICON} alt="" className={styles.brandIcon} />
            <span className={styles.brandText}>
              <span className={styles.brandName}>NewJeans</span>
              <span className={`osd ${styles.brandSub}`}>DISCOGRAPHY · 16</span>
            </span>
          </a>

          {isPlaying && (
            <button
              type="button"
              onClick={stop}
              className={styles.audioPill}
              aria-label={`Stop playing ${currentLabel}`}
              title={`Now playing: ${currentLabel} — click to stop`}
            >
              <Volume2 size={14} />
              <span className={styles.audioLabel}>{currentLabel}</span>
              <VolumeX size={13} className={styles.audioStop} />
            </button>
          )}
        </div>

        <div className={styles.shelf}>
          {DISCOGRAPHY_GROUPS.map((group, gi) => (
            <React.Fragment key={group.id}>
              {gi > 0 && <span className={styles.divider} aria-hidden="true" />}
              <div role="group" aria-label={group.label} className={styles.group}>
                <span className={`osd ${styles.groupCaption}`} aria-hidden="true">
                  {group.label}
                </span>
                {group.tracks.map((track) => {
                  const isActive = activeEra === track.eraId;
                  return (
                    <motion.a
                      key={track.id}
                      href={track.anchor}
                      aria-label={`${track.title}, ${track.date}`}
                      className={`${styles.spine} ${isActive ? styles.spineActive : ''}`}
                      style={{ background: track.bg, color: track.fg }}
                      animate={
                        isDesktopRail
                          ? { x: isActive ? -6 : 0 }
                          : { y: isActive ? -4 : 0 }
                      }
                      whileHover={
                        isDesktopRail
                          ? { x: -12, filter: 'brightness(1.1)' }
                          : { y: -8, filter: 'brightness(1.1)' }
                      }
                      whileFocus={isDesktopRail ? { x: -12 } : { y: -8 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 440, damping: 24 }}
                    >
                      <span className={styles.spineRidge} aria-hidden="true" />
                      <img loading="lazy" decoding="async" src={track.icon} alt="" className={styles.spineIcon} />
                      <span
                        className={styles.spineTitle}
                        style={{
                          fontFamily: track.font,
                          fontSize: track.fontSize ?? '14px',
                        }}
                      >
                        {track.title}
                      </span>
                      <span className={`osd ${styles.spineDate}`}>{track.date}</span>
                    </motion.a>
                  );
                })}
              </div>
            </React.Fragment>
          ))}
        </div>

        <div className={styles.bottomControls}>
          <a href="#archive" className={`osd ${styles.archiveJump}`}>
            ARCHIVE · 2,668
          </a>
        </div>
      </nav>
    </aside>
  );
};
