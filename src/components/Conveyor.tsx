import React, { useEffect, useRef } from 'react';
import styles from './Conveyor.module.css';

export interface ConveyorPiece { name: string; w: number; h: number }

interface Props {
  pieces: ConveyorPiece[];
  /** strip look: a dark band, a bright band, or loose pasted stickers with no band */
  variant?: 'dark' | 'bright' | 'pink' | 'loose';
  /** rotation of the whole strip in degrees */
  tilt?: number;
  /** seconds for one full loop */
  dur?: number;
  /** rendered sticker height in px */
  size?: number;
  reverse?: boolean;
  /** sits half over the section above, like tape across the seam */
  seam?: boolean;
}

/**
 * Decorative sticker conveyor. Two identical sets (the second hidden from assistive tech) slide by exactly one set,
 * so the loop never jumps. Paused off-screen, still under reduced motion.
 */
export const Conveyor: React.FC<Props> = ({ pieces, variant = 'dark', tilt = -1.6, dur = 46, size = 74, reverse = false, seam = false }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle(styles.off, !e.isIntersecting), { rootMargin: '120px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const set = (hidden: boolean) => (
    <div className={styles.set} aria-hidden={hidden ? 'true' : undefined}>
      {pieces.map((p, i) => (
        <img
          key={i}
          src={`/media/album/s/${p.name}.webp`}
          alt=""
          width={Math.round((size * p.w) / p.h)}
          height={size}
          loading="lazy"
          decoding="async"
          style={{ rotate: `${((i * 37) % 17) - 8}deg`, translate: `0 ${((i * 53) % 13) - 6}px` }}
        />
      ))}
    </div>
  );
  return (
    <div
      ref={ref}
      className={`${styles.conv} ${styles[variant]} ${seam ? styles.seam : ''}`}
      aria-hidden="true"
      style={{ '--tilt': `${tilt}deg`, '--dur': `${dur}s`, '--dir': reverse ? 'reverse' : 'normal', '--h': `${size}px` } as React.CSSProperties}
    >
      <div className={styles.track}>
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
};
