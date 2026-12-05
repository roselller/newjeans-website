import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { allUrls, byName } from '@/data/assetIndex';
import { photosBetween } from '@/data/feed';

import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import { ScrapbookArtifact } from '@/components/ScrapbookArtifact';
import { DesktopWindow } from './DesktopWindow';
import { PhotoBoothApp } from './PhotoBoothApp';
import styles from './Era2DittoOmg.module.css';

type WinId =
  | 'ditto'
  | 'catalogue'
  | 'winter'
  | 'room722'
  | 'photos'
  | 'video'
  | 'cameraroll'
  | 'photobooth';

interface WindowDef {
  id: WinId;
  label: string;
  icon: string;
  title: string;
  anchorId?: string;
  initialPos: { x: number; y: number };
  width: number;
}

// Right-side macOS desktop folder/file icons matching real newjeans.kr v2
const RIGHT_ICONS: WindowDef[] = [
  {
    id: 'catalogue',
    label: 'OMG.catalogue',
    icon: byName('v2Main', 'icon-folder-1.png'),
    title: 'OMG.catalogue: Motion Posters',
    anchorId: 's-omg',
    initialPos: { x: 690, y: 22 },
    width: 396,
  },
  {
    id: 'winter',
    label: 'Winter Marks',
    icon: byName('v2Main', 'icon-folder-2.png'),
    title: 'Winter Marks: Logo Archive',
    initialPos: { x: 250, y: 120 },
    width: 470,
  },
  {
    id: 'room722',
    label: 'Room 722',
    icon: byName('v2Main', 'icon-folder-1.png'),
    title: 'Room 722: 2023 Season’s Greetings',
    initialPos: { x: 300, y: 140 },
    width: 510,
  },
  {
    id: 'photos',
    label: 'Photos',
    icon: byName('v2Main', 'icon-img.png'),
    title: 'Winter Editorial Spreads',
    initialPos: { x: 360, y: 130 },
    width: 490,
  },
  {
    id: 'video',
    label: 'OMG_Loop.mov',
    icon: byName('v2Main', 'icon-video.png'),
    title: 'OMG_Loop.mov: QuickTime',
    initialPos: { x: 400, y: 140 },
    width: 450,
  },
  {
    id: 'cameraroll',
    label: 'Camera Roll',
    icon: byName('v2Main', 'icon-img.png'),
    title: 'IMG_202212: Winter Feed',
    initialPos: { x: 270, y: 96 },
    width: 530,
  },
];

// Featured sculptural objects directly on the snow (Digicam bottom-left + Winter Comes Melody Card bottom-right)
const ALL_WINDOW_DEFS: Record<WinId, WindowDef> = {
  ditto: {
    id: 'ditto',
    label: 'Ditto.card',
    icon: byName('v2Main', 'icon-melody-card.gif'),
    title: 'Ditto: Melody Card (2022.12.19)',
    anchorId: 's-ditto',
    initialPos: { x: 18, y: 158 },
    width: 308,
  },
  photobooth: {
    id: 'photobooth',
    label: 'Photo Booth',
    icon: byName('v2Main', 'icon-photo-booth.png'),
    title: 'Photo Booth: Strip Studio',
    initialPos: { x: 260, y: 74 },
    width: 630,
  },
  ...Object.fromEntries(RIGHT_ICONS.map((d) => [d.id, d])),
} as Record<WinId, WindowDef>;

const OMG_POSTERS = [
  { name: 'Minji', src: byName('hooyounghoo', 'poster_mj.gif') },
  { name: 'Hanni', src: byName('hooyounghoo', 'poster_hn.gif') },
  { name: 'Danielle', src: byName('hooyounghoo', 'poster_dn.gif') },
  { name: 'Haerin', src: byName('hooyounghoo', 'poster_hr.gif') },
  { name: 'Hyein', src: byName('hooyounghoo', 'poster_hi.gif') },
];

const WINTER_MARKS = [
  byName('hooyounghoo', 'NJ-winter-logo-1.gif'),
  ...allUrls('hooyounghoo', (n) => n.startsWith('NJ-winter-logo-0')),
];

const SG_2023 = allUrls('pressRoom').slice(0, 12);
const BUNNIES_CLUB_23 = byName('jp2', 'fclogo_color.png');
const WINTER_STICKER_A = allUrls('v2PbNewJeans')[0];
const WINTER_STICKER_B = allUrls('v2PbNudake')[0];

const SNOWFLAKES = [
  { l: '6%', t: '12%', s: 5, d: '6s' },
  { l: '19%', t: '38%', s: 4, d: '8s' },
  { l: '32%', t: '14%', s: 5, d: '7s' },
  { l: '48%', t: '26%', s: 4, d: '9s' },
  { l: '62%', t: '16%', s: 6, d: '6.5s' },
  { l: '76%', t: '34%', s: 4, d: '7.5s' },
  { l: '88%', t: '12%', s: 5, d: '8s' },
  { l: '14%', t: '72%', s: 5, d: '7.2s' },
  { l: '70%', t: '68%', s: 4, d: '8.5s' },
];

export const Era2DittoOmg: React.FC = () => {
  // Ditto and OMG.catalogue start open per the design brief
  const [openIds, setOpenIds] = useState<WinId[]>(['ditto', 'catalogue']);
  const [isCompact, setIsCompact] = useState<boolean>(false);
  const desktopRef = useRef<HTMLDivElement | null>(null);
  const { open } = useLightbox();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)');
    setIsCompact(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsCompact(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const openOrFocus = (id: WinId) => {
    setOpenIds((prev) => [...prev.filter((x) => x !== id), id]);
  };

  const closeWin = (id: WinId) => {
    setOpenIds((prev) => prev.filter((x) => x !== id));
  };

  const winterFeed = photosBetween('ditto-omg');
  const winterGallery = useMemo(
    () =>
      winterFeed.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [winterFeed],
  );

  const renderContent = (id: WinId) => {
    switch (id) {
      case 'ditto':
        return (
          <div className={styles.dittoContent}>
            <div className={styles.dittoBanner}>
              <span className={styles.berryTag}>PRE-RELEASE SINGLE · 2022.12.19</span>
              <h3 className={styles.dittoCardTitle}>Ditto</h3>
              <p className={styles.fellItalic}>
                Side A &amp; Side B: shot on VHS in wintry Ban Heesoo’s classroom.
              </p>
            </div>
            <div className={styles.dittoMediaGrid}>
              <button
                type="button"
                className={styles.mediaCardBtn}
                onClick={() =>
                  open({
                    kind: 'image',
                    src: byName('hooyounghoo', 'Ditto-Lyrics.gif'),
                    title: 'Ditto kinetic title study',
                    source: 'hooyounghoo.com',
                  })
                }
 aria-label="Ditto animated typography"
>
                <img loading="lazy" decoding="async" src={byName('hooyounghoo', 'Ditto-Lyrics.gif')} alt="Ditto animated typography" />
              </button>
              <button
                type="button"
                className={styles.mediaCardBtn}
                onClick={() =>
                  open({
                    kind: 'image',
                    src: byName('hooyounghoo', 'NJ_snowbunny_motion_poster_date_landscape.gif'),
                    title: 'Snow bunny date motion poster',
                    source: 'hooyounghoo.com',
                  })
                }
 aria-label="Snow bunny motion poster"
>
                <img loading="lazy" decoding="async"
                  src={byName('hooyounghoo', 'NJ_snowbunny_motion_poster_date_landscape.gif')}
                  alt="Snow bunny motion poster"
                />
              </button>
            </div>
            <button
              type="button"
              className={styles.wideMediaBtn}
              onClick={() =>
                open({
                  kind: 'image',
                  src: byName('nayeon', 'NJ_postcard_motion_poster_15mb.gif'),
                  title: 'Winter postcard motion poster',
                  source: 'nayeon-kim.com',
                })
              }
 aria-label="Winter postcard motion poster"
>
              <img loading="lazy" decoding="async"
                src={byName('nayeon', 'NJ_postcard_motion_poster_15mb.gif')}
                alt="Winter postcard motion poster"
              />
            </button>
          </div>
        );

      case 'catalogue':
        return (
          <div className={styles.catContent}>
            <div className={styles.catHeader}>
              <span className={styles.pineTag}>1ST SINGLE ALBUM · 2023.01.02</span>
              <p className={styles.fellItalic}>
                Five animated member motion posters from hooyounghoo.com. Click any poster to view
                full screen.
              </p>
            </div>
            <div className={styles.posterGrid}>
              {OMG_POSTERS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  className={styles.posterTile}
                  onClick={() =>
                    open(
                      { kind: 'image', src: p.src, title: `OMG Motion Poster: ${p.name}`, source: 'hooyounghoo.com' },
                      OMG_POSTERS.map((x) => ({
                        kind: 'image' as const,
                        src: x.src,
                        title: `OMG Motion Poster: ${x.name}`,
                        source: 'hooyounghoo.com',
                      })),
                      idx,
                    )
                  }
                >
                  <img loading="lazy" decoding="async" src={p.src} alt={`OMG motion poster ${p.name}`} />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        );

      case 'winter':
        return (
          <div className={styles.marksGrid}>
            {WINTER_MARKS.map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.markTile}
                onClick={() =>
                  open({ kind: 'image', src, title: `Winter Mark 0${i + 1}`, source: 'hooyounghoo.com' })
                }
 aria-label={`Winter logo mark ${i + 1}`}
>
                <img loading="lazy" decoding="async" src={src} alt={`Winter logo mark ${i + 1}`} />
              </button>
            ))}
          </div>
        );

      case 'room722':
        return (
          <div className={styles.roomContent}>
            <p className={styles.fellItalic}>
              Welcome to Room 722: 2023 Season’s Greetings door hanger, key tag &amp; desk diary.
            </p>
            <div className={styles.roomLoops}>
              <img loading="lazy" decoding="async" src={byName('nayeon', 'nj_sg_doorhanger.gif')} alt="Room 722 door hanger loop" />
              <img loading="lazy" decoding="async" src={byName('nayeon', 'nj_sg_keyring.gif')} alt="Room 722 key tag loop" />
            </div>
            <div className={styles.sgThumbs}>
              {SG_2023.slice(0, 6).map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={styles.sgThumbBtn}
                  onClick={() =>
                    open({ kind: 'image', src, title: `2023 Season's Greetings #${i + 1}`, source: 'press-room.kr' })
                  }
                >
                  <img decoding="async" src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        );

      case 'photos':
        return (
          <div className={styles.sgThumbs}>
            {SG_2023.slice(4, 12).map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.sgThumbBtn}
                onClick={() =>
                  open({ kind: 'image', src, title: `Winter Editorial ${i + 1}`, source: 'press-room.kr' })
                }
              >
                <img decoding="async" src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        );

      case 'video':
        return (
          <div className={styles.videoWin}>
            <AutoVideo
              src="/media/vid/v2-game-bg.mp4"
              label="Winter desktop video loop"
              className={styles.qtVideo}
            />
            <div className={styles.videoRow}>
              <img loading="lazy" decoding="async" src={byName('nayeon', 'ador_nj_albummotion_loop.gif')} alt="Album motion loop" />
              <img loading="lazy" decoding="async" src={byName('nayeon', 'cake_bunny.gif')} alt="Cake bunny loop" />
            </div>
          </div>
        );

      case 'cameraroll':
        return (
          <div className={styles.camGrid}>
            {winterFeed.map((p, idx) => (
              <button
                key={p.key}
                type="button"
                className={styles.camCell}
                onClick={() => open(winterGallery[idx], winterGallery, idx)}
              >
                <img decoding="async" src={p.src} alt="" loading="lazy" />
                <span>IMG_{p.date.replace(/-/g, '')}</span>
              </button>
            ))}
          </div>
        );

      case 'photobooth':
        return <PhotoBoothApp />;
    }
  };

  const tapedDesktopPrints = [
    { pick: winterFeed[0], dateText: 'December 19, 2022', rot: -6, cls: styles.deskPrint1 },
    { pick: winterFeed[4], dateText: 'January 2, 2023', rot: 4, cls: styles.deskPrint2 },
    { pick: winterFeed[8], dateText: 'January 26, 2023', rot: -3, cls: styles.deskPrint3 },
  ];

  return (
    <section id="e2" className={styles.era} aria-label="Era 2: Ditto & OMG winter desktop">
      {/* Unobstructed bright snowy cabin & bunny video matching real newjeans.kr v2 */}
      <AutoVideo
        src="/media/vid/v2-snow-bg.mp4"
        label="Snowy winter cabin desktop video"
        className={styles.snowBg}
      />
      <div className={styles.snowSkyScrim} aria-hidden="true" />

      {SNOWFLAKES.map((sf, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`${styles.snowflake} float-gentle`}
          style={
            {
              left: sf.l,
              top: sf.t,
              width: sf.s,
              height: sf.s,
              '--dur': sf.d,
              '--amp': '16px',
            } as React.CSSProperties
          }
        />
      ))}

      {/* Full-bleed authentic v2 snowy desktop */}
      <div ref={desktopRef} className={styles.desktopStage}>
        {/* Whisper-clean editorial title tucked in top-left sky so center cabin & bunny stay open */}
        <header className={styles.skyTitle}>
          <span className={styles.eraStamp}>ERA 02 · DEC 2022 to JAN 2023 · NEWJEANS.KR V2</span>
          <h2 className={styles.titleRow}>
            <span className={styles.dittoScript}>Ditto</span>
            <span className={styles.omgAmp}>&amp; OMG</span>
          </h2>
          <div className={styles.skyActions}>
            <button
              type="button"
              className={styles.skyBtn}
              onClick={() => openOrFocus('photobooth')}
            >
              Open Photo Booth
            </button>
            <button
              type="button"
              className={styles.skyBtnGhost}
              onClick={() => setOpenIds(['ditto', 'catalogue'])}
            >
              Reset
            </button>
            <button
              type="button"
              className={styles.skyBtnGhost}
              onClick={() => setOpenIds([])}
            >
              Show Snow
            </button>
          </div>
        </header>

        {/* RIGHT-SIDE macOS folder & file icons in authentic neon-green desktop labels */}
        <div className={styles.rightIconRail} role="toolbar" aria-label="Winter desktop icons">
          {RIGHT_ICONS.map((ic) => {
            const isOpen = openIds.includes(ic.id);
            return (
              <button
                key={ic.id}
                type="button"
                className={`${styles.macIcon} ${isOpen ? styles.macIconOpen : ''}`}
                onClick={() => openOrFocus(ic.id)}
                aria-pressed={isOpen}
              >
                <img loading="lazy" decoding="async" src={ic.icon} alt="" className={styles.macIconImg} />
                <span className={styles.macIconLabel}>{ic.label}</span>
              </button>
            );
          })}
        </div>

        {/* BOTTOM-LEFT ON THE SNOW: Giant sticker-bombed silver digicam -> Photo Booth */}
        {!isCompact && (
          <motion.button
            type="button"
            className={styles.snowCameraBtn}
            whileHover={{ y: -8, scale: 1.04, rotate: -1.5 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            onClick={() => openOrFocus('photobooth')}
          >
            <img loading="lazy" decoding="async"
              src={byName('v2Main', 'icon-photo-booth.png')}
              alt="Sticker-bombed NewJeans Photo Booth silver camera"
              className={styles.snowCameraImg}
            />
            <span className={styles.objectTag}>PHOTO BOOTH</span>
          </motion.button>
        )}

        {/* BOTTOM-RIGHT ON THE SNOW: Large animated NEWJEANS WINTER COMES Melody Card -> Ditto */}
        {!isCompact && (
          <motion.button
            type="button"
            className={styles.snowMelodyBtn}
            whileHover={{ y: -10, scale: 1.04, rotate: 2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            onClick={() => openOrFocus('ditto')}
 aria-label="NewJeans Winter Comes animated Melody Card"
>
            <img loading="lazy" decoding="async"
              src={byName('v2Main', 'icon-melody-card.gif')}
              alt="NewJeans Winter Comes animated Melody Card"
              className={styles.snowMelodyImg}
            />
          </motion.button>
        )}

        {/* 3 Taped prints pinned delicately along the snowy desktop */}
        {!isCompact &&
          tapedDesktopPrints.map((tp) =>
            tp.pick ? (
              <button
                key={tp.pick.key}
                type="button"
                className={`taped-print ${styles.deskPrint} ${tp.cls}`}
                style={{ transform: `rotate(${tp.rot}deg)` }}
                onClick={() =>
                  open({
                    kind: 'image',
                    src: tp.pick.src,
                    title: `${tp.pick.acct} · ${tp.pick.date}`,
                    date: tp.pick.stamp,
                    source: tp.pick.acct,
                  })
                }
                aria-label={`View taped winter print from ${tp.dateText}`}
              >
                <span className="taped-print-tape" aria-hidden="true" />
                <img decoding="async" src={tp.pick.src} alt="" className={styles.deskPrintImg} loading="lazy" />
                <span className={styles.scriptDate}>{tp.dateText}</span>
              </button>
            ) : null,
          )}

        {/* Tactile vinyl winter scrapbook stickers pasted directly on the desktop */}
        {!isCompact && (
          <>
            <ScrapbookArtifact
              src={BUNNIES_CLUB_23}
              title="2023 Bunnies Club Collector Badge"
              source="newjeans.jp"
              variant="sticker"
              rotate={-9}
              className={styles.snowStickerClub}
            />
            {WINTER_STICKER_A && (
              <ScrapbookArtifact
                src={WINTER_STICKER_A}
                title="Ditto / OMG Vinyl Sticker"
                source="newjeans.kr v2 Photo Booth"
                variant="sticker"
                rotate={11}
                className={styles.snowStickerA}
              />
            )}
            {WINTER_STICKER_B && (
              <ScrapbookArtifact
                src={WINTER_STICKER_B}
                title="NUDAKE × NewJeans Cake Sticker"
                source="newjeans.kr v2 Photo Booth"
                variant="sticker"
                rotate={-7}
                className={styles.snowStickerB}
              />
            )}
          </>
        )}

        {/* Compact mobile quick objects bar */}
        {isCompact && (
          <div className={styles.mobileObjects}>
            <button
              type="button"
              className={styles.mobileObjBtn}
              onClick={() => openOrFocus('photobooth')}
            >
              <img loading="lazy" decoding="async" src={byName('v2Main', 'icon-photo-booth.png')} alt="" />
              <span>Photo Booth</span>
            </button>
            <button
              type="button"
              className={styles.mobileObjBtn}
              onClick={() => openOrFocus('ditto')}
            >
              <img loading="lazy" decoding="async" src={byName('v2Main', 'icon-melody-card.gif')} alt="" />
              <span>Ditto Card</span>
            </button>
          </div>
        )}

        {/* Draggable macOS sepia windows floating cleanly over the snowy desktop */}
        <div className={isCompact ? styles.compactStack : styles.windowsLayer}>
          <AnimatePresence>
            {openIds.map((id, idx) => {
              const def = ALL_WINDOW_DEFS[id];
              if (!def) return null;
              return (
                <DesktopWindow
                  key={id}
                  id={id}
                  title={def.title}
                  anchorId={def.anchorId}
                  zIndex={12 + idx}
                  initialPos={def.initialPos}
                  width={def.width}
                  isCompact={isCompact}
                  boundsRef={desktopRef}
                  onFocus={(wid) => openOrFocus(wid as WinId)}
                  onClose={(wid) => closeWin(wid as WinId)}
                >
                  {renderContent(id)}
                </DesktopWindow>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Mobile taped prints strip */}
        {isCompact && (
          <div className={styles.mobilePrints}>
            {tapedDesktopPrints.map((tp) =>
              tp.pick ? (
                <button
                  key={tp.pick.key}
                  type="button"
                  className={`taped-print ${styles.mobilePrint}`}
                  onClick={() =>
                    open({
                      kind: 'image',
                      src: tp.pick.src,
                      title: `${tp.pick.acct} · ${tp.pick.date}`,
                      date: tp.pick.stamp,
                      source: tp.pick.acct,
                    })
                  }
                >
                  <span className="taped-print-tape" aria-hidden="true" />
                  <img decoding="async" src={tp.pick.src} alt="" className={styles.deskPrintImg} loading="lazy" />
                  <span className={styles.scriptDate}>{tp.dateText}</span>
                </button>
              ) : null,
            )}
          </div>
        )}
      </div>
    </section>
  );
};
