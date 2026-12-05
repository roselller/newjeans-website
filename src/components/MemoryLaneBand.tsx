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

  // Decorative My Album stickers ride the same track as the prints, so no scroll position can bring them into contact.
  // After layout they are dropped into measured gaps: clear of every print and sprite, and of each other.
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [placed, setPlaced] = useState<{ name: string; w: number; h: number; x: number; y: number; r: number }[]>([]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;
    const place = () => {
      const T = { w: track.offsetWidth, h: track.offsetHeight };
      if (!T.w || !T.h) return;
      const boxes: { l: number; t: number; r: number; b: number }[] = [];
      track.querySelectorAll<HTMLElement>('[data-lane-item]').forEach((el) => {
        const pad = Math.max(el.offsetWidth, el.offsetHeight) * 0.07 + 8;
        boxes.push({ l: el.offsetLeft - pad, t: el.offsetTop - pad, r: el.offsetLeft + el.offsetWidth + pad, b: el.offsetTop + el.offsetHeight + pad });
      });
      let h = 7;
      for (const c of lane.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      const out: typeof placed = [];
      const N = 12;
      for (let i = 0; i < N; i++) {
        const piece = STICKERS[(h + i * 7) % STICKERS.length];
        const w = 48 + ((h >> (i + 1)) % 5) * 10;
        const ph = (w * piece.h) / piece.w;
        const side = Math.max(w, ph) * 1.2 + 12;
        const slot = T.w / N;
        for (let k = 0; k < 160; k++) {
          const x = Math.min(T.w - side, Math.max(0, i * slot + ((k * 37 + (h >> 3)) % Math.max(1, Math.round(slot * 1.6))) - slot * 0.3));
          const m = T.h > 700 ? 100 : 60;
          const y = m + ((k * 53 + i * 29 + (h >> 5)) % Math.max(1, Math.round(T.h - side - 2 * m)));
          const box = { l: x - 6, t: y - 6, r: x + side, b: y + side };
          const hit = (o: typeof box) => box.l < o.r && o.l < box.r && box.t < o.b && o.t < box.b;
          if (boxes.some(hit) || out.some((o) => hit({ l: o.x - 6, t: o.y - 6, r: o.x + Math.max(o.w, o.h) * 1.2 + 12, b: o.y + Math.max(o.w, o.h) * 1.2 + 12 }))) continue;
          out.push({ name: piece.name, w, h: ph, x: x + (side - w) / 2 - 6, y: y + (side - ph) / 2 - 6, r: ((h >> i) % 21) - 10 });
          break;
        }
      }
      setPlaced(out);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(track);
    track.querySelectorAll('[data-lane-item]').forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [lane.id, reducedMotion, useCssTimeline]);
  const stickerNodes = placed.map((k, i) => (
    <img
      key={i}
      src={`/media/album/s/${k.name}.webp`}
      alt=""
      width={Math.round(k.w)}
      height={Math.round(k.h)}
      loading="lazy"
      decoding="async"
      className={styles.laneSticker}
      data-lane-sticker
      style={{ left: k.x, top: k.y, width: k.w, rotate: `${k.r}deg` }}
    />
  ));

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
          <div ref={trackRef} className={`${styles.fgTrack} lane-css-pan`} style={cssFgStyle}>
            <div aria-hidden="true" className={styles.stickerLayer}>{stickerNodes}</div>
            {lane.items.map((it, idx) => (
              <button
                key={it.id}
                data-lane-item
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
          <motion.div ref={trackRef} className={styles.fgTrack} style={{ x: fgX }}>
            <div aria-hidden="true" className={styles.stickerLayer}>{stickerNodes}</div>
            {lane.items.map((it, idx) => (
              <button
                key={it.id}
                data-lane-item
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
