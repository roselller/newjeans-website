import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Trash2, X } from 'lucide-react';
import { allUrls, byName } from '@/data/assetIndex';
import styles from './Era2DittoOmg.module.css';

interface PlacedSticker {
  uid: number;
  src: string;
  x: number;
  y: number;
  rot: number;
}

const PB_MEMBERS = [
  { key: 'MJ', name: 'Minji', code: '01' },
  { key: 'HN', name: 'Hanni', code: '02' },
  { key: 'DN', name: 'Danielle', code: '03' },
  { key: 'HR', name: 'Haerin', code: '04' },
  { key: 'HI', name: 'Hyein', code: '05' },
];

const PACKS = {
  Stickers: allUrls('v2PbStickers').slice(0, 18),
  NewJeans: allUrls('v2PbNewJeans').slice(0, 17),
  Nudake: allUrls('v2PbNudake').slice(0, 18),
} as const;

type PackName = keyof typeof PACKS;

export const PhotoBoothApp: React.FC = () => {
  const [memberIdx, setMemberIdx] = useState(0);
  const [pose, setPose] = useState<'01' | '02'>('01');
  const [frameNum, setFrameNum] = useState(1);
  const [pack, setPack] = useState<PackName>('Stickers');
  const [placed, setPlaced] = useState<PlacedSticker[]>([]);
  const nextUid = useRef(1);
  const stripRef = useRef<HTMLDivElement | null>(null);

  const member = PB_MEMBERS[memberIdx];
  const photoUrl = useMemo(
    () => byName('v2PbMembers', `PB_${pose}_${member.code}_${member.key}.png`),
    [pose, member.code, member.key],
  );
  const frameTop = useMemo(
    () => byName('v2PbFrames', `${frameNum}_Frame_1800_Top.png`),
    [frameNum],
  );
  const frameBottom = useMemo(
    () => byName('v2PbFrames', `${frameNum}_Frame_1800_Bottom.png`),
    [frameNum],
  );

  const addSticker = (src: string) => {
    const id = nextUid.current++;
    const x = 35 + ((id * 37) % 130);
    const y = 40 + ((id * 53) % 210);
    const rot = ((id * 19) % 25) - 12;
    setPlaced((prev) => [...prev, { uid: id, src, x, y, rot }]);
  };

  const removeSticker = (uid: number) => {
    setPlaced((prev) => prev.filter((s) => s.uid !== uid));
  };

  const saveSnapshot = async () => {
    const strip = stripRef.current;
    if (!strip) return;
    const canvas = document.createElement('canvas');
    const W = 600;
    const H = 900;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    try {
      ctx.fillStyle = '#FBF6EC';
      ctx.fillRect(0, 0, W, H);
      const [pImg, topImg, botImg] = await Promise.all([
        loadImg(photoUrl),
        loadImg(frameTop),
        loadImg(frameBottom),
      ]);
      // Two classic strip frames stacked cleanly
      ctx.drawImage(pImg, 36, 130, W - 72, 315);
      ctx.drawImage(pImg, 36, 462, W - 72, 315);
      ctx.drawImage(topImg, 0, 0, W, 124);
      ctx.drawImage(botImg, 0, H - 124, W, 124);

      const stripRect = strip.getBoundingClientRect();
      const stickerEls = strip.querySelectorAll<HTMLElement>('[data-pb-sticker]');
      for (const el of stickerEls) {
        const src = el.getAttribute('data-pb-sticker') || '';
        const r = el.getBoundingClientRect();
        const sx = ((r.left - stripRect.left) / stripRect.width) * W;
        const sy = ((r.top - stripRect.top) / stripRect.height) * H;
        const sw = (r.width / stripRect.width) * W;
        const sh = (r.height / stripRect.height) * H;
        const sImg = await loadImg(src);
        ctx.drawImage(sImg, sx, sy, sw, sh);
      }

      const link = document.createElement('a');
      link.download = `newjeans-photobooth-${member.name.toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      // ignore cross-origin failures gracefully
    }
  };

  return (
    <div className={styles.pbWrap}>
      <div className={styles.pbStageCol}>
        <div ref={stripRef} className={styles.pbStrip} aria-label="Photo booth strip canvas">
          <img loading="lazy" decoding="async" src={frameTop} alt="" className={styles.pbFrameTop} />
          <div className={styles.pbPhotos}>
            <img loading="lazy" decoding="async" src={photoUrl} alt={`${member.name} photo booth pose ${pose}`} className={styles.pbPhoto} />
            <img loading="lazy" decoding="async" src={photoUrl} alt="" aria-hidden="true" className={styles.pbPhoto} />
          </div>
          <img loading="lazy" decoding="async" src={frameBottom} alt="" className={styles.pbFrameBot} />

          {placed.map((st) => (
            <motion.div
              key={st.uid}
              data-pb-sticker={st.src}
              className={styles.pbPlaced}
              drag
              dragConstraints={stripRef}
              dragMomentum={false}
              initial={{ scale: 0.4, opacity: 0, rotate: st.rot }}
              animate={{ scale: 1, opacity: 1, rotate: st.rot }}
              style={{ left: st.x, top: st.y }}
              whileDrag={{ scale: 1.12, zIndex: 20 }}
            >
              <img loading="lazy" decoding="async" src={st.src} alt="Placed sticker" draggable={false} />
              <button
                type="button"
                className={styles.pbStickerDel}
                onClick={(e) => {
                  e.stopPropagation();
                  removeSticker(st.uid);
                }}
                aria-label="Remove sticker"
              >
                <X size={11} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className={styles.pbActions}>
          <button
            type="button"
            className={styles.pbActionBtn}
            onClick={() => setPlaced([])}
            disabled={placed.length === 0}
          >
            <Trash2 size={14} /> Clear ({placed.length})
          </button>
          <button type="button" className={styles.pbSaveBtn} onClick={saveSnapshot}>
            <Download size={14} /> Save PNG
          </button>
        </div>
      </div>

      <div className={styles.pbControls}>
        <div>
          <span className={styles.pbLabel}>1. MEMBER &amp; POSE</span>
          <div className={styles.pbChips}>
            {PB_MEMBERS.map((m, idx) => (
              <button
                key={m.key}
                type="button"
                className={`${styles.pbChip} ${idx === memberIdx ? styles.pbChipOn : ''}`}
                onClick={() => setMemberIdx(idx)}
              >
                {m.name}
              </button>
            ))}
            <button
              type="button"
              className={`${styles.pbChip} ${pose === '01' ? styles.pbChipPine : ''}`}
              onClick={() => setPose((p) => (p === '01' ? '02' : '01'))}
            >
              Pose {pose === '01' ? 'A' : 'B'}
            </button>
          </div>
        </div>

        <div>
          <span className={styles.pbLabel}>2. FRAME STRIP (1–9)</span>
          <div className={styles.pbFrameRow}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button
                key={n}
                type="button"
                className={`${styles.pbFrameBtn} ${n === frameNum ? styles.pbFrameBtnOn : ''}`}
                onClick={() => setFrameNum(n)}
                aria-label={`Select photo booth frame ${n}`}
              >
                <img loading="lazy" decoding="async" src={byName('v2PbFrames', `${n}_frame_thumbnail_2X.png`)} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className={styles.pbPackTabs} role="tablist" aria-label="Sticker packs">
            {(['Stickers', 'NewJeans', 'Nudake'] as PackName[]).map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={pack === name}
                className={`${styles.pbTab} ${pack === name ? styles.pbTabOn : ''}`}
                onClick={() => setPack(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <p className={styles.pbHint}>Tap a sticker to stamp it, then drag it anywhere on the strip.</p>
          <div className={styles.pbStickerGrid}>
            {PACKS[pack].map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.pbStickerBtn}
                onClick={() => addSticker(src)}
                aria-label={`Add ${pack} sticker ${i + 1}`}
              >
                <img decoding="async" src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
