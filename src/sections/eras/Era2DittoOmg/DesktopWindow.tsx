import React, { useState } from 'react';
import { motion, useDragControls } from 'motion/react';
import styles from './Era2DittoOmg.module.css';

interface DesktopWindowProps {
  id: string;
  title: string;
  anchorId?: string;
  zIndex: number;
  initialPos: { x: number; y: number };
  width: number;
  isCompact: boolean;
  boundsRef: React.RefObject<HTMLDivElement | null>;
  onFocus: (id: string) => void;
  onClose: (id: string) => void;
  children: React.ReactNode;
}

export const DesktopWindow: React.FC<DesktopWindowProps> = ({
  id,
  title,
  anchorId,
  zIndex,
  initialPos,
  width,
  isCompact,
  boundsRef,
  onFocus,
  onClose,
  children,
}) => {
  const dragControls = useDragControls();
  const [expanded, setExpanded] = useState(false);

  if (isCompact) {
    return (
      <motion.article
        id={anchorId}
        className={styles.compactWindow}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      >
        <div className={styles.titleBar}>
          <div className={styles.trafficLights}>
            <button
              type="button"
              className={`${styles.light} ${styles.lightRed}`}
              onClick={() => onClose(id)}
              aria-label={`Close ${title}`}
            />
            <span className={`${styles.light} ${styles.lightYellow}`} aria-hidden="true" />
            <span className={`${styles.light} ${styles.lightGreen}`} aria-hidden="true" />
          </div>
          <span className={styles.winTitle}>{title}</span>
          <span className={styles.winBadge}>WINDOW</span>
        </div>
        <div className={styles.winBody}>{children}</div>
      </motion.article>
    );
  }

  return (
    <motion.article
      id={anchorId}
      className={styles.window}
      drag
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={boundsRef}
      dragElastic={0.04}
      dragMomentum={false}
      style={{
        left: expanded ? 28 : initialPos.x,
        top: expanded ? 28 : initialPos.y,
        width: expanded ? 'calc(100% - 56px)' : width,
        zIndex,
      }}
      initial={{ opacity: 0, scale: 0.92, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      onPointerDown={() => onFocus(id)}
      data-window-id={id}
    >
      <div
        className={styles.titleBar}
        onPointerDown={(e) => {
          onFocus(id);
          dragControls.start(e);
        }}
        title="Drag title bar to move window"
      >
        <div className={styles.trafficLights} onPointerDown={(e) => e.stopPropagation()}>
          <button
            type="button"
            className={`${styles.light} ${styles.lightRed}`}
            onClick={() => onClose(id)}
            aria-label={`Close ${title}`}
          />
          <button
            type="button"
            className={`${styles.light} ${styles.lightYellow}`}
            onClick={() => onClose(id)}
            aria-label={`Minimize ${title}`}
          />
          <button
            type="button"
            className={`${styles.light} ${styles.lightGreen}`}
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? `Restore ${title}` : `Expand ${title}`}
          />
        </div>
        <span className={styles.winTitle}>{title}</span>
        <span className={styles.dragCue}>⋮⋮ DRAG</span>
      </div>
      <div className={styles.winBody}>{children}</div>
    </motion.article>
  );
};
