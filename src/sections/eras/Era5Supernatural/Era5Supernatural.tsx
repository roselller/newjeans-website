import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { allUrls, byName } from '@/data/assetIndex';
import { photosBetween } from '@/data/feed';

import { useAudio } from '@/context/AudioContext';
import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import { ScrapbookArtifact } from '@/components/ScrapbookArtifact';
import { Wallpaper } from '@/components/Wallpaper';
import { Conveyor } from '@/components/Conveyor';
import { SET_MEMBERS, SET_ADOR } from '@/data/stickerSets';
import styles from './Era5Supernatural.module.css';

const CRT_STILLS = [
  { ch: 'CH 01', src: byName('nayeon', 'NJ_S03_SUPERNATURAL_PHOTOSHOOT_CLIP.00_00_05_20.Still007_1440.png'), label: 'Supernatural Still 01' },
  { ch: 'CH 02', src: byName('nayeon', 'NJ_S03_SUPERNATURAL_PHOTOSHOOT_CLIP.00_00_06_23.Still001_1440.png'), label: 'Supernatural Still 02' },
  { ch: 'CH 03', src: byName('nayeon', 'NJ_S03_SUPERNATURAL_PHOTOSHOOT_CLIP.00_00_20_13.Still013_1440.png'), label: 'Supernatural Still 03' },
  { ch: 'CH 04', src: byName('nayeon', 'dreams_minji_1440.png'), label: 'Dreams: Minji' },
  { ch: 'CH 05', src: byName('nayeon', 'dreams_hanni_1440.png'), label: 'Dreams: Hanni' },
  { ch: 'CH 06', src: byName('nayeon', 'dreams_danielle_1440.png'), label: 'Dreams: Danielle' },
  { ch: 'CH 07', src: byName('nayeon', 'dreams_haerin_1440.png'), label: 'Dreams: Haerin' },
  { ch: 'CH 08', src: byName('nayeon', 'dreams_hyein_1440.png'), label: 'Dreams: Hyein' },
];

const RIGHT_NOW_LOOPS = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: byName('pivote', `2024_newjeans_RIGHTNOW_0${n}.gif`),
  label: `Right Now Animation 0${n}`,
}));

const MURAKAMI_STICKERS = allUrls('lkMurakami').slice(0, 10);
const BC_BANNERS = allUrls('orkr24Bc');
const WOWOW_STILLS = allUrls('wowow');

const JP_PORTRAITS = [
  { name: 'Minji', src: byName('jp4', 'MINJI.jpg'), rot: -8 },
  { name: 'Hanni', src: byName('jp4', 'HANNI.jpg'), rot: -4 },
  { name: 'Danielle', src: byName('jp4', 'DANIELLE.jpg'), rot: 0 },
  { name: 'Haerin', src: byName('jp4', 'HAERIN.jpg'), rot: 4 },
  { name: 'Hyein', src: byName('jp4', 'HYEIN.jpg'), rot: 8 },
];

const BUNINI_TILE = byName('buniniCafe', 'bg_ptn.png');
const WP_DOME = byName('pivote', 'Murakami NewJeans World Design 3');
const MURAKAMI_WORLD = byName('pivote', 'Murakami NewJeans World Design 1.jpg');
const PIVOTE_FACE_SHEET = byName('pivote', 'Model Face Design sheet.png');
const PIVOTE_POSE_SHEET = byName('pivote', 'Model Pose Design sheet.jpg');
const MURAKAMI_WORLD_2 = byName('pivote', 'Murakami NewJeans World Design 2.jpg');
const JP2_GROUP = byName('jp2', 'NewJeans.jpg');
const JP3_GROUP = byName('jp3', 'NewJeans.jpg');
const JP2_CLUB = byName('jp2', 'fclogo_color.png');

export const Era5Supernatural: React.FC = () => {
  const { currentId, isPlaying, toggle } = useAudio();
  const { open } = useLightbox();

  const summer24Feed = photosBetween('supernatural');
  const summer24Gallery = useMemo(
    () =>
      summer24Feed.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [summer24Feed],
  );

  return (
    <div id="e5" className={styles.era}>
      {/* SCENE 5.1 — CRT TV WALL HERO + VHS TRACKLIST */}
      <section id="s-supernatural" className={styles.crtSec} aria-label="Era 5: Supernatural Tokyo CRT TV wall">
        <div className={styles.scanlines} aria-hidden="true" />
        <div className={`container ${styles.crtInner}`}>
          <header className={`${styles.crtHeader} sd-reveal`}>
            <span className={styles.dotKicker}>ERA 05 · JUNE 2024 · JAPAN DEBUT · NEWJEANS.JP</span>
            <h2 className={styles.rainbowHeading}>SUPERNATURAL</h2>
            <p className={styles.jpSub}>
              ニュージーンズ 東京デビュー: Late-night Tokyo CRT monitors, chrome bevels, New Jack
              Swing grooves, and two nights at Tokyo Dome.
            </p>
          </header>

          <div className={styles.heroSplit}>
            <div className={styles.tvWall}>
              {CRT_STILLS.map((st, idx) => (
                <motion.button
                  key={st.ch}
                  type="button"
                  className={styles.crtSet}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  onClick={() =>
                    open(
                      { kind: 'image', src: st.src, title: st.label, source: 'nayeon-kim.com' },
                      CRT_STILLS.map((c) => ({
                        kind: 'image' as const,
                        src: c.src,
                        title: c.label,
                        source: 'nayeon-kim.com',
                      })),
                      idx,
                    )
                  }
                >
                  <span className={styles.crtGlass}>
                    <img decoding="async" src={st.src} alt={st.label} loading="lazy" />
                    <span className={styles.crtOsd}>{st.ch}</span>
                  </span>
                  <span className={styles.crtChin}>
                    <span>TRINITRON-NJ</span>
                    <i className={styles.led} />
                  </span>
                </motion.button>
              ))}
            </div>

            {/* VHS Tape Tracklist */}
            <aside className={styles.vhsRack} aria-label="Supernatural VHS tracklist">
              <div className={styles.vhsTop}>
                <span>JAPAN DEBUT SINGLE · VHS-SP</span>
                <span>2024.06.21</span>
              </div>

              <div className={styles.vhsTape}>
                <div className={styles.vhsLabel}>
                  <span className={styles.vhsSide}>TAPE A · TITLE</span>
                  <strong>Supernatural</strong>
                  <small>Pharrell Williams × 250 · New Jack Swing</small>
                </div>
                <button
                  type="button"
                  className={styles.vhsPlay}
                  onClick={() =>
                    toggle('e5-supernatural', '/media/audio/newjeans-kr-4-nj-supernatural-instrumental.mp3', {
                      loop: true,
                      label: 'Supernatural (Inst.)',
                    })
                  }
                  aria-pressed={currentId === 'e5-supernatural' && isPlaying}
                >
                  {currentId === 'e5-supernatural' && isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                  <span>PLAY INST.</span>
                </button>
              </div>

              <div id="s-rightnow" className={styles.vhsTape}>
                <div className={styles.vhsLabel}>
                  <span className={styles.vhsSide}>TAPE B · 2024.06.17 MV</span>
                  <strong>Right Now</strong>
                  <small>Takashi Murakami × Hiroshi Fujiwara</small>
                </div>
                <button
                  type="button"
                  className={styles.vhsPlay}
                  onClick={() =>
                    toggle('e5-rightnow', '/media/audio/newjeans-kr-4-nj-right-now-instrumental.mp3', {
                      loop: true,
                      label: 'Right Now (Inst.)',
                    })
                  }
                  aria-pressed={currentId === 'e5-rightnow' && isPlaying}
                >
                  {currentId === 'e5-rightnow' && isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                  <span>PLAY INST.</span>
                </button>
              </div>

              <div className={styles.vhsFoot}>
                <span>STEREO HI-FI · NTSC TOKYO</span>
                <span>▶ 06:21</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SCENE 5.2 — RIGHT NOW: MURAKAMI FLOWER-TILE SCENE */}
      <Conveyor pieces={[...SET_ADOR, ...SET_MEMBERS]} variant="pink" tilt={1.6} dur={50} size={80} reverse />
      <section
        className={styles.murakamiSec}
        style={{ backgroundImage: `linear-gradient(rgba(11,16,48,.76), rgba(11,16,48,.82)), url(${MURAKAMI_WORLD})` }}
        aria-label="Right Now: Murakami flower world"
      >
        <div className="container">
          <div className={`${styles.muraHead} sd-reveal`}>
            <span className={styles.dotKickerGreen}>STUDIOPIVOTE.COM · TAKASHI MURAKAMI</span>
            <h3 className={styles.chromeHeading}>RIGHT NOW</h3>
            <p className={styles.jpSub}>
              Animated flower-world loops from studiopivote.com broadcasting across six chrome TVs
              surrounded by official Murakami collab stickers.
            </p>
          </div>

          <div className={styles.muraTvs}>
            {RIGHT_NOW_LOOPS.map((lp, idx) => (
              <button
                key={lp.label}
                type="button"
                className={styles.muraTv}
                onClick={() =>
                  open(
                    { kind: 'image', src: lp.src, title: lp.label, source: 'studiopivote.com' },
                    RIGHT_NOW_LOOPS.map((x) => ({
                      kind: 'image' as const,
                      src: x.src,
                      title: x.label,
                      source: 'studiopivote.com',
                    })),
                    idx,
                  )
                }
              >
                <img decoding="async" src={lp.src} alt={lp.label} loading="lazy" />
                <span>{lp.label}</span>
              </button>
            ))}
          </div>

          {/* Animator storyboard scrapbook clippings from Studio Pivote */}
          <div className={styles.pivoteScrapRow} aria-label="Studio Pivote pencil character sheets and Murakami world clippings">
            <ScrapbookArtifact
              src={PIVOTE_FACE_SHEET}
              title="Right Now Character Expression Model Sheet: Studio Pivote"
              source="studiopivote.com"
              caption="HR / MJ / DN / HN / HI expressions"
              date="'24 06"
              variant="clipping"
              tape="cream"
              rotate={-3}
              className={styles.pivoteSheet}
            />
            <ScrapbookArtifact
              src={PIVOTE_POSE_SHEET}
              title="Right Now Character Pose Design Sheet: Studio Pivote"
              source="studiopivote.com"
              caption="animator pose sheet"
              date="'24 06"
              variant="clipping"
              tape="lime"
              rotate={2.5}
              className={styles.pivoteSheet}
            />
            <ScrapbookArtifact
              src={MURAKAMI_WORLD_2}
              title="Murakami × NewJeans World Concept 02: Studio Pivote"
              source="studiopivote.com"
              caption="flower world concept"
              variant="clipping"
              tape="pink"
              rotate={-2}
              className={styles.pivoteSheet}
            />
          </div>

          <div className={styles.muraStickers}>
            {MURAKAMI_STICKERS.map((src, i) => (
              <img decoding="async"
                key={src}
                src={src}
                alt={`Murakami collab sticker ${i + 1}`}
                className={`${styles.muraSticker} float-gentle`}
                style={{ '--dur': `${5.5 + (i % 3)}s`, '--rot': `${i % 2 === 0 ? -6 : 6}deg` } as React.CSSProperties}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 5.3 — TOKYO DOME: BUNNIES CAMP 2024 + VHS FEED STRIP + 2ND ANNIV CLIP */}
      <section className={styles.domeSec} aria-label="Bunnies Camp 2024 Tokyo Dome">
        <Wallpaper src={WP_DOME} scrim={0.5} />
        <div className="container">
          <div className={`${styles.domeHead} sd-reveal`}>
            <span className={styles.dotKicker}>2024.06.26 to 2024.06.27 · TOKYO DOME</span>
            <h3 className={styles.rainbowHeadingSm}>BUNNIES CAMP 2024</h3>
            <p className={styles.jpSub}>
              Two sold-out nights at Tokyo Dome just 1 year and 11 months after debut.
            </p>
          </div>

          {/* Arena Jumbotron */}
          <div className={styles.jumbotron}>
            <div className={styles.jumboTop}>
              <span>TOKYO DOME JUMBOTRON // LIVE FEED</span>
              <span>91,200 BUNNIES · 2 NIGHTS</span>
            </div>
            <div className={styles.jumboGrid}>
              <div className={styles.jumboMain}>
                <AutoVideo
                  src="/media/vid/bc2024-logo.mp4"
                  label="Bunnies Camp 2024 Tokyo Dome Clay Bunny logo animation"
                  className={styles.jumboVideo}
                />
              </div>
              <div className={styles.jumboSide}>
                <div className={styles.ticketStub}>
                  <span className={styles.ticketAdmit}>ADMIT ONE · ARENA FLOOR</span>
                  <strong>BUNNIES CAMP 2024 TOKYO DOME</strong>
                  <span>2024.06.26 (WED) / 06.27 (THU)</span>
                  <span className={styles.ticketBarcode}>▮▯▮▮▯▮▯▮▮▯▮▯▮▮</span>
                </div>
                <div className={styles.bannerPair}>
                  {BC_BANNERS.slice(0, 2).map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className={styles.bannerThumb}
                      onClick={() =>
                        open({
                          kind: 'image',
                          src,
                          title: `Bunnies Camp 2024 Tokyo Banner ${i + 1}`,
                          source: 'o-r-k-r.kr',
                        })
                      }
 aria-label={`Bunnies Camp banner ${i + 1}`}
>
                      <img decoding="async" src={src} alt={`Bunnies Camp banner ${i + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* WOWOW Japan concert stills */}
          <div className={styles.wowowRow}>
            {WOWOW_STILLS.map((src, i) => (
              <button
                key={src}
                type="button"
                className={styles.wowowCard}
                onClick={() =>
                  open({
                    kind: 'image',
                    src,
                    title: `Bunnies Camp Tokyo Dome: WOWOW Broadcast Still ${i + 1}`,
                    source: 'WOWOW Japan',
                  })
                }
 aria-label={`Tokyo Dome broadcast still ${i + 1}`}
>
                <img decoding="async" src={src} alt={`Tokyo Dome broadcast still ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>

          {/* Scrolling VHS-framed feed photo strip (Jun–Aug 2024) */}
          <div className={styles.vhsStripWrap}>
            <p className={styles.vhsStripLabel}>VHS FEED ARCHIVE · JUN-AUG 2024 (HOVER TO PAUSE)</p>
            <div className="marquee-shell">
              <div className={`marquee-track ${styles.vhsTrack}`} style={{ '--mq-dur': '50s' } as React.CSSProperties}>
                {[...summer24Feed, ...summer24Feed].map((p, i) => {
                  const origIdx = i % summer24Feed.length;
                  return (
                    <button
                      key={`${p.key}-${i}`}
                      type="button"
                      className={styles.vhsFrameCard}
                      onClick={() => open(summer24Gallery[origIdx], summer24Gallery, origIdx)}
                    >
                      <span className={styles.vhsHeadBar}>PLAY ▶ {p.stamp}</span>
                      <span className="sr-only">Inspect photo from {p.date}</span>
                      <img decoding="async" src={p.src} alt="" loading="lazy" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2nd-Anniversary clip in a TV-style frame */}
          <div className={styles.annivWrap}>
            <div className={styles.annivCopy}>
              <span className={styles.dotKickerGreen}>2024.07.22 · 2ND ANNIVERSARY</span>
              <h4 className={styles.chromeHeadingSm}>Two years since midnight.</h4>
              <p className={styles.jpSub}>
                Broadcast clip posted on July 22, 2024 celebrating two years with Bunnies. Tap the
                monitor to watch with audio.
              </p>
            </div>
            <button
              type="button"
              className={styles.annivTv}
              onClick={() =>
                open({
                  kind: 'video',
                  src: '/media/vid/feed/anniv24.mp4',
                  title: 'NewJeans 2nd Anniversary Clip (2024.07.22)',
                  date: '2024.07.22',
                  source: '@NewJeans_ADOR',
                })
              }
            >
              <AutoVideo
                src="/media/vid/feed/anniv24.mp4"
                label="NewJeans 2nd anniversary broadcast clip"
                className={styles.annivVid}
              />
              <span className={styles.annivBadge}>
                <Play size={14} fill="currentColor" /> WATCH WITH SOUND
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SCENE 5.4 — NEWJEANS.JP ON BUNINI TILE WITH FANNED PORTRAITS */}
      <section
        className={styles.jpSec}
        style={{ backgroundImage: `url(${BUNINI_TILE})` }}
        aria-label="newjeans.jp: Japan official fan club portraits"
      >
        <div className={styles.jpVeil} aria-hidden="true" />
        <div className={`container ${styles.jpInner}`}>
          <div className={styles.jpHeader}>
            <img loading="lazy" decoding="async"
              src={byName('jp4', 'fclogo.png')}
              alt="NewJeans Japan Official Fanclub"
              className={styles.jpLogo}
            />
            <span className={styles.dotKickerDark}>NEWJEANS.JP · JAPAN OFFICIAL SITE</span>
          </div>

          <div className={styles.jpFan}>
            {JP_PORTRAITS.map((p, idx) => (
              <motion.button
                key={p.name}
                type="button"
                className={styles.jpCard}
                style={{ '--fan': `${p.rot}deg` } as React.CSSProperties}
                whileHover={{ y: -14, rotate: 0, scale: 1.05, zIndex: 10 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                onClick={() =>
                  open(
                    { kind: 'image', src: p.src, title: `${p.name}: newjeans.jp`, source: 'newjeans.jp' },
                    JP_PORTRAITS.map((x) => ({
                      kind: 'image' as const,
                      src: x.src,
                      title: `${x.name}: newjeans.jp`,
                      source: 'newjeans.jp',
                    })),
                    idx,
                  )
                }
              >
                <img decoding="async" src={p.src} alt={`${p.name} newjeans.jp portrait`} loading="lazy" />
                <span>{p.name}</span>
              </motion.button>
            ))}
          </div>
          <div className={styles.jpScrapRow} aria-label="newjeans.jp archived group prints and collector badge">
            <ScrapbookArtifact
              src={JP2_GROUP}
              title="newjeans.jp Archive Group Portrait (v2)"
              source="newjeans.jp"
              caption="Japan FC · 2023"
              date="'23"
              variant="clipping"
              tape="blue"
              rotate={-3.5}
              className={styles.jpScrapPrint}
            />
            <ScrapbookArtifact
              src={JP2_CLUB}
              title="2023 Bunnies Club Official Japan Sticker"
              source="newjeans.jp"
              variant="sticker"
              rotate={6}
              className={styles.jpClubSticker}
            />
            <ScrapbookArtifact
              src={JP3_GROUP}
              title="newjeans.jp Archive Group Portrait (v3)"
              source="newjeans.jp"
              caption="Tokyo debut memories"
              date="'24"
              variant="clipping"
              tape="pink"
              rotate={3}
              className={styles.jpScrapPrint}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
