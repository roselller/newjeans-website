import React, { useEffect, useMemo, useRef, useState } from 'react';
import { thumb } from '@/data/thumb';
import { STICKERS } from '@/data/album';
import { motion, useScroll, useTransform } from 'motion/react';
import type { LaneBandData } from '@/data/lanes';
import { useLightbox } from '@/context/LightboxContext';
import styles from './MemoryLaneBand.module.css';

interface MemoryLaneBandProps {
  lane: LaneBandData;
}

function detectCssViewTimeline(): boolean {
  if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) return false;
  return CSS.supports('animation-timeline', 'view()');
}

export const MemoryLaneBand: React.FC<MemoryLaneBandProps> = ({ lane }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [useCssTimeline, setUseCssTimeline] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const { open } = useLightbox();

  useEffect(() => {
    setUseCssTimeline(detectCssViewTimeline());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Cross-browser Motion scroll driver (used whenever CSS view() timeline is unavailable)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Map scroll progress (0..1) to continuous mural percentage across [tStart..tEnd]
  // Using calc(t * (100cqi - 100%)) ensures flush edges at every screen width from 390px to 2560px.
  const muralX = useTransform(scrollYProgress, [0, 1], [
    `calc(${lane.tStart} * (100cqi - 100%))`,
    `calc(${lane.tEnd} * (100cqi - 100%))`,
  ]);

  // Foreground memory layer drifts faster than the mural for true depth parallax
  const fgX = useTransform(scrollYProgress, [0, 1], ['4vw', '-64vw']);

  const galleryItems = useMemo(
    () =>
      lane.items.map((it) => ({
        kind: 'image' as const,
        src: it.src,
        title: it.caption || `${lane.tape} memory`,
        date: it.dateStamp,
        source: it.source,
      })),
    [lane.items, lane.tape],
  );

  const cssMuralStyle = useMemo(
    () =>
      ({
        '--pan-a': `calc(${lane.tStart} * (100cqi - 100%))`,
        '--pan-b': `calc(${lane.tEnd} * (100cqi - 100%))`,
        transform: `translateX(calc(${lane.tStart} * (100cqi - 100%)))`,
      }) as React.CSSProperties,
    [lane.tStart, lane.tEnd],
  );

  const cssFgStyle = useMemo(
    () =>
      ({
        '--pan-a': '4vw',
        '--pan-b': '-64vw',
        transform: 'translateX(4vw)',
      }) as React.CSSProperties,
    [],
  );

  // Decorative My Album stickers drifting at their own depth between the mural and the prints
  const stickers = useMemo(() => {
    let h = 7;
    for (const c of lane.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const ys = [12, 58, 30, 68, 20, 50, 36, 72, 10, 46, 62, 26];
    return ys.map((y, i) => {
      const s = STICKERS[(h + i * 7) % STICKERS.length];
      return { s, x: 2 + i * 8.1 + ((h >> (i + 2)) % 4), y, r: ((h >> i) % 21) - 10, w: 56 + ((h >> (i + 1)) % 5) * 14 };
    });
  }, [lane.id]);
  const stickerNodes = stickers.map((k, i) => (
    <img
      key={i}
      src={`/media/album/s/${k.s.name}.webp`}
      alt=""
      width={k.s.w}
      height={k.s.h}
      loading="lazy"
      decoding="async"
      className={styles.laneSticker}
      style={{ left: `${k.x}%`, top: `${k.y}%`, width: k.w, rotate: `${k.r}deg` }}
    />
  ));
  const cssStickerStyle = { '--pan-a': '10vw', '--pan-b': '-30vw', transform: 'translateX(10vw)' } as React.CSSProperties;
  const stickerX = useTransform(scrollYProgress, [0, 1], ['10vw', '-30vw']);

  const staticMuralStyle: React.CSSProperties = {
    transform: `translateX(calc(${((lane.tStart + lane.tEnd) / 2).toFixed(3)} * (100cqi - 100%)))`,
  };

  return (
    <section
      id={lane.id}
      ref={sectionRef}
      aria-label={`Memory Lane ${lane.tape}, ${lane.span}`}
      className={`${styles.band} ${useCssTimeline && !reducedMotion ? 'lane-css-root' : ''}`}
      data-pan-engine={reducedMotion ? 'reduced' : useCssTimeline ? 'css-view' : 'motion-scroll'}
    >
      <div className={styles.sticky}>
        {/* Panoramic mural layer */}
        <div className={styles.muralWrap} aria-hidden="true">
          {reducedMotion ? (
            <img loading="lazy" decoding="async"
              src="/media/lane/memory-lane-mural.webp"
              alt=""
              className={styles.muralImg}
              style={staticMuralStyle}
            />
          ) : useCssTimeline ? (
            <img loading="lazy" decoding="async"
              src="/media/lane/memory-lane-mural.webp"
              alt=""
              className={`${styles.muralImg} lane-css-pan`}
              style={cssMuralStyle}
            />
          ) : (
            <motion.img
              src="/media/lane/memory-lane-mural.webp"
              alt=""
              className={styles.muralImg}
              style={{ x: muralX }}
            />
          )}
        </div>

        {/* Soft top/bottom vignette blending into dark frame */}
        <div className={styles.vignette} aria-hidden="true" />

        {/* Decorative sticker layer: never focusable, never announced */}
        {reducedMotion ? (
          <div className={styles.stickerTrack} aria-hidden="true">{stickerNodes}</div>
        ) : useCssTimeline ? (
          <div className={`${styles.stickerTrack} lane-css-pan`} style={cssStickerStyle} aria-hidden="true">{stickerNodes}</div>
        ) : (
          <motion.div className={styles.stickerTrack} style={{ x: stickerX }} aria-hidden="true">{stickerNodes}</motion.div>
        )}

        {/* Faster-drifting foreground memory layer */}
        {reducedMotion ? (
          <div className={`${styles.fgStatic} hide-scrollbar`}>
            {lane.items.map((it, idx) => (
              <button
                key={it.id}
                type="button"
                className={it.kind === 'print' ? 'taped-print' : styles.spriteBtn}
                style={{ width: Math.min(it.width, 165), flex: 'none' }}
                onClick={() => open(galleryItems[idx], galleryItems, idx)}
                aria-label={it.dateStamp ? undefined : it.caption || 'View memory'}
              >
                {it.kind === 'print' && <span className="taped-print-tape" aria-hidden="true" />}
                <img decoding="async" src={thumb(it.src)} alt={it.caption || 'View memory'} className={styles.itemImg} loading="lazy" />
                {it.dateStamp && <span className="camera-date">{it.dateStamp}</span>}
              </button>
            ))}
          </div>
        ) : useCssTimeline ? (
          <div className={`${styles.fgTrack} lane-css-pan`} style={cssFgStyle}>
            {lane.items.map((it, idx) => (
              <button
                key={it.id}
                type="button"
                className={`${styles.fgItem} ${it.kind === 'print' ? 'taped-print' : styles.spriteBtn}`}
                style={{
                  left: `${it.xPct}%`,
                  top: `${it.yPct}%`,
                  width: `${it.width}px`,
                  transform: `rotate(${it.rot}deg)`,
                }}
                onClick={() => open(galleryItems[idx], galleryItems, idx)}
                aria-label={it.dateStamp ? undefined : it.caption || 'View memory'}
              >
                {it.kind === 'print' && <span className="taped-print-tape" aria-hidden="true" />}
                <img decoding="async" src={thumb(it.src)} alt={it.caption || 'View memory'} className={styles.itemImg} loading="lazy" />
                {it.dateStamp && <span className="camera-date">{it.dateStamp}</span>}
              </button>
            ))}
          </div>
        ) : (
          <motion.div className={styles.fgTrack} style={{ x: fgX }}>
            {lane.items.map((it, idx) => (
              <button
                key={it.id}
                type="button"
                className={`${styles.fgItem} ${it.kind === 'print' ? 'taped-print' : styles.spriteBtn}`}
                style={{
                  left: `${it.xPct}%`,
                  top: `${it.yPct}%`,
                  width: `${it.width}px`,
                  transform: `rotate(${it.rot}deg)`,
                }}
                onClick={() => open(galleryItems[idx], galleryItems, idx)}
                aria-label={it.dateStamp ? undefined : it.caption || 'View memory'}
              >
                {it.kind === 'print' && <span className="taped-print-tape" aria-hidden="true" />}
                <img decoding="async" src={thumb(it.src)} alt={it.caption || 'View memory'} className={styles.itemImg} loading="lazy" />
                {it.dateStamp && <span className="camera-date">{it.dateStamp}</span>}
              </button>
            ))}
          </motion.div>
        )}

        {/* VHS On-Screen Display chrome */}
        <div className={styles.osdTopLeft} aria-hidden="true">
          <span className={`osd ${styles.osdTape}`}>◀◀ MEMORY LANE · {lane.tape}</span>
          <span className={`osd ${styles.osdSpan}`} style={{ color: lane.accent }}>
            {lane.span}
          </span>
        </div>

        <span className={`osd vhs-blink ${styles.osdRec}`} aria-hidden="true">
          ● REC
        </span>

        <span className={`osd ${styles.osdCredit}`}>
          Mural: Original tribute illustration · Photos: @NewJeans_twt / @NewJeans_ADOR
        </span>

        <a href={lane.nextHref} className={`osd ${styles.osdNext}`}>
          {lane.nextHref.startsWith('#') ? 'ENTER' : 'NEXT'} ▶ {lane.nextLabel}
        </a>
      </div>
    </section>
  );
};
