import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Music, X } from 'lucide-react';
import { useLightbox } from '@/context/LightboxContext';
import { useAudio } from '@/context/AudioContext';
import styles from './LightboxModal.module.css';

export const LightboxModal: React.FC = () => {
  const { state, close, next, prev } = useLightbox();
  const { stop } = useAudio();

  const item = state ? state.items[state.index] : null;
  const hasMultiple = Boolean(state && state.items.length > 1);

  useEffect(() => {
    if (!state) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = () => document.querySelector<HTMLElement>('[data-lightbox-dialog]');
    // Move focus into the dialog, then trap Tab inside it.
    requestAnimationFrame(() => dialog()?.querySelector<HTMLElement>('button')?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        const focusables = dialog()?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables && focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement;
          if (e.shiftKey && (active === first || !dialog()?.contains(active))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (active === last || !dialog()?.contains(active))) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight' && hasMultiple) next();
      if (e.key === 'ArrowLeft' && hasMultiple) prev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [state, close, next, prev, hasMultiple]);

  useEffect(() => {
    if (item && (item.kind === 'video' || item.kind === 'audio')) {
      stop();
    }
  }, [item, stop]);

  return (
    <AnimatePresence>
      {state && item && (
        <motion.div
          key="lightbox-backdrop"
          className={styles.backdrop}
          role="dialog"
          data-lightbox-dialog
          aria-modal="true"
          aria-label={item.title || item.caption || 'Media viewer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
        >
          <motion.div
            key={`${state.index}-${item.src}`}
            className={styles.frame}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.topBar}>
              <div className={styles.meta}>
                {item.date && <span className={`osd ${styles.date}`}>{item.date}</span>}
                {item.title && <span className={styles.title}>{item.title}</span>}
                {hasMultiple && (
                  <span className={styles.counter}>
                    {state.index + 1} / {state.items.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={close}
                aria-label="Close viewer"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.stage}>
              {hasMultiple && (
                <button
                  type="button"
                  className={`${styles.navBtn} ${styles.navPrev}`}
                  onClick={prev}
                  aria-label="Previous item"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {item.kind === 'image' && (
                <img loading="lazy" decoding="async"
                  src={item.src}
                  alt={item.title || item.caption || 'Archive image'}
                  className={styles.mediaImg}
                />
              )}

              {item.kind === 'video' && (
                <video
                  src={item.src}
                  controls
                  autoPlay
                  playsInline
                  className={styles.mediaVid}
                />
              )}

              {item.kind === 'audio' && (
                <div className={styles.audioBox}>
                  <div className={styles.audioIcon}>
                    <Music size={36} />
                  </div>
                  <p className={styles.audioTitle}>{item.title || 'Audio track'}</p>
                  <audio src={item.src} controls autoPlay className={styles.audioEl} />
                </div>
              )}

              {item.kind === 'atlas' && item.atlas && (
                <div
                  className={styles.atlasPreview}
                  role="img"
                  aria-label={item.title || 'Feed thumbnail'}
                  style={{
                    backgroundImage: `url(${item.atlas.url})`,
                    backgroundSize: `${item.atlas.cols * 100}% ${item.atlas.rows * 100}%`,
                    backgroundPosition: `${
                      item.atlas.cols > 1 ? (item.atlas.col / (item.atlas.cols - 1)) * 100 : 0
                    }% ${
                      item.atlas.rows > 1 ? (item.atlas.row / (item.atlas.rows - 1)) * 100 : 0
                    }%`,
                  }}
                />
              )}

              {hasMultiple && (
                <button
                  type="button"
                  className={`${styles.navBtn} ${styles.navNext}`}
                  onClick={next}
                  aria-label="Next item"
                >
                  <ChevronRight size={24} />
                </button>
              )}
            </div>

            {(item.caption || item.source) && (
              <div className={styles.footer}>
                {item.caption && <p className={styles.caption}>{item.caption}</p>}
                {item.source && <span className={styles.source}>{item.source}</span>}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
