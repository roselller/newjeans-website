import React, { useEffect, useRef } from 'react';

interface AutoVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  label?: string;
}

/**
 * Accessible inline muted autoplay video loop that pauses when scrolled
 * outside the viewport and respects prefers-reduced-motion.
 */
export const AutoVideo: React.FC<AutoVideoProps> = ({ src, label, className, style, ...rest }) => {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.pause();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const p = el.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { rootMargin: '240px 0px' },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={className}
      style={style}
      {...rest}
    />
  );
};
