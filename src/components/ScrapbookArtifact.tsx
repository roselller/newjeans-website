import React from 'react';
import { motion } from 'motion/react';
import { useLightbox } from '@/context/LightboxContext';
import { thumb } from '@/data/thumb';
import styles from './ScrapbookArtifact.module.css';

export type ArtifactVariant = 'polaroid' | 'sticker' | 'clipping' | 'cutout';
export type TapeStyle = 'cream' | 'pink' | 'blue' | 'lime' | 'gold' | 'none';

export interface ScrapbookArtifactProps {
  src: string;
  title: string;
  source?: string;
  caption?: string;
  date?: string;
  variant?: ArtifactVariant;
  tape?: TapeStyle;
  rotate?: number;
  className?: string;
  style?: React.CSSProperties;
  interactive?: boolean;
}

export const ScrapbookArtifact: React.FC<ScrapbookArtifactProps> = ({
  src,
  title,
  source,
  caption,
  date,
  variant = 'clipping',
  tape = 'cream',
  rotate = -3,
  className = '',
  style,
  interactive = true,
}) => {
  const { open } = useLightbox();

  const inner = (
    <>
      {tape !== 'none' && (variant === 'polaroid' || variant === 'clipping') && (
        <span
          className={`${styles.tape} ${styles[`tape_${tape}`]}`}
          aria-hidden="true"
        />
      )}
      <img decoding="async" src={thumb(src)} alt={interactive ? title : ''} className={styles.img} loading="lazy" />
      {(caption || date) && (
        <span className={styles.meta}>
          {caption && <span className={styles.handNote}>{caption}</span>}
          {date && <span className={styles.dateStamp}>{date}</span>}
        </span>
      )}
    </>
  );

  const cls = `${styles.root} ${styles[variant]} ${className}`;

  if (!interactive) {
    return (
      <div
        className={cls}
        aria-hidden="true"
        style={{ '--sb-rot': `${rotate}deg`, ...style } as React.CSSProperties}
      >
        {inner}
      </div>
    );
  }

  return (
    <motion.button
      type="button"
      className={cls}
      style={{ '--sb-rot': `${rotate}deg`, ...style } as React.CSSProperties}
      initial={{ rotate }}
      whileHover={{ y: -6, rotate: 0, scale: 1.04, zIndex: 20 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      onClick={() => open({ kind: 'image', src, title, date, source })}
    >
      <span className="sr-only">Inspect {title}. </span>
      {inner}
    </motion.button>
  );
};
