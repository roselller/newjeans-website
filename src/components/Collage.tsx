import React from 'react';
import dims from '@/data/imageDims.json';
import styles from './Collage.module.css';

export interface CollageItem {
  src: string;
  alt: string;
  caption?: string;
  /** Marker-pen date written under a print */
  date?: string;
  onOpen?: () => void;
}

interface Props {
  items: CollageItem[];
  /** print: white border and caption strip; poster: heavy ink border and hard shadow; bare: image only with a soft shadow */
  frame?: 'print' | 'poster' | 'bare';
  /** how the board is lit: affects the shadow only */
  tone?: 'dark' | 'light';
  label: string;
}

// Repeating composition: one dominant print, then smaller ones that step down, overlap and lean. Spans are of 12 columns.
const PLAN = [
  { span: 6, mt: 0, ml: 0, rot: -2.2, z: 3 },
  { span: 3, mt: 3.4, ml: -1.6, rot: 3.1, z: 4 },
  { span: 3, mt: -0.6, ml: 0.6, rot: -1.4, z: 2 },
  { span: 4, mt: -1.8, ml: 1.2, rot: 2.4, z: 3 },
  { span: 4, mt: 2.6, ml: -1.8, rot: -3, z: 4 },
  { span: 4, mt: -0.4, ml: 0.8, rot: 1.6, z: 2 },
  { span: 5, mt: 1, ml: 0, rot: -1.8, z: 3 },
  { span: 3, mt: -2, ml: -1, rot: 2.8, z: 4 },
  { span: 4, mt: 1.6, ml: 1, rot: -2.4, z: 2 },
];

const ratioOf = (src: string): [number, number] | null => (dims as Record<string, [number, number]>)[src] ?? null;

/**
 * A pinboard of prints. Every frame takes its picture's true aspect ratio (no blank polaroid bodies),
 * sizes vary, and on wide screens they overlap and lean. On phones the board becomes a swipe row.
 */
export const Collage: React.FC<Props> = ({ items, frame = 'print', tone = 'dark', label }) => (
  <div className={`${styles.board} ${styles[frame]} ${styles[tone]}`} role="group" aria-label={label}>
    {items.map((it, i) => {
      const p = PLAN[i % PLAN.length];
      const d = ratioOf(it.src);
      return (
        <button
          key={it.src + i}
          type="button"
          className={styles.frame}
          style={{ '--span': p.span, '--mt': `${p.mt}rem`, '--ml': `${p.ml}rem`, '--rot': `${p.rot}deg`, '--z': p.z } as React.CSSProperties}
          onClick={it.onOpen}
          aria-label={it.alt}
        >
          <img
            src={it.src}
            alt=""
            width={d?.[0] ?? 4}
            height={d?.[1] ?? 5}
            loading="lazy"
            decoding="async"
            style={{ aspectRatio: d ? `${d[0]} / ${d[1]}` : '4 / 5' }}
          />
          {(it.date || it.caption) && <span className={styles.cap}>{it.date ?? it.caption}</span>}
        </button>
      );
    })}
  </div>
);
