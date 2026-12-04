import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { allUrls, byName } from '@/data/assetIndex';
import { FEED_PICKS } from '@/data/feedPicks';
import { useAudio } from '@/context/AudioContext';
import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import { ScrapbookArtifact } from '@/components/ScrapbookArtifact';
import styles from './Era4HowSweet.module.css';

const RUNWAY_MEMBERS = [
  { slug: 'mj', name: 'Minji' },
  { slug: 'hn', name: 'Hanni' },
  { slug: 'dn', name: 'Danielle' },
  { slug: 'hr', name: 'Haerin' },
  { slug: 'hi', name: 'Hyein' },
] as const;

const RUNWAY_MOVES = [
  { slug: 'in', label: '01 In' },
  { slug: 'walk', label: '02 Walk' },
  { slug: 'jump', label: '03 Jump' },
  { slug: 'dance', label: '04 Dance' },
  { slug: 'pose', label: '05 Pose' },
  { slug: 'out', label: '06 Out' },
] as const;

const RUNWAY_SONGS = [
  { id: 'e4-howsweet', title: 'How Sweet', sub: 'NewJeans', date: '2024.05.24', src: '/media/audio/newjeans-kr-4-nj-how-sweet-instrumental.mp3', cover: byName('v4', 'playing-cover.png') },
  { id: 'e4-bubblegum', title: 'Bubble Gum', sub: 'NewJeans', date: '2024.04.27', src: '/media/audio/newjeans-kr-4-nj-bubble-gum-instrumental.mp3', cover: byName('v4', 'playing-cover-2.png') },
  { id: 'e4-supernatural', title: 'Supernatural', sub: 'NewJeans', date: '2024.06.21', src: '/media/audio/newjeans-kr-4-nj-supernatural-instrumental.mp3', cover: byName('v4', 'playing-cover-2.png') },
  { id: 'e4-rightnow', title: 'Right Now', sub: 'NewJeans', date: '2024.06.17', src: '/media/audio/newjeans-kr-4-nj-right-now-instrumental.mp3', cover: byName('v4', 'playing-cover.png') },
];

// Authentic v4 editorial cards inside the centered titanium phone (matching Screenshot 3)
const V4_HERO_CARDS = [
  {
    id: 's-howsweet',
    eyebrow: 'New Double Single · 2024.05.24',
    title: '‘How Sweet’ 발매!',
    desc: 'Miami bass & street-wall bubble letters. Tap play above for the official instrumental.',
    img: byName('v4', 'card-thumb.jpg'),
    songIdx: 0,
  },
  {
    id: 's-bubblegum',
    eyebrow: 'Pre-Release MV · 2024.04.27',
    title: '‘Bubble Gum’ 선공개!',
    desc: 'Breezy camcorder afternoons and bright flute grooves ahead of the May release.',
    img: byName('v4', 'card-thumb-2.jpg'),
    songIdx: 1,
  },
  {
    id: 'v4-sn-card',
    eyebrow: 'New Album · 2024.06.21',
    title: '‘Supernatural’ 발매!',
    desc: 'My feeling’s getting deeper: Japan debut double single & Tokyo Dome.',
    img: byName('v4', 'e4dee68046354fa854cba97e1eaca3d2.jpg'),
    songIdx: 2,
  },
];

const KEYRING_VOICES = [
  { id: 'voice-01', member: 'Minji', tag: '#01', color: '#5B4BC4', img: byName('lfCol2', 'edition_btn_img01.png'), src: '/media/audio/line-friends-collection-2-lin-ee-rbb7xos-audio-01.mp3' },
  { id: 'voice-02', member: 'Hanni', tag: '#02', color: '#FF4FA3', img: byName('lfCol2', 'edition_btn_img02.png'), src: '/media/audio/line-friends-collection-2-lin-ee-rbb7xos-audio-02.mp3' },
  { id: 'voice-03', member: 'Danielle', tag: '#03', color: '#F6CE4A', img: byName('lfCol2', 'edition_btn_img03.png'), src: '/media/audio/line-friends-collection-2-lin-ee-rbb7xos-audio-03.mp3' },
  { id: 'voice-04', member: 'Haerin', tag: '#04', color: '#59C7A0', img: byName('lfCol2', 'edition_btn_img04.png'), src: '/media/audio/line-friends-collection-2-lin-ee-rbb7xos-audio-04.mp3' },
  { id: 'voice-05', member: 'Hyein', tag: '#05', color: '#F26B3A', img: byName('lfCol2', 'edition_btn_img05.png'), src: '/media/audio/line-friends-collection-2-lin-ee-rbb7xos-audio-05.mp3' },
];

const RAINBOW_BUBBLE_ART = byName('v4', 'main-bg-text (1).png');
const V4_MOCKUP = byName('v4', 'mockup.png');
const V4_APP_BOTTOM = byName('v4', 'app-bottom.png');
const V4_ICON_1 = byName('v4', 'app-icon-1.png');
const V4_ICON_2 = byName('v4', 'app-icon-2.png');
const V4_ICON_3 = byName('v4', 'app-icon-3.png');
const V4_BADGE = byName('v4', 'app-icon-badge.png');
const V4_BTN_PLAY = byName('v4', 'btn-play.png');
const V4_BTN_PAUSE = byName('v4', 'btn-pause.png');
const V4_BTN_NEXT = byName('v4', 'btn-next.png');

const V1C3_POSTERS = allUrls('v1c3', (n) => n.startsWith('GO6'));
const V1C3_DOODLES = allUrls('v1c3', (n) => n.startsWith('--'));
const HAANBINK_BUBBLEGUM = allUrls('igHaanbink')[0];
const JP2_PUFFY_LOGO = byName('jp2', 'logo.png');
const MIIGO_BANNER = byName('lfMiigo', 'story_banner.jpg');
const MIIGO_SIGNAGE = byName('lfMiigo', '240205_NJ_SignageH.jpg');
const SG24_PHOTOS = allUrls('orkr24Sg').slice(0, 8);
const MIIGO_STICKERS = allUrls('lkMiigo').slice(0, 10);
const JOONOTJO = allUrls('igJoonotjo').slice(0, 6);
const PATTERNS = allUrls('ministudio', (n) => n.includes('pattern') || n.includes('space')).slice(0, 12);

export const Era4HowSweet: React.FC = () => {
  const [heroCardIdx, setHeroCardIdx] = useState(0);
  const [memberIdx, setMemberIdx] = useState(0);
  const [moveIdx, setMoveIdx] = useState(3); // default Dance
  const [songIdx, setSongIdx] = useState(0);
  const [activePattern, setActivePattern] = useState(0);

  const { currentId, isPlaying, toggle, play } = useAudio();
  const { open } = useLightbox();

  const currentMember = RUNWAY_MEMBERS[memberIdx];
  const currentMove = RUNWAY_MOVES[moveIdx];
  const currentSong = RUNWAY_SONGS[songIdx];
  const songPlaying = currentId === currentSong.id && isPlaying;
  const activeCard = V4_HERO_CARDS[heroCardIdx];

  const springFeed = FEED_PICKS.e4;
  const springGallery = useMemo(
    () =>
      springFeed.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [springFeed],
  );

  const switchSong = (delta: number) => {
    const nextIdx = (songIdx + delta + RUNWAY_SONGS.length) % RUNWAY_SONGS.length;
    setSongIdx(nextIdx);
    if (songPlaying) {
      const next = RUNWAY_SONGS[nextIdx];
      play(next.id, next.src, { loop: true, label: `${next.title} (Inst.)` });
    }
  };

  const selectHeroCard = (idx: number) => {
    setHeroCardIdx(idx);
    const sIdx = V4_HERO_CARDS[idx].songIdx;
    setSongIdx(sIdx);
  };

  return (
    <div id="e4" className={styles.era}>
      {/* Keep exact song anchors accessible on the hero */}
      <span id="s-bubblegum" className="sr-only" />
      <span id="s-howsweet" className="sr-only" />

      {/* SCENE 4.1 — AUTHENTIC NEWJEANS.KR V4: PITCH BLACK + GIANT RAINBOW BUBBLE LETTERS + CENTERED TITANIUM IPHONE */}
      <section className={styles.hero} aria-label="Era 4: How Sweet bubble-letter wall">
        {/* Giant edge-to-edge rainbow NEWJEANS bubble-letter artwork (main-bg-text (1).png) */}
        <div className={styles.rainbowWall} aria-hidden="true">
          <img loading="lazy" decoding="async" src={RAINBOW_BUBBLE_ART} alt="" className={styles.rainbowArtImg} />
        </div>

        {/* Subtle wheat-pasted v1c3 cyber-doodle poster & Bubble Gum wordmark in lower black margins */}
        <ScrapbookArtifact
          src={V1C3_DOODLES[0]}
          title="How Sweet Doodle-Bombed Poster 01: v1c3v1c3v1c3.gmbh"
          source="v1c3v1c3v1c3.gmbh"
          caption="How Sweet street wall"
          variant="clipping"
          tape="pink"
          rotate={-6}
          className={`${styles.cornerPoster} ${styles.cornerLeft}`}
        />

        <ScrapbookArtifact
          src={HAANBINK_BUBBLEGUM}
          title="Official Bubble Gum Custom Logotype: @haanbink"
          source="Instagram · @haanbink"
          caption="Bubble Gum type"
          date="'24 04"
          variant="clipping"
          tape="gold"
          rotate={5}
          className={`${styles.cornerPoster} ${styles.cornerRight}`}
        />

        <div className={`container ${styles.heroCenter}`}>
          <span className={styles.monoKicker}>ERA 04 · APR-MAY 2024 · NEWJEANS.KR V4</span>
          <h2 className="sr-only">How Sweet &amp; Bubble Gum</h2>

          {/* Authentic centered titanium mockup.png overlapping the giant rainbow bubble letters */}
          <div className={`${styles.v4PhoneWrap} sd-scale`}>
            <div className={styles.v4Screen}>
              <div className={styles.v4StatusBar}>
                <span>05:54</span>
                <span>5G ▮▮▮</span>
              </div>

              {/* White pill music bar matching Screenshot 3 */}
              <div className={styles.v4MusicPill}>
                <img loading="lazy" decoding="async" src={currentSong.cover} alt="" className={styles.v4PillCover} />
                <div className={styles.v4PillText}>
                  <strong>{currentSong.title}</strong>
                  <span>{currentSong.sub}</span>
                </div>
                <div className={styles.v4PillCtrls}>
                  <button
                    type="button"
                    className={styles.v4ImgBtn}
                    onClick={() =>
                      toggle(currentSong.id, currentSong.src, {
                        loop: true,
                        label: `${currentSong.title} (Inst.)`,
                      })
                    }
                    aria-label={songPlaying ? 'Pause instrumental' : 'Play instrumental'}
                    aria-pressed={songPlaying}
                  >
                    <img loading="lazy" decoding="async" src={songPlaying ? V4_BTN_PAUSE : V4_BTN_PLAY} alt="" />
                  </button>
                  <button
                    type="button"
                    className={styles.v4ImgBtn}
                    onClick={() => switchSong(1)}
                    aria-label="Next instrumental"
                  >
                    <img loading="lazy" decoding="async" src={V4_BTN_NEXT} alt="" />
                  </button>
                </div>
              </div>

              {/* White rounded editorial album card with prev/next swipe buttons */}
              <div className={styles.v4CardCarousel}>
                <button
                  type="button"
                  className={`${styles.v4SwipeBtn} ${styles.v4SwipePrev}`}
                  onClick={() =>
                    selectHeroCard((heroCardIdx - 1 + V4_HERO_CARDS.length) % V4_HERO_CARDS.length)
                  }
                  aria-label="Previous release card"
                >
                  <ChevronLeft size={18} />
                </button>

                <article className={styles.v4AlbumCard}>
                  <img loading="lazy" decoding="async" src={activeCard.img} alt={activeCard.title} className={styles.v4CardPhoto} />
                  <div className={styles.v4CardBody}>
                    <span className={styles.v4CardEyebrow}>{activeCard.eyebrow}</span>
                    <h3 className={styles.v4CardTitle}>{activeCard.title}</h3>
                    <p className={styles.v4CardDesc}>{activeCard.desc}</p>
                  </div>
                </article>

                <button
                  type="button"
                  className={`${styles.v4SwipeBtn} ${styles.v4SwipeNext}`}
                  onClick={() => selectHeroCard((heroCardIdx + 1) % V4_HERO_CARDS.length)}
                  aria-label="Next release card"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Authentic 3-icon dock: How Sweet flower, Supernatural flower, Phoning P + red Go! badge */}
              <div className={styles.v4IconDock}>
                <button
                  type="button"
                  className={`${styles.v4DockIcon} ${heroCardIdx === 0 ? styles.v4DockOn : ''}`}
                  onClick={() => selectHeroCard(0)}
                  aria-label="Select How Sweet card"
                >
                  <img loading="lazy" decoding="async" src={V4_ICON_1} alt="" />
                </button>
                <button
                  type="button"
                  className={`${styles.v4DockIcon} ${heroCardIdx === 2 ? styles.v4DockOn : ''}`}
                  onClick={() => selectHeroCard(2)}
                  aria-label="Select Supernatural card"
                >
                  <img loading="lazy" decoding="async" src={V4_ICON_2} alt="" />
                </button>
                <a
                  href="#v4-runway"
                  className={styles.v4DockIcon}
                  aria-label="Jump to Runway player"
                >
                  <img loading="lazy" decoding="async" src={V4_ICON_3} alt="" />
                  <img loading="lazy" decoding="async" src={V4_BADGE} alt="Go!" className={styles.v4GoBadge} />
                </a>
              </div>

              {/* Authentic grey footer with NewJeans.kr white button (app-bottom.png) */}
              <img loading="lazy" decoding="async" src={V4_APP_BOTTOM} alt="" className={styles.v4AppBottom} />
            </div>

            <img loading="lazy" decoding="async" src={V4_MOCKUP} alt="" aria-hidden="true" className={styles.v4PhoneShell} />
          </div>
        </div>
      </section>

      {/* SCENE 4.2 — SPRING 2024 "365" YELLOW SEASON'S GREETINGS + MIIGO */}
      <section className={styles.springSec} aria-label="Spring 2024 365 Season's Greetings and Miigo">
        <div className="container">
          <div className={`${styles.springHead} sd-reveal`}>
            <span className={styles.markerTag}>SPRING 2024 · “365”</span>
            <h3 className={styles.springHeading}>365 days of color &amp; Miigo.</h3>
            <p className={styles.springSub}>
              2024 Season’s Greetings art direction by o-r-k-r.kr &amp; Stephen Kim, paired with
              Miigo (@miigoring)’s hand-drawn world.
            </p>
          </div>

          <div className={styles.sgGrid}>
            {SG24_PHOTOS.map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.sgCard}
                onClick={() =>
                  open({
                    kind: 'image',
                    src,
                    title: `2024 Season's Greetings “365” #${i + 1}`,
                    source: 'o-r-k-r.kr / Stephen Kim',
                  })
                }
 aria-label={`2024 Season's Greetings photo ${i + 1}`}
>
                <img decoding="async" src={src} alt={`2024 Season's Greetings photo ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>

          <div className={styles.miigoBand}>
            {MIIGO_STICKERS.map((src, i) => (
              <img decoding="async"
                key={src}
                src={src}
                alt={`Miigo illustration ${i + 1}`}
                className={styles.miigoSticker}
                loading="lazy"
              />
            ))}
          </div>

          <div className={styles.miigoScrapRow} aria-label="Miigo Spring 2024 pasted clippings">
            <ScrapbookArtifact
              src={MIIGO_BANNER}
              title="Miigo × NewJeans Story Banner"
              source="LINE FRIENDS Collection · @miigoring"
              caption="Miigo × NewJeans story"
              date="'24 02"
              variant="clipping"
              tape="pink"
              rotate={-2.5}
              className={styles.miigoClip}
            />
            <ScrapbookArtifact
              src={MIIGO_SIGNAGE}
              title="Miigo × NewJeans Pop-up Signage"
              source="LINE FRIENDS Collection · @miigoring"
              caption="Seoul pop-up wall"
              date="'24 02"
              variant="clipping"
              tape="blue"
              rotate={2.5}
              className={styles.miigoClip}
            />
          </div>
        </div>
      </section>

      {/* SCENE 4.3 — RUNWAY PHONE (NEWJEANS.KR V4 FULL 6-MOVE CHOREOGRAPHY) */}
      <section id="v4-runway" className={styles.runwaySec} aria-label="NewJeans v4 Runway music player">
        <div className="container">
          <div className={styles.runwayGrid}>
            <div className={`${styles.runwayCopy} sd-reveal`}>
              <span className={styles.monoKickerPink}>NEWJEANS.KR V4 · INTERACTIVE RUNWAY</span>
              <h3 className={styles.runwayHeading}>Walk the runway.</h3>
              <p className={styles.runwayLead}>
                Every member’s full six-part choreography sequence, In, Walk, Jump, Dance, Pose, and
                Out, upgraded directly from the original v4 site clips alongside the official
                instrumental deck.
              </p>

              <div className={styles.controlBlock}>
                <span className={styles.ctrlLabel}>1. MEMBER</span>
                <div className={styles.ctrlRow} role="radiogroup" aria-label="Runway member">
                  {RUNWAY_MEMBERS.map((m, i) => (
                    <button
                      key={m.slug}
                      type="button"
                      role="radio"
                      aria-checked={i === memberIdx}
                      className={`${styles.ctrlPill} ${i === memberIdx ? styles.ctrlPillHot : ''}`}
                      onClick={() => setMemberIdx(i)}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.controlBlock}>
                <span className={styles.ctrlLabel}>2. CHOREOGRAPHY MOVE (6 CLIPS EACH)</span>
                <div className={styles.ctrlRow} role="radiogroup" aria-label="Runway move">
                  {RUNWAY_MOVES.map((mv, i) => (
                    <button
                      key={mv.slug}
                      type="button"
                      role="radio"
                      aria-checked={i === moveIdx}
                      className={`${styles.ctrlPill} ${i === moveIdx ? styles.ctrlPillYellow : ''}`}
                      onClick={() => setMoveIdx(i)}
                    >
                      {mv.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.runwayPhoneWrap}>
              <div className={styles.runwayPhone}>
                <div className={styles.runwayStatus}>
                  <span>NEWJEANS.KR V4</span>
                  <span>
                    {currentMember.name.toUpperCase()} · {currentMove.label.toUpperCase()}
                  </span>
                </div>

                <div className={styles.runwayScreen}>
                  <AutoVideo
                    key={`${currentMember.slug}-${currentMove.slug}`}
                    src={`/media/vid/runway/${currentMember.slug}-${currentMove.slug}.mp4`}
                    label={`${currentMember.name} runway ${currentMove.label}`}
                    className={styles.runwayVideo}
                  />
                </div>

                <div className={styles.playerDeck}>
                  <img loading="lazy" decoding="async" src={currentSong.cover} alt="" className={styles.deckCover} />
                  <div className={styles.deckInfo}>
                    <strong>{currentSong.title} (Inst.)</strong>
                    <span>{currentSong.date}</span>
                  </div>
                  <div className={styles.deckBtns}>
                    <button
                      type="button"
                      className={styles.deckBtn}
                      onClick={() => switchSong(-1)}
                      aria-label="Previous runway track"
                    >
                      <SkipBack size={16} />
                    </button>
                    <button
                      type="button"
                      className={`${styles.deckBtn} ${styles.deckBtnPlay}`}
                      onClick={() =>
                        toggle(currentSong.id, currentSong.src, {
                          loop: true,
                          label: `${currentSong.title} (Inst.)`,
                        })
                      }
                      aria-label={songPlaying ? 'Pause runway instrumental' : 'Play runway instrumental'}
                      aria-pressed={songPlaying}
                    >
                      {songPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                    </button>
                    <button
                      type="button"
                      className={styles.deckBtn}
                      onClick={() => switchSong(1)}
                      aria-label="Next runway track"
                    >
                      <SkipForward size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 4.4 — RECORD SHOP BRICK WALL + VOICE KEY-RINGS */}
      <section className={styles.brickSec} aria-label="Record shop brick wall and voice key-rings">
        <div className="container">
          <div className={`${styles.brickHead} sd-reveal`}>
            <span className={styles.markerTagPink}>RECORD SHOP · VOICE KEY-RINGS</span>
            <h3 className={styles.brickHeading}>Tap a key-ring tag to hear them.</h3>
            <p className={styles.runwayLead}>
              Wheat-pasted posters, marker-dated spring 2024 feed prints, and all five members’
              official LINE FRIENDS voice tags.
            </p>
          </div>

          <div className={styles.keyringRow} aria-label="Member voice key-ring tags">
            {KEYRING_VOICES.map((kr) => {
              const active = currentId === kr.id && isPlaying;
              return (
                <motion.button
                  key={kr.id}
                  type="button"
                  className={`${styles.keyringBtn} ${active ? styles.keyringActive : ''}`}
                  style={{ '--tag-color': kr.color } as React.CSSProperties}
                  whileHover={{ y: -6, rotate: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    toggle(kr.id, kr.src, {
                      loop: false,
                      label: `${kr.member} Voice Tag`,
                    })
                  }
                  aria-pressed={active}
                >
                  <span className={styles.keyringHole} aria-hidden="true" />
                  <img loading="lazy" decoding="async" src={kr.img} alt="" className={styles.keyringImg} />
                  <span className={styles.keyringName}>{kr.member}</span>
                  <span className={styles.keyringStatus}>
                    <Volume2 size={14} /> {active ? 'PLAYING…' : `VOICE ${kr.tag}`}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Wheat-pasted v1c3 cyber-doodle posters & puffy NewJeans street flyer strip */}
          <div className={styles.brickFlyerRow} aria-label="Wheat-pasted How Sweet street flyers">
            {V1C3_DOODLES.slice(1, 4).map((src, idx) => (
              <ScrapbookArtifact
                key={src}
                src={src}
                title={`How Sweet Cyber-Doodle Poster 0${idx + 2}: v1c3v1c3v1c3.gmbh`}
                source="v1c3v1c3v1c3.gmbh"
                caption={`doodle study #0${idx + 2}`}
                date="'24 05"
                variant="clipping"
                tape={idx === 1 ? 'gold' : 'pink'}
                rotate={idx % 2 === 0 ? -3 : 3}
                className={styles.brickFlyer}
              />
            ))}
            <ScrapbookArtifact
              src={byName('studiomeet', 'howsweer_logo_sns_03.jpg')}
              title="How Sweet Custom Wordmark Specimen: studiomeet.kr"
              source="studiomeet.kr"
              caption="How Sweet wordmarks"
              date="'24 05"
              variant="clipping"
              tape="gold"
              rotate={3}
              className={styles.brickFlyer}
            />
            <ScrapbookArtifact
              src={JP2_PUFFY_LOGO}
              title="Hand-Inked Puffy NewJeans Sticker Wordmark"
              source="newjeans.jp"
              variant="sticker"
              rotate={-5}
              className={styles.puffySticker}
            />
          </div>

          <div className={styles.brickCollage}>
            {V1C3_POSTERS.map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.brickPoster}
                style={{ '--rot': `${i % 2 === 0 ? -2.5 : 2.5}deg` } as React.CSSProperties}
                onClick={() =>
                  open({
                    kind: 'image',
                    src,
                    title: `How Sweet poster #${i + 1}`,
                    source: 'v1c3v1c3v1c3.gmbh',
                  })
                }
 aria-label={`How Sweet street poster ${i + 1}`}
>
                <img decoding="async" src={src} alt={`How Sweet street poster ${i + 1}`} loading="lazy" />
              </button>
            ))}

            {springFeed.slice(3, 11).map((p, i) => (
              <button
                key={p.key}
                type="button"
                className={styles.markerPrint}
                style={{ '--rot': `${i % 2 === 0 ? 3 : -3}deg` } as React.CSSProperties}
                onClick={() => open(springGallery[i + 3], springGallery, i + 3)}
              >
                <img decoding="async" src={p.src} alt="" loading="lazy" />
                <span className={styles.markerDate}>{p.date}</span>
              </button>
            ))}

            {JOONOTJO.slice(0, 3).map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.brickPoster}
                aria-label={`Inspect editorial art ${i + 1} by @joonotjo`}
                style={{ '--rot': `${i % 2 === 0 ? -3 : 2}deg` } as React.CSSProperties}
                onClick={() =>
                  open({
                    kind: 'image',
                    src,
                    title: `Editorial art #${i + 1}`,
                    source: '@joonotjo',
                  })
                }
              >
                <img decoding="async" src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 4.5 — WALLPAPER PATTERN GRID */}
      <section className={styles.wallpaperSec} aria-label="Wallpaper pattern showcase">
        <div className="container">
          <div className={styles.wallHeader}>
            <div>
              <span className={styles.monoKickerPink}>MINISTUDIO.IM_WEB_ME · PATTERNS</span>
              <h3 className={styles.runwayHeading}>Wallpaper wall.</h3>
            </div>
            <p className={styles.wallHint}>Click any swatch below to tile it across the banner.</p>
          </div>

          <div
            className={styles.tileBanner}
            style={{ backgroundImage: `url(${PATTERNS[activePattern]})` }}
            role="img"
            aria-label={`Live tiled wallpaper preview ${activePattern + 1}`}
          >
            <span className={styles.tileLabel}>
              PATTERN {String(activePattern + 1).padStart(2, '0')} / {PATTERNS.length}
            </span>
          </div>

          <div className={styles.patternGrid}>
            {PATTERNS.map((src, i) => (
              <button
                key={src}
                type="button"
                className={`${styles.patternSwatch} ${i === activePattern ? styles.patternActive : ''}`}
                onClick={() => setActivePattern(i)}
                aria-label={`Preview wallpaper pattern ${i + 1}`}
                aria-pressed={i === activePattern}
              >
                <img decoding="async" src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
