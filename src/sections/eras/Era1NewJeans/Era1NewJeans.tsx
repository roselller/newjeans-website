import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Layers, Play, Volume2, VolumeX } from 'lucide-react';
import { allUrls, byName } from '@/data/assetIndex';
import { photosBetween } from '@/data/feed';

import { useAudio } from '@/context/AudioContext';
import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import { ScrapbookArtifact } from '@/components/ScrapbookArtifact';
import { Conveyor } from '@/components/Conveyor';
import { SET_BUNNY, SET_MIXED } from '@/data/stickerSets';
import styles from './Era1NewJeans.module.css';

const ID_MEMBERS = [
  { key: 'minji', label: 'Minji' },
  { key: 'hanni', label: 'Hanni' },
  { key: 'danielle', label: 'Danielle' },
  { key: 'haerin', label: 'Haerin' },
  { key: 'hyein', label: 'Hyein' },
] as const;

const DEBUT_CLIPS = [
  { id: 'debut1', src: '/media/vid/feed/debut1.mp4', label: 'Teaser 01 · Minji', date: '2022.07.22 00:00' },
  { id: 'debut2', src: '/media/vid/feed/debut2.mp4', label: 'Teaser 02 · Hanni', date: '2022.07.22 00:01' },
  { id: 'debut3', src: '/media/vid/feed/debut3.mp4', label: 'Teaser 03 · Danielle', date: '2022.07.22 00:02' },
  { id: 'debut4', src: '/media/vid/feed/debut4.mp4', label: 'Teaser 04 · Haerin', date: '2022.07.22 00:03' },
  { id: 'debut5', src: '/media/vid/feed/debut5.mp4', label: 'Teaser 05 · Hyein', date: '2022.07.22 00:04' },
];

// Authentic 2x3 newjeans.kr v1 service menu (exact sculpted icons above glossy lime gel pills)
const V1_SERVICES = [
  { label: 'ID Card', href: '#idcard', icon: byName('v1', 'id-card-icon.png') },
  { label: 'Attention', href: '#s-attention', icon: byName('v1', 'pick-my-outfits-icon.png') },
  { label: 'Hype Boy', href: '#s-hypeboy', icon: byName('v1', 'shop-icon.png') },
  { label: 'Moving Photos', href: '#moving-logos', icon: byName('v1', 'moving-photos-icon.png') },
  { label: 'My Album', href: '#s-cookie', icon: byName('v1', 'my-album-icon.png') },
  { label: 'Phoning', href: '#phoning', icon: byName('v1', 'phoning-icon.png') },
];

const SFX_CLICK = '/media/audio/newjeans-kr-1-sound-1.mp3';
const SFX_FLIP = '/media/audio/newjeans-kr-1-sound-2.mp3';
const CHIPTUNE = '/media/audio/newjeans-kr-1-chiptune.mp3';

const ALBUM_PILES = [
  {
    id: 's-attention',
    trackNo: '01',
    title: 'Attention',
    release: '2022.07.22 · Surprise MV',
    sleeves: allUrls('igAttention'),
    credit: '@hwgyousun',
  },
  {
    id: 's-hypeboy',
    trackNo: '02',
    title: 'Hype Boy',
    release: '2022.07.23 · 4 Member MVs',
    sleeves: allUrls('igHypeBoy'),
    credit: '@hwgyousun',
  },
  {
    id: 's-cookie',
    trackNo: '03',
    title: 'Cookie',
    release: '2022.08.01 · EP Release',
    sleeves: allUrls('igCookie'),
    credit: '@hwgyousun',
  },
  {
    id: 's-hurt',
    trackNo: '04',
    title: 'Hurt',
    release: '2022.07.25 · Ballad MV',
    sleeves: allUrls('igHurt'),
    credit: '@hwgyousun',
  },
];

const MOVING_LOGOS = [
  { src: byName('hooyounghoo', 'NJ_logo1_1080_landscape.gif'), label: 'Logo Motion 01', credit: 'hooyounghoo.com' },
  { src: byName('hooyounghoo', 'NJ_logo2_landscape.gif'), label: 'Logo Motion 02', credit: 'hooyounghoo.com' },
  { src: byName('hooyounghoo', 'NJ_logo3_landscape.gif'), label: 'Logo Motion 03', credit: 'hooyounghoo.com' },
  { src: byName('hooyounghoo', 'NJ_logo4_landscape.gif'), label: 'Logo Motion 04', credit: 'hooyounghoo.com' },
  { src: byName('hooyounghoo', 'NJ_logo5_landscape.gif'), label: 'Logo Motion 05', credit: 'hooyounghoo.com' },
  { src: byName('nakyung', 'a.gif'), label: 'Neon Study A', credit: 'nakyungkim.com' },
  { src: byName('nakyung', 'b.gif'), label: 'Neon Study B', credit: 'nakyungkim.com' },
  { src: byName('nakyung', 'c.gif'), label: 'Neon Study C', credit: 'nakyungkim.com' },
  { src: byName('nakyung', 'd.gif'), label: 'Neon Study D', credit: 'nakyungkim.com' },
  { src: byName('nakyung', 'e.gif'), label: 'Neon Study E', credit: 'nakyungkim.com' },
  { src: byName('nakyung', 'f.gif'), label: 'Neon Study F', credit: 'nakyungkim.com' },
];

const MEMBER_STICKERS = allUrls('lkMembers');
const ODD_POSTERS = allUrls('odd');
const IG_LOGOS = allUrls('igLogos');
const COOKIE_PROFILES = allUrls('cookieProfiles');

type PhoningTab = 'messages' | 'photos' | 'calls' | 'calendar';

const PHONING_MESSAGES = [
  { sender: 'Minji', time: '22:07', text: 'Bunnies!! Did you see the surprise clip tonight?', sticker: MEMBER_STICKERS[0] },
  { sender: 'Hanni', time: '22:08', text: 'We waited so long to finally say hello properly 🐰💙', sticker: MEMBER_STICKERS[3] },
  { sender: 'Danielle', time: '22:09', text: 'Four songs, four totally different moods: which one is on repeat?', sticker: MEMBER_STICKERS[7] },
  { sender: 'Haerin', time: '22:10', text: 'Check the flip-phone kiosk for all five ID cards.', sticker: MEMBER_STICKERS[10] },
  { sender: 'Hyein', time: '22:11', text: 'Welcome to our very first summer together!', sticker: MEMBER_STICKERS[14] },
];

const V1_PC_PHONE = byName('v1', 'pc-phone.png');
const V1_BG = byName('v1', 'content-bg.png');
const V1_TITLE = byName('v1', 'title.png');
const V1_STARS = byName('v1', 'common-bg-star-loop.png');
const V1_META_CARD = byName('v1', 'meta-card.jpg');
const V1_PHONING_COLLAGE = byName('v1', 'phoning-icon.png');
const PHONING_BADGE_P = byName('jp1', 'icon_phoning.png');
const RAWBOY_PRINTS = allUrls('igRawboy');
const SERYOUNG_SHEET = byName('seryoung', '0313ai.png');
const NJ_CYBER_LOGO = byName('shop2', 'NJ_LOGO_x320.png');
const NJ_DUMP_STICKER = byName('hooyounghoo', 'NJ-logo-dump-04.png');

export const Era1NewJeans: React.FC = () => {
  const [memberIdx, setMemberIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [pileOffsets, setPileOffsets] = useState<number[]>([0, 0, 0, 0]);
  const [phoningTab, setPhoningTab] = useState<PhoningTab>('messages');
  const { currentId, isPlaying, toggle, playSfx } = useAudio();
  const { open } = useLightbox();

  const chipPlaying = currentId === 'v1-phone-chiptune' && isPlaying;

  const currentMember = ID_MEMBERS[memberIdx];
  const currentCardUrl = useMemo(
    () => byName('v1', `${currentMember.key}_${cardIdx + 1}.png`),
    [currentMember.key, cardIdx],
  );

  const flipCard = (delta: number) => {
    playSfx(SFX_FLIP);
    setCardIdx((prev) => (prev + delta + 5) % 5);
  };

  const cyclePile = (pileIndex: number, len: number) => {
    playSfx(SFX_CLICK);
    setPileOffsets((prev) => prev.map((v, i) => (i === pileIndex ? (v + 1) % len : v)));
  };

  const autumnPicks = photosBetween('new-jeans');
  const autumnGallery = useMemo(
    () =>
      autumnPicks.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [autumnPicks],
  );

  const floatingDeco = [
    { src: V1_META_CARD, cls: styles.decoTL, rot: -8 },
    { src: COOKIE_PROFILES[0], cls: styles.decoML, rot: 6 },
    { src: byName('hooyounghoo', 'NJ-logo-dump-02.png'), cls: styles.decoBL, rot: -5, raw: true },
    { src: ALBUM_PILES[1].sleeves[0], cls: styles.decoTR, rot: 7 },
    { src: byName('bunnyIcons', 'iMessage Emoji.jpg'), cls: styles.decoMR, rot: -6 },
    { src: byName('hooyounghoo', 'NJ-logo-dump-05.png'), cls: styles.decoBR, rot: 5, raw: true },
  ];

  return (
    <div id="e1" className={styles.era}>
      {/* SCENE 1.1 — AUTHENTIC NEWJEANS.KR V1 CENTERED CHROME PHONE ON PURE WHITE */}
      <section className={styles.hero} aria-label="Era 1: New Jeans chrome phone hero">
        {floatingDeco.map((d, i) => (
          <div
            key={i}
            aria-hidden="true"
            className={`${styles.deco} ${d.cls} float-gentle`}
            style={{ '--rot': `${d.rot}deg`, '--dur': `${6 + (i % 3) * 1.4}s` } as React.CSSProperties}
          >
            {d.raw ? (
              <img loading="lazy" decoding="async" src={d.src} alt="" className={styles.decoRaw} />
            ) : (
              <div className={styles.decoPolaroid}>
                <img loading="lazy" decoding="async" src={d.src} alt="" />
              </div>
            )}
          </div>
        ))}

        <div className={`container ${styles.heroCenter}`}>
          <div className={styles.heroTopLabel}>
            <span className={styles.eraKicker}>ERA 01 · JULY-AUGUST 2022 · NEWJEANS.KR V1</span>
            <h2 className="sr-only">New Jeans: 2022 Debut</h2>
          </div>

          {/* Sculptural official pc-phone.png with live interactive sky-blue screen inside */}
          <div className={`${styles.v1PhoneWrap} sd-scale`}>
            <div
              className={styles.v1ScreenInner}
              style={{ backgroundImage: `url(${V1_BG})` }}
            >
              <div className={styles.v1HeaderBlock}>
                <img loading="lazy" decoding="async"
                  src={V1_TITLE}
                  alt="NewJeans.kr"
                  className={styles.v1LogoTitle}
                />
                <div className={styles.v1PromptRow}>
                  <p className={styles.v1PromptText}>
                    원하는 서비스를 선택해주세요.
                    <br />
                    <span>Please select the service.</span>
                  </p>
                  <button
                    type="button"
                    className={styles.v1SpeakerBtn}
                    onClick={() =>
                      toggle('v1-phone-chiptune', CHIPTUNE, {
                        loop: true,
                        label: 'newjeans.kr v1 Chiptune',
                        volume: 0.55,
                      })
                    }
                    aria-label={chipPlaying ? 'Mute v1 site sound' : 'Play v1 site sound'}
                    aria-pressed={chipPlaying}
                  >
                    {chipPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  </button>
                </div>
              </div>

              {/* Exact 2x3 icon-over-gel-pill grid matching real newjeans.kr v1 */}
              <div className={styles.v1ServiceGrid}>
                {V1_SERVICES.map((svc) => (
                  <motion.a
                    key={svc.label}
                    href={svc.href}
                    className={styles.v1ServiceItem}
                    onClick={() => playSfx(SFX_CLICK)}
                    whileHover={{ y: -4, scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                  >
                    <img loading="lazy" decoding="async" src={svc.icon} alt="" className={styles.v1SvcImg} />
                    <span className={styles.v1GelPill}>{svc.label}</span>
                  </motion.a>
                ))}
              </div>

              <div className={styles.v1SocialStrip} aria-hidden="true">
                <span>1ST EP · NEW JEANS · 2022.07.22</span>
              </div>
            </div>

            {/* Real transparent-center molded silver 3D phone overlay */}
            <img loading="lazy" decoding="async" src={V1_PC_PHONE} alt="" aria-hidden="true" className={styles.v1PhoneShell} />
          </div>

          <p className={styles.heroFootnote}>
            Reinterpreting the July 2022 launch site, no countdown, just a silver Y2K phone on white
            with glossy lime service pills.
          </p>
        </div>
      </section>

      {/* SCENE 1.2 — DEBUT DAY: FIVE CLIPS, ONE NIGHT */}
      <section className={styles.debutSec} aria-label="Debut day: Five clips, one night">
        <div className="container">
          <div className={`${styles.sectionHeaderLight} sd-reveal`}>
            <span className={styles.condLabel}>2022.07.22 · MIDNIGHT DROP</span>
            <h3 className={styles.serifHeadingLight}>
              Five clips, <em>one night.</em>
            </h3>
            <p className={styles.bodyLight}>
              Before the first EP even had a tracklist, five vertical portrait teasers landed back to
              back on @NewJeans_ADOR. Tap any frame to watch with sound.
            </p>
          </div>

          <div className={styles.debutPhones}>
            {DEBUT_CLIPS.map((clip, i) => (
              <motion.button
                key={clip.id}
                type="button"
                className={styles.debutPhoneBtn}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                onClick={() =>
                  open(
                    {
                      kind: 'video',
                      src: clip.src,
                      title: clip.label,
                      date: clip.date,
                      source: '@NewJeans_ADOR',
                    },
                    DEBUT_CLIPS.map((c) => ({
                      kind: 'video' as const,
                      src: c.src,
                      title: c.label,
                      date: c.date,
                      source: '@NewJeans_ADOR',
                    })),
                    i,
                  )
                }
              >
                <span className={styles.debutBezel}>
                  <AutoVideo src={clip.src} label={clip.label} className={styles.debutVideo} />
                  <span className={styles.playOverlay} aria-hidden="true">
                    <Play size={16} fill="currentColor" />
                  </span>
                </span>
                <span className={styles.debutCap}>{clip.label}</span>
              </motion.button>
            ))}
          </div>

          <div className={styles.debutStrip}>
            {autumnPicks.slice(0, 6).map((p, idx) => (
              <button
                key={p.key}
                type="button"
                className={`taped-print ${styles.debutPrint}`}
                style={{ '--rot': `${idx % 2 === 0 ? -3 : 3}deg` } as React.CSSProperties}
                onClick={() => open(autumnGallery[idx], autumnGallery, idx)}
              >
                <span className="taped-print-tape" aria-hidden="true" />
                <img decoding="async" src={p.src} alt={`Inspect photo from ${p.date}`} className={styles.debutPrintImg} loading="lazy" />
                <span className="camera-date">{p.stamp}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 1.3 — CLUB ID CARD KIOSK */}
      <Conveyor pieces={[...SET_BUNNY, ...SET_MIXED]} variant="dark" tilt={-1.4} dur={48} size={80} />
      <section id="idcard" className={styles.kioskSec} aria-label="Club ID card printing kiosk">
        <div className="container">
          <div className={styles.kioskLayout}>
            <div className={`${styles.kioskControls} sd-reveal`}>
              <span className={styles.condLabelDark}>NEWJEANS.KR V1 · INTERACTIVE KIOSK</span>
              <h3 className={styles.serifHeadingDark}>
                Print your <em>Club ID.</em>
              </h3>
              <p className={styles.bodyDark}>
                Pick a member and flip through all five original high-resolution club card editions
                archived from the 2022 launch kiosk.
              </p>

              <div className={styles.memberPills} role="radiogroup" aria-label="Choose member">
                {ID_MEMBERS.map((m, idx) => (
                  <button
                    key={m.key}
                    type="button"
                    role="radio"
                    aria-checked={idx === memberIdx}
                    className={`${styles.memberPill} ${idx === memberIdx ? styles.memberPillOn : ''}`}
                    onClick={() => {
                      playSfx(SFX_CLICK);
                      setMemberIdx(idx);
                      setCardIdx(0);
                    }}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className={styles.kioskNavRow}>
                <button
                  type="button"
                  className={styles.limeBtnSm}
                  onClick={() => flipCard(-1)}
                >
                  <ChevronLeft size={18} />
                  <span>Prev</span>
                </button>
                <span className={styles.cardCounter}>
                  {currentMember.label.toUpperCase()} · EDITION 0{cardIdx + 1} / 05
                </span>
                <button
                  type="button"
                  className={styles.limeBtnSm}
                  onClick={() => flipCard(1)}
                >
                  <span>Next</span>
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className={styles.processMini}>
                <AutoVideo
                  src="/media/vid/v1-process.mp4"
                  label="Club card printer loop"
                  className={styles.processVideo}
                />
                <span className={styles.processCaption}>
                  LIVE PRINTER FEED · 25 ORIGINAL CARDS
                </span>
              </div>
            </div>

            <div className={styles.monitorFrame}>
              <div className={styles.monitorTop}>
                <span>KIOSK MONITOR // ID-PRINT-2022</span>
                <img loading="lazy" decoding="async" src={byName('v1', 'printing-icon.png')} alt="" className={styles.printingBadge} />
              </div>
              <div className={styles.monitorViewport}>
                <AnimatePresence mode="wait">
                  <motion.button
                    key={`${currentMember.key}-${cardIdx}`}
                    type="button"
                    className={styles.cardButton}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.08 } }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    onClick={() =>
                      open({
                        kind: 'image',
                        src: currentCardUrl,
                        title: `${currentMember.label} Club ID Card: Design 0${cardIdx + 1}`,
                        source: 'newjeans.kr (v1)',
                      })
                    }
                  >
                    <img loading="lazy" decoding="async"
                      src={currentCardUrl}
                      alt={`${currentMember.label} club ID card design ${cardIdx + 1}`}
                      className={styles.idCardImg}
                    />
                    <span className={styles.expandHint}>
                      <Expand size={15} /> Inspect full card
                    </span>
                  </motion.button>
                </AnimatePresence>
              </div>
              <div className={styles.dotRail}>
                {[0, 1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`${styles.dotBtn} ${n === cardIdx ? styles.dotBtnActive : ''}`}
                    onClick={() => {
                      playSfx(SFX_FLIP);
                      setCardIdx(n);
                    }}
                    aria-label={`Select edition ${n + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 1.4 — MOVING LOGOS: STARRY NIGHT SKY */}
      <section
        id="moving-logos"
        className={styles.nightSec}
        style={{ backgroundImage: `linear-gradient(rgba(7,11,43,.78), rgba(7,11,43,.88)), url(${V1_STARS})` }}
        aria-label="Moving logos in night sky"
      >
        <div className="container">
          <div className={`${styles.sectionHeaderLight} sd-reveal`}>
            <span className={styles.condLabel}>HOOYOUNGHOO.COM · NAKYUNGKIM.COM</span>
            <h3 className={styles.serifHeadingLight}>
              Moving <em>logos</em> at midnight.
            </h3>
            <p className={styles.bodyLight}>
              Chrome rabbits, liquid serifs, and flickering neon marks orbiting on floating CRT
              screens across the starry 2022 launch sky.
            </p>
          </div>

          <div className={styles.logoScreens}>
            {MOVING_LOGOS.slice(0, 8).map((logo, idx) => (
              <motion.button
                key={logo.label}
                type="button"
                className={styles.floatingScreen}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                onClick={() =>
                  open(
                    {
                      kind: 'image',
                      src: logo.src,
                      title: logo.label,
                      source: logo.credit,
                    },
                    MOVING_LOGOS.map((l) => ({
                      kind: 'image' as const,
                      src: l.src,
                      title: l.label,
                      source: l.credit,
                    })),
                    idx,
                  )
                }
                aria-label={`Inspect ${logo.label}`}
              >
                <span className={styles.screenChrome}>
                  <i>●</i>
                  <span>{logo.label}</span>
                </span>
                <img decoding="async" src={logo.src} alt={logo.label} className={styles.logoLoopImg} loading="lazy" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tilted neon marquee (hover to pause) */}
        <div className={styles.tiltedBand}>
          <div className="marquee-shell">
            <div className={`marquee-track ${styles.neonTrack}`} style={{ '--mq-dur': '34s' } as React.CSSProperties}>
              {[...IG_LOGOS, ...MOVING_LOGOS.slice(5).map((m) => m.src), ...IG_LOGOS, ...MOVING_LOGOS.slice(5).map((m) => m.src)].map(
                (src, i) => (
                  <div key={i} className={styles.neonCell}>
                    <img decoding="async" src={src} alt="" loading="lazy" />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 1.5 — "MY ALBUM": DENIM BLUEPRINT GRID */}
      <section className={styles.blueprintSec} aria-label="My Album: Denim blueprint grid">
        <div className="container">
          <div className={`${styles.sectionHeaderLight} sd-reveal`}>
            <span className={styles.condLabel}>1ST EP · MY ALBUM BLUEPRINT</span>
            <h3 className={styles.serifHeadingLight}>
              Four tracks, <em>piles of fan sleeves.</em>
            </h3>
            <p className={styles.bodyLight}>
              Click any sleeve stack to deal the top design to the back, paired with the original
              Hurt zine spread and pinned typography posters.
            </p>
          </div>

          <div className={styles.pilesGrid}>
            {ALBUM_PILES.map((pile, pIdx) => {
              const offset = pileOffsets[pIdx] ?? 0;
              const topUrl = pile.sleeves[offset % pile.sleeves.length];
              const nextUrl = pile.sleeves[(offset + 1) % pile.sleeves.length];
              const thirdUrl = pile.sleeves[(offset + 2) % pile.sleeves.length];
              return (
                <article key={pile.id} id={pile.id} className={styles.pileCard}>
                  <div className={styles.pileHead}>
                    <span className={styles.trackBadge}>SIDE A · {pile.trackNo}</span>
                    <span className={styles.pileCount}>
                      {(offset % pile.sleeves.length) + 1} / {pile.sleeves.length}
                    </span>
                  </div>

                  <div className={styles.sleeveStack}>
                    {thirdUrl && (
                      <img loading="lazy" decoding="async" src={thirdUrl} alt="" aria-hidden="true" className={styles.sleeveBack2} />
                    )}
                    {nextUrl && (
                      <img loading="lazy" decoding="async" src={nextUrl} alt="" aria-hidden="true" className={styles.sleeveBack1} />
                    )}
                    <motion.button
                      key={`${pile.id}-${offset}`}
                      type="button"
                      className={styles.sleeveTopBtn}
                      initial={{ scale: 0.94, rotate: -4, opacity: 0.7 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      whileHover={{ y: -4, rotate: 1.5 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                      onClick={() => cyclePile(pIdx, pile.sleeves.length)}
                      aria-label={`Next fan sleeve for ${pile.title}`}
                    >
                      <img loading="lazy" decoding="async" src={topUrl} alt={`${pile.title} fan sleeve`} className={styles.sleeveTopImg} />
                    </motion.button>
                  </div>

                  <div className={styles.pileFoot}>
                    <div>
                      <h4 className={styles.pileTitle}>{pile.title}</h4>
                      <p className={styles.pileRelease}>{pile.release}</p>
                    </div>
                    <div className={styles.pileActions}>
                      <button
                        type="button"
                        className={styles.pileMiniBtn}
                        onClick={() => cyclePile(pIdx, pile.sleeves.length)}
                        aria-label={`Shuffle ${pile.title} stack`}
                        title="Next sleeve"
                      >
                        <Layers size={16} />
                      </button>
                      <button
                        type="button"
                        className={styles.pileMiniBtn}
                        onClick={() =>
                          open(
                            {
                              kind: 'image',
                              src: topUrl,
                              title: `${pile.title} sleeve study`,
                              source: pile.credit,
                            },
                            pile.sleeves.map((s, si) => ({
                              kind: 'image' as const,
                              src: s,
                              title: `${pile.title} sleeve ${si + 1}`,
                              source: pile.credit,
                            })),
                            offset % pile.sleeves.length,
                          )
                        }
                        aria-label={`Expand ${pile.title} sleeve`}
                        title="Expand"
                      >
                        <Expand size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Zine spread + pinned odd-hyphen posters */}
          <div className={styles.zineRow}>
            <button
              type="button"
              className={styles.zineCard}
              onClick={() =>
                open({
                  kind: 'image',
                  src: byName('hooyounghoo', 'hurt_spread.jpg'),
                  title: 'Hurt editorial zine spread',
                  source: 'hooyounghoo.com',
                })
              }
            >
              <span className={styles.pin} aria-hidden="true" />
              <img decoding="async"
                src={byName('hooyounghoo', 'hurt_spread.jpg')}
                alt="Hurt editorial zine spread"
                className={styles.zineImg}
                loading="lazy"
              />
              <span className={styles.zineLabel}>ZINE SPREAD · HURT · HOOYOUNGHOO.COM</span>
            </button>

            <div className={styles.posterWall}>
              {ODD_POSTERS.slice(0, 4).map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  className={styles.pinnedPoster}
                  style={{ '--rot': `${idx % 2 === 0 ? -3 : 2.5}deg` } as React.CSSProperties}
                  onClick={() =>
                    open({
                      kind: 'image',
                      src: url,
                      title: `Type poster study ${idx + 1}`,
                      source: 'odd-hyphen.com',
                    })
                  }
                  aria-label={`Inspect odd-hyphen poster ${idx + 1}`}
                >
                  <span className={styles.pin} aria-hidden="true" />
                  <img decoding="async" src={url} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* Scrapbook Artifacts pasted across the denim blueprint */}
          <div className={styles.e1ScrapbookRow} aria-label="Era 1 pasted scrapbook clippings and vinyl stickers">
            <ScrapbookArtifact
              src={RAWBOY_PRINTS[0]}
              title="Psychedelic Heart NewJeans Poster: @rawboy_0310"
              source="Instagram · @rawboy_0310"
              caption="70s groovy hearts"
              date="'22 08"
              variant="clipping"
              tape="lime"
              rotate={-4}
              className={styles.e1ClipSm}
            />
            <ScrapbookArtifact
              src={SERYOUNG_SHEET}
              title="NewJeans × Nike Seoul Emblem Sheet: seryoungpark.com"
              source="seryoungpark.com"
              caption="Seoul badge studies"
              variant="clipping"
              tape="cream"
              rotate={2.5}
              className={styles.e1ClipWide}
            />
            <ScrapbookArtifact
              src={NJ_CYBER_LOGO}
              title="Geometric NewJeans Block Wordmark"
              source="shop.newjeans-official.us"
              variant="sticker"
              rotate={-6}
              className={styles.e1Sticker}
            />
            <ScrapbookArtifact
              src={NJ_DUMP_STICKER}
              title="Debut Era Logo Study 04"
              source="hooyounghoo.com"
              variant="sticker"
              rotate={7}
              className={styles.e1Sticker}
            />
          </div>
        </div>
      </section>

      {/* SCENE 1.6 — AUTHENTIC 2022 PHONING Y2K COLLAGE + PERSPECTIVE BLUE DOCK */}
      <section id="phoning" className={styles.phoningSec} aria-label="Phoning fan app and autumn 2022 feed">
        <div className="container">
          <div className={styles.phoningGrid}>
            {/* Left: Y2K Phoning Collage Phone inspired by real 2022 Phoning home */}
            <div className={styles.phoningY2kPhone}>
              <div className={styles.phoningCollageStage}>
                <div className={styles.phoningTopBar}>
                  <span className={styles.blueOvalSticker}>NewJeans Don’t Be Blue</span>
                  <span className={styles.y2kHeartGem} aria-hidden="true">♥</span>
                </div>
                <span className={styles.updateCaption}>new jeans website update !!</span>

                {/* Authentic transparent heart-collage member cutouts + orbiting portraits */}
                <div className={styles.heartCluster}>
                  <img loading="lazy" decoding="async" src={COOKIE_PROFILES[0]} alt="" className={`${styles.cutoutCirc} ${styles.cc1}`} />
                  <img loading="lazy" decoding="async" src={COOKIE_PROFILES[3]} alt="" className={`${styles.cutoutCirc} ${styles.cc3}`} />
                  <img loading="lazy" decoding="async" src={COOKIE_PROFILES[4]} alt="" className={`${styles.cutoutCirc} ${styles.cc5}`} />
                  <img loading="lazy" decoding="async"
                    src={V1_PHONING_COLLAGE}
                    alt="NewJeans 2022 Phoning heart collage"
                    className={styles.phoningCollageHero}
                  />
                </div>

                <div className={styles.phoningPixelLogo} aria-label="PHONING">
                  <span>P</span>
                  <span>H</span>
                  <span className={styles.phoningLogoBunny}>O</span>
                  <span>N</span>
                  <span>I</span>
                  <span>N</span>
                  <span>G</span>
                </div>
              </div>

              {/* Authentic 2-tier glossy blue perspective dock shelves */}
              <div className={styles.blueDockWrap}>
                <div className={styles.dockTier}>
                  <div className={styles.dockShelf}>
                    <button
                      type="button"
                      className={`${styles.dockTile} ${phoningTab === 'calls' ? styles.dockTileOn : ''}`}
                      onClick={() => {
                        playSfx(SFX_CLICK);
                        setPhoningTab('calls');
                      }}
                    >
                      <span className={styles.dockTileArt}>📞</span>
                      <strong>Calls</strong>
                    </button>
                    <button
                      type="button"
                      className={`${styles.dockTile} ${phoningTab === 'messages' ? styles.dockTileOn : ''}`}
                      onClick={() => {
                        playSfx(SFX_CLICK);
                        setPhoningTab('messages');
                      }}
                    >
                      <span className={styles.dockTileArt}>✉️</span>
                      <strong>Messages</strong>
                    </button>
                    <button
                      type="button"
                      className={`${styles.dockTile} ${phoningTab === 'photos' ? styles.dockTileOn : ''}`}
                      onClick={() => {
                        playSfx(SFX_CLICK);
                        setPhoningTab('photos');
                      }}
                    >
                      <span className={styles.dockTileArt}>🖼️</span>
                      <strong>Photos</strong>
                    </button>
                    <button
                      type="button"
                      className={`${styles.dockTile} ${phoningTab === 'calendar' ? styles.dockTileOn : ''}`}
                      onClick={() => {
                        playSfx(SFX_CLICK);
                        setPhoningTab('calendar');
                      }}
                    >
                      <span className={styles.dockTileArt}>📅</span>
                      <strong>Calendar</strong>
                    </button>
                  </div>
                </div>

                <div className={styles.dockTier}>
                  <div className={styles.dockShelfSub}>
                    <a href="#e1" className={styles.dockLinkTile}>
                      <img loading="lazy" decoding="async" src={byName('v1', 'android-icon-192x192.png')} alt="" />
                      <span>newjeans.kr</span>
                    </a>
                    <span className={styles.clickSpeech}>Click!</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live interactive Phoning tab content */}
            <div className={styles.chatDevice}>
              <div className={styles.chatHeader}>
                <div className={styles.chatBrand}>
                  <img loading="lazy" decoding="async" src={PHONING_BADGE_P} alt="" className={styles.chatLogoIcon} />
                  <span className={styles.chatLogoWord}>PHONING</span>
                </div>
                <span className={styles.chatOnline}>
                  ● {phoningTab.toUpperCase()} · 5 MEMBERS ONLINE
                </span>
              </div>

              <div className={styles.chatBody}>
                {phoningTab === 'messages' &&
                  PHONING_MESSAGES.map((msg, idx) => (
                    <div key={msg.sender} className={`${styles.chatRow} ${idx % 2 === 1 ? styles.chatRowAlt : ''}`}>
                      <div className={styles.bubble}>
                        <div className={styles.bubbleMeta}>
                          <strong>{msg.sender}</strong>
                          <span>{msg.time}</span>
                        </div>
                        <p>{msg.text}</p>
                      </div>
                      <img decoding="async" src={msg.sticker} alt={`${msg.sender} sticker`} className={styles.chatSticker} loading="lazy" />
                    </div>
                  ))}

                {phoningTab === 'photos' && (
                  <div className={styles.phoningMiniPhotos}>
                    {autumnPicks.slice(0, 9).map((p, idx) => (
                      <button
                        key={p.key}
                        type="button"
                        className={styles.phoningPhotoBtn}
                        onClick={() => open(autumnGallery[idx], autumnGallery, idx)}
                      >
                        <img decoding="async" src={p.src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}

                {phoningTab === 'calls' && (
                  <div className={styles.callsPanel}>
                    <p className={styles.callsIntro}>Autumn 2022 Live Calls · Phoning Archive</p>
                    <div className={styles.callsAvatars}>
                      {COOKIE_PROFILES.map((src, i) => (
                        <img loading="lazy" decoding="async" key={src} src={src} alt={ID_MEMBERS[i]?.label || ''} className={styles.callAv} />
                      ))}
                    </div>
                    <p className={styles.callsSub}>
                      Group voice check-ins, debut week behind-the-scenes, and Chuseok greetings.
                    </p>
                  </div>
                )}

                {phoningTab === 'calendar' && (
                  <ul className={styles.calList}>
                    <li><strong>2022.07.22</strong>: “Attention” surprise music video drop</li>
                    <li><strong>2022.07.23</strong>: “Hype Boy” four-part member music videos</li>
                    <li><strong>2022.07.25</strong>: “Hurt” music video release</li>
                    <li><strong>2022.08.01</strong>: 1st EP <em>New Jeans</em> digital release &amp; “Cookie”</li>
                    <li><strong>2022.08.08</strong>: Physical bag &amp; Bluebook album release</li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Autumn 2022 camera-roll marquee */}
        <div className={styles.rollWrap}>
          <div className="container">
            <p className={styles.rollLabel}>CAMERA ROLL · AUTUMN 2022 (@NewJeans_twt): HOVER TO PAUSE, CLICK TO EXPAND</p>
          </div>
          <div className="marquee-shell">
            <div className={`marquee-track ${styles.rollTrack}`} style={{ '--mq-dur': '52s' } as React.CSSProperties}>
              {[...autumnPicks, ...autumnPicks].map((p, idx) => {
                const origIdx = idx % autumnPicks.length;
                return (
                  <button
                    key={`${p.key}-${idx}`}
                    type="button"
                    className={`taped-print ${styles.rollPrint}`}
                    onClick={() => open(autumnGallery[origIdx], autumnGallery, origIdx)}
                  >
                    <img decoding="async" src={p.src} alt={`View autumn 2022 photo from ${p.date}`} className={styles.rollImg} loading="lazy" />
                    <span className="camera-date">{p.stamp}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
