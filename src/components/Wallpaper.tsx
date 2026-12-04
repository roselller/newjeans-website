import React from 'react';
import styles from './Wallpaper.module.css';

interface Props {
  src: string;
  /** 0..1 strength of the readability wash laid over the photo */
  scrim?: number;
  tone?: 'dark' | 'light' | string;
  /** object-position of the photo */
  pos?: string;
  /** optional colour wash blended over the photo (a section's own colour, so the photo takes on its mood) */
  tint?: string;
  /** slow vertical drift with scroll (CSS view timeline; off for reduced motion) */
  drift?: boolean;
  /** tile at natural size instead of cover, for small or patterned art */
  tile?: number;
}

/**
 * Full-bleed photographic ground for a section. Host must be position:relative + isolation:isolate.
 * An <img> (not background-image) so it lazy-loads when the section nears the viewport.
 */
export const Wallpaper: React.FC<Props> = ({ src, scrim = 0.5, tone = 'dark', pos = 'center', tint, drift = true, tile }) => {
  const rgb = tone === 'dark' ? '9 10 20' : tone === 'light' ? '255 255 255' : tone;
  return (
    <div
      className={`${styles.wp} ${drift ? styles.drift : ''}`}
      aria-hidden="true"
      style={{ '--scrim': scrim, '--scrim-c': rgb, '--tint': tint ?? 'transparent' } as React.CSSProperties}
    >
      {tile ? (
        <div className={styles.tile} style={{ backgroundImage: `url(${src})`, backgroundSize: `${tile}px auto` }} />
      ) : (
        <img src={src} alt="" loading="lazy" decoding="async" style={{ objectPosition: pos }} />
      )}
    </div>
  );
};
