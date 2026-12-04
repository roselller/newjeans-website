import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { allUrls, byName } from '@/data/assetIndex';
import { FEED_PICKS } from '@/data/feedPicks';
import { useLightbox } from '@/context/LightboxContext';
import { AutoVideo } from '@/components/AutoVideo';
import { ScrapbookArtifact } from '@/components/ScrapbookArtifact';
import { CandyIphone } from './CandyIphone';
import styles from './Era3GetUp.module.css';

const TRACK_BUBBLES_LEFT = [
  { id: 's-newjeans', title: 'New Jeans', note: '01 · Prologue', bg: '#5DB8F0', fg: '#1A1340', rot: -4 },
  { id: 's-supershy', title: 'Super Shy', note: '02 · Pre-Release', bg: '#FF7DBE', fg: '#2A1845', rot: 3 },
  { id: 's-eta', title: 'ETA', note: '03 · Title', bg: '#9577FF', fg: '#FFFFFF', rot: -3 },
];

const TRACK_BUBBLES_RIGHT = [
  { id: 's-coolwithyou', title: 'Cool With You', note: '04 · Title', bg: '#73CFCB', fg: '#162542', rot: 4 },
  { id: 's-getup', title: 'Get Up', note: '05 · Interlude', bg: '#F7B4DF', fg: '#2A2350', rot: -3 },
  { id: 's-asap', title: 'ASAP', note: '06 · Outro', bg: '#C8B6FF', fg: '#241B4B', rot: 3 },
];

const BG_MAIN = byName('v3', 'bg-main.png');
const JELLIES = [1, 2, 3, 4, 5, 6].map((n) => byName('lfGetUp', `jelly_0${n}.png`));
const STARS = [1, 2, 3, 4].map((n) => byName('lfGetUp', `raffle_star_0${n}.png`));
const HEARTS_BG = [byName('lfGetUp', 'bg_heart_01.png'), byName('lfGetUp', 'bg_heart_02.png')];

const PPG_DOLLS = [
  { name: 'Minji', src: byName('lfPpg', 'doll_minji.png') },
  { name: 'Hanni', src: byName('lfPpg', 'doll_hanni.png') },
  { name: 'Danielle', src: byName('lfPpg', 'doll_daniel.png') },
  { name: 'Haerin', src: byName('lfPpg', 'doll_haerin.png') },
  { name: 'Hyein', src: byName('lfPpg', 'doll_hyein.png') },
];

const PPG_STICKERS_V1 = allUrls('lkPpg1').slice(0, 12);
const PPG_STICKERS_V2 = allUrls('lkPpg2').slice(0, 10);
const PPG_CLOTH = allUrls('lfPpg', (n) => n.startsWith('cloth_')).slice(0, 8);

const BUNNYLAND_CARDS = [
  { name: 'Minji', src: byName('spotify', 'MINJI-e5899e7d.png'), rot: -10 },
  { name: 'Hanni', src: byName('spotify', 'HANNI-8da6fbda.png'), rot: -5 },
  { name: 'Danielle', src: byName('spotify', 'DANIELLE-0704b2a9.png'), rot: 0 },
  { name: 'Haerin', src: byName('spotify', 'HAERIN-0151ac7e.png'), rot: 5 },
  { name: 'Hyein', src: byName('spotify', 'HYEIN-d7f6e4b3.png'), rot: 10 },
];

const CARD_BACK = byName('spotify', 'card-back-7cd159d4.png');

const BUNINI_PLUSH = [1, 2, 3, 4, 5].map((n) => ({
  name: `bunini 0${n}`,
  src: byName('lfBunini', `part_02_img_06_0${n}.jpg`),
}));

const FILM_STILLS = [
  byName('nayeon', 'asap2_1440.png'),
  byName('nayeon', 'asap_3_1440.png'),
  byName('nayeon', 'asap4_1440.png'),
  byName('nayeon', 'asap5_1440.png'),
  byName('nayeon', 'asap6_1440.png'),
  byName('nayeon', 'asap7_1440.png'),
  byName('nayeon', 'lofi1_1440.png'),
  byName('nayeon', 'lofi2_1440.png'),
  byName('nayeon', 'lofi3_1440.png'),
  byName('nayeon', 'lofi4_1440.png'),
];

const APPLE_MUSIC_LOOPS = [
  { src: '/media/vid/am-1.mp4', label: 'Apple Music Motion 01' },
  { src: '/media/vid/am-2.mp4', label: 'Apple Music Motion 02' },
  { src: '/media/vid/am-3.mp4', label: 'Apple Music Motion 03' },
  { src: '/media/vid/am-4.mp4', label: 'Apple Music Motion 04' },
];

const BUNNYLAND_3D_BUNNY = byName('bunnyland', 'bunny.png');
const MIIGO_ANIME_CUTOUT = byName('lfMiigo', 'window_02_img.png');
const JP3_HEART_LOGO = byName('jp3', 'logo.png');
const CAPY_PRINTS = allUrls('lfCapy');

export const Era3GetUp: React.FC = () => {
  const [flipped, setFlipped] = useState<boolean[]>([true, false, true, false, false]);
  const { open } = useLightbox();

  const toggleCard = (idx: number) => {
    setFlipped((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const allFlipped = flipped.every(Boolean);

  const summerPrints = FEED_PICKS.e3.slice(0, 8);
  const summerGallery = useMemo(
    () =>
      summerPrints.map((p) => ({
        kind: 'image' as const,
        src: p.src,
        title: `${p.acct} · ${p.date}`,
        date: p.stamp,
        source: p.acct,
      })),
    [summerPrints],
  );

  return (
    <div id="e3" className={styles.era}>
      {/* SCENE 3.1 — AUTHENTIC NEWJEANS.KR V3 AIRBRUSHED STARFIELD + CENTERED CANDY IPHONE */}
      <section
        className={styles.hero}
        style={{ backgroundImage: `url(${BG_MAIN})` }}
        aria-label="Era 3 — Get Up candy iPhone hero"
      >
        {/* Ambient jellies, stars, hearts floating around hero */}
        <img loading="lazy" decoding="async" src={JELLIES[0]} alt="" aria-hidden="true" className={`${styles.floatDeco} ${styles.fd1} float-gentle`} />
        <img loading="lazy" decoding="async" src={STARS[0]} alt="" aria-hidden="true" className={`${styles.floatDeco} ${styles.fd2} float-gentle`} />
        <img loading="lazy" decoding="async" src={HEARTS_BG[0]} alt="" aria-hidden="true" className={`${styles.floatDeco} ${styles.fd3} float-gentle`} />
        <img loading="lazy" decoding="async" src={JELLIES[2]} alt="" aria-hidden="true" className={`${styles.floatDeco} ${styles.fd4} float-gentle`} />
        <img loading="lazy" decoding="async" src={STARS[1]} alt="" aria-hidden="true" className={`${styles.floatDeco} ${styles.fd5} float-gentle`} />
        <img loading="lazy" decoding="async" src={HEARTS_BG[1]} alt="" aria-hidden="true" className={`${styles.floatDeco} ${styles.fd6} float-gentle`} />

        <div className={`container ${styles.heroStage}`}>
          <div className={styles.heroTopHeader}>
            <span className={styles.pillKicker}>ERA 03 · JULY 2023 · 2ND EP · NEWJEANS.KR V3</span>
            <h2 className="sr-only">Get Up — July 2023</h2>
          </div>

          <div className={styles.centeredTriad}>
            {/* Left track bubbles */}
            <div className={styles.sideBubbles}>
              {TRACK_BUBBLES_LEFT.map((tb) => (
                <motion.div
                  key={tb.id}
                  id={tb.id}
                  className={styles.trackBubble}
                  style={{ background: tb.bg, color: tb.fg, rotate: tb.rot }}
                  whileHover={{ y: -6, rotate: 0, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                >
                  <span className={styles.tbNote}>{tb.note}</span>
                  <strong className={styles.tbTitle}>{tb.title}</strong>
                </motion.div>
              ))}
            </div>

            {/* Dead-center sculptural real iphone-mockup.png */}
            <div className={`${styles.iphoneCol} sd-scale`}>
              <CandyIphone />
            </div>

            {/* Right track bubbles */}
            <div className={styles.sideBubbles}>
              {TRACK_BUBBLES_RIGHT.map((tb) => (
                <motion.div
                  key={tb.id}
                  id={tb.id}
                  className={styles.trackBubble}
                  style={{ background: tb.bg, color: tb.fg, rotate: tb.rot }}
                  whileHover={{ y: -6, rotate: 0, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                >
                  <span className={styles.tbNote}>{tb.note}</span>
                  <strong className={styles.tbTitle}>{tb.title}</strong>
                </motion.div>
              ))}
            </div>
          </div>

          <p className={styles.heroFootnote}>
            Tap any tilted sticker inside the phone—Logo Maker, Get Rhythm, Phoning Rewards, or
            Summer 2023 Photos—or play the capsule bar right on the home screen.
          </p>
        </div>
      </section>

      {/* SCENE 3.2 — HALFTONE PINK POWERPUFF GIRLS COMIC */}
      <section className={styles.comicSec} aria-label="Powerpuff Girls official collaboration comic">
        <div className="container">
          <div className={`${styles.comicMasthead} sd-reveal`}>
            <span className={styles.comicBadge}>OFFICIAL COLLAB · CARTOON NETWORK × ADOR</span>
            <h3 className={styles.comicHeading}>Sugar, spice &amp; everything NewJeans.</h3>
          </div>

          <div className={styles.comicGrid}>
            {/* Panel 1 (Wide): Official 5-member PPG + Bunny Story Banner */}
            <button
              type="button"
              className={`${styles.panel} ${styles.panelWide}`}
              onClick={() =>
                open({
                  kind: 'image',
                  src: byName('lfPpg', 'story_banner_'),
                  title: 'The Powerpuff Girls × NewJeans — Official Story Banner',
                  source: 'Cartoon Network × ADOR × LINE FRIENDS',
                })
              }
              aria-label="Inspect Powerpuff Girls × NewJeans official story banner"
            >
              <img decoding="async"
                src={byName('lfPpg', 'story_banner_')}
                alt="Official Powerpuff Girls × NewJeans five-member group artwork with bunny"
                className={styles.panelCover}
                loading="lazy"
              />
              <span className={styles.comicTag}>ISSUE #03 · JULY 2023</span>
            </button>

            {/* Panel 2 (Square): Official PPG Rainbow Heart Group Visual */}
            <button
              type="button"
              className={styles.panel}
              onClick={() =>
                open({
                  kind: 'image',
                  src: byName('lfPpg', 'F8m29S4a8AE-UsL.jpg'),
                  title: 'Powerpuff Girls × NewJeans — LINE FRIENDS Pop-up Visual',
                  source: 'LINE FRIENDS Collection',
                })
              }
              aria-label="Inspect Powerpuff Girls LINE FRIENDS pop-up artwork"
            >
              <img decoding="async"
                src={byName('lfPpg', 'F8m29S4a8AE-UsL.jpg')}
                alt="Powerpuff Girls × NewJeans rainbow heart visual"
                className={styles.panelContain}
                loading="lazy"
              />
              <span className={styles.comicTag}>LINE FRIENDS POP-UP</span>
            </button>

            {/* Panel 3 (Left): Official Collab Lockup + Character Stickers over Ribbon Stationery */}
            <button
              type="button"
              className={`${styles.panel} ${styles.panelCollab}`}
              style={{ backgroundImage: `url(${byName('lfPpg', 'welcome_bg.jpg')})` }}
              onClick={() =>
                open({
                  kind: 'image',
                  src: byName('lfPpg', 'window_01_img.png'),
                  title: 'The Powerpuff Girls × NewJeans — Official Heart Cutout',
                  source: 'LINE FRIENDS Collection',
                })
              }
              aria-label="Inspect Powerpuff Girls × NewJeans official collab lockup"
            >
              <img decoding="async"
                src={byName('lfPpg', 'collabo_02.png')}
                alt="The Powerpuff Girls × NewJeans official collab logo"
                className={styles.collabLockup}
                loading="lazy"
              />
              <div className={styles.collabStickers} aria-hidden="true">
                {PPG_STICKERS_V1.slice(0, 4).map((src, i) => (
                  <img decoding="async"
                    key={src}
                    src={src}
                    alt=""
                    className={styles.collabSticker}
                    style={{ transform: `rotate(${i % 2 === 0 ? -7 : 7}deg)` }}
                    loading="lazy"
                  />
                ))}
              </div>
              <span className={styles.comicTag}>OFFICIAL COLLAB</span>
            </button>

            {/* Panel 4 (Wide): Official US Shop High-Res Layered PPG Starfield & Heart Logo */}
            <button
              type="button"
              className={`${styles.panel} ${styles.panelWide} ${styles.panelShopScene}`}
              style={{ backgroundImage: `url(${byName('shop1', 'NJ-PWR_BKG_DESK_r1.png')})` }}
              onClick={() =>
                open({
                  kind: 'image',
                  src: byName('shop1', 'NJ_D2C_Design_Draft-06.png'),
                  title: 'Get Up 2nd EP — Official Powerpuff Girls Hero Artwork',
                  source: 'shop.newjeans-official.us',
                })
              }
              aria-label="Inspect Get Up 2nd EP Powerpuff Girls hero artwork"
            >
              <img decoding="async"
                src={byName('shop1', 'NJ_D2C_Design_Draft-06.png')}
                alt="Official Powerpuff Girls characters and stars framing Get Up"
                className={styles.shopCharsLayer}
                loading="lazy"
              />
              <img decoding="async"
                src={byName('shop1', 'NJ_D2C_Design_Draft-04')}
                alt="New JEANS Get Up heart cutout logo"
                className={styles.shopLogoLayer}
                loading="lazy"
              />
              <span className={styles.comicTag}>GET UP · 2ND EP</span>
            </button>
          </div>

          {/* Rotated sticker ribbon */}
          <div className={styles.stickerRibbon}>
            <div className="marquee-shell">
              <div className={`marquee-track ${styles.ribbonTrack}`} style={{ '--mq-dur': '36s' } as React.CSSProperties}>
                {[...PPG_STICKERS_V1, ...PPG_CLOTH, ...PPG_STICKERS_V2, ...PPG_STICKERS_V1].map(
                  (src, idx) => (
                    <img decoding="async" key={idx} src={src} alt="" className={styles.ribbonSticker} loading="lazy" />
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Official 5-member PPG Doll Row */}
          <div className={styles.dollRow} aria-label="Official Powerpuff Girls plush dolls">
            {PPG_DOLLS.map((doll) => (
              <motion.button
                key={doll.name}
                type="button"
                className={styles.dollCard}
                whileHover={{ y: -10, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                onClick={() =>
                  open({
                    kind: 'image',
                    src: doll.src,
                    title: `${doll.name} — Official Powerpuff Girls Doll`,
                    source: 'LINE FRIENDS × Powerpuff Girls',
                  })
                }
              >
                <img decoding="async" src={doll.src} alt={`${doll.name} official PPG doll`} loading="lazy" />
                <span>{doll.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 3.3 — BUNNYLAND ARCADE + FANNED 3D FLIP CARDS */}
      <section className={styles.arcadeSec} aria-label="Bunnyland arcade flip cards">
        <AutoVideo
          src="/media/vid/v3-game-bg.mp4"
          label="Bunnyland arcade backdrop"
          className={styles.arcadeBg}
        />
        <div className={styles.arcadeVeil} aria-hidden="true" />

        <div className={`container ${styles.arcadeInner}`}>
          <ScrapbookArtifact
            src={BUNNYLAND_3D_BUNNY}
            title="Spotify Bunnyland 3D Headphone Bunny"
            source="bunnyland.kr"
            variant="cutout"
            rotate={-8}
            className={styles.arcadeMascot}
          />
          <div className={styles.arcadeTop}>
            <img loading="lazy" decoding="async"
              src={byName('spotify', 'bunnyland-4097793d.png')}
              alt="Bunnyland logo"
              className={styles.bunnylandLogo}
            />
            <h3 className={styles.pixelHeading}>SELECT YOUR BUNNY CARD</h3>
            <p className={styles.arcadeSub}>
              Tap any card to flip between the Spotify Bunnyland mystery back and member character
              portrait.
            </p>
            <button
              type="button"
              className={styles.pixelBtn}
              onClick={() => setFlipped(BUNNYLAND_CARDS.map(() => !allFlipped))}
            >
              {allFlipped ? 'HIDE ALL CARDS' : 'FLIP ALL 5 CARDS'}
            </button>
          </div>

          <div className={styles.cardFan}>
            {BUNNYLAND_CARDS.map((card, idx) => {
              const isFaceUp = flipped[idx];
              return (
                <button
                  key={card.name}
                  type="button"
                  className={styles.flipSlot}
                  style={{ '--fan-rot': `${card.rot}deg` } as React.CSSProperties}
                  onClick={() => toggleCard(idx)}
                  aria-pressed={isFaceUp}
                  aria-label={`${card.name} Bunnyland card (${isFaceUp ? 'face up' : 'face down'})`}
                >
                  <motion.span
                    className={styles.flipInner}
                    animate={{ rotateY: isFaceUp ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  >
                    <span className={styles.flipFront}>
                      <img loading="lazy" decoding="async" src={CARD_BACK} alt="Bunnyland card back" className={styles.cardBackBg} />
                      <span className={styles.cardBackArt} aria-hidden="true">
                        <img loading="lazy" decoding="async"
                          src={byName('spotify', 'bunny-2dab377f.png')}
                          alt=""
                          className={styles.cardBackBunny}
                        />
                        <img loading="lazy" decoding="async"
                          src={byName('spotify', 'pixel-heart-e0bbbcdf.png')}
                          alt=""
                          className={styles.cardBackHeart}
                        />
                        <span className={styles.cardBackPrompt}>TAP TO FLIP</span>
                      </span>
                    </span>
                    <span className={styles.flipBack}>
                      <img loading="lazy" decoding="async" src={card.src} alt={`${card.name} Bunnyland card`} />
                      <span className={styles.flipName}>{card.name.toUpperCase()}</span>
                    </span>
                  </motion.span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCENE 3.4 — ASAP / BUNINI PASTEL STAGE */}
      <section className={styles.asapSec} aria-label="ASAP and bunini summer 2023 gallery">
        <div className="container">
          <div className={`${styles.asapHead} sd-reveal`}>
            <img loading="lazy" decoding="async"
              src={byName('lfBunini', 'ip_bunini_name.d6e861e3afdf2fa82b75.png')}
              alt="bunini"
              className={styles.buniniTitle}
            />
            <h3 className={styles.asapHeading}>ASAP, bunini &amp; a pastel summer.</h3>
            <p className={styles.asapSub}>
              Plush polaroids, Lo-Fi &amp; ASAP film stills from nayeon-kim.com, Apple Music square
              loops, and eight taped prints from summer 2023.
            </p>
          </div>

          {/* Scrapbook collage: Miigo 5-member Y2K cyber-anime cutout + Get Up heart wordmark + Capybara polaroids */}
          <div className={styles.asapScrapbook} aria-label="Get Up era pasted anime cutouts and scrapbook artifacts">
            <ScrapbookArtifact
              src={MIIGO_ANIME_CUTOUT}
              title="NewJeans Cyber-Pastel 5-Member Anime Cutout — Miigo × LINE FRIENDS"
              source="LINE FRIENDS Collection · Miigo"
              variant="cutout"
              rotate={-2}
              className={styles.miigoCutout}
            />
            <div className={styles.asapScrapRight}>
              <ScrapbookArtifact
                src={JP3_HEART_LOGO}
                title="Get Up Heart-Cutout NewJEANS Wordmark"
                source="newjeans.jp"
                variant="sticker"
                rotate={3}
                className={styles.jp3Sticker}
              />
              <div className={styles.capyPair}>
                {CAPY_PRINTS.slice(0, 2).map((src, i) => (
                  <ScrapbookArtifact
                    key={src}
                    src={src}
                    title={`LINE FRIENDS Capybara Scrapbook Print #${i + 1}`}
                    source="LINE FRIENDS Collection"
                    caption={i === 0 ? 'summer bunini' : 'pastel friends'}
                    date="'23 07"
                    variant="polaroid"
                    tape={i === 0 ? 'pink' : 'blue'}
                    rotate={i === 0 ? -4 : 4}
                    className={styles.capyPolaroid}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Plush polaroids */}
          <div className={styles.plushRow}>
            {BUNINI_PLUSH.map((plush, i) => (
              <button
                key={plush.name}
                type="button"
                className={`taped-print ${styles.plushCard}`}
                style={{ transform: `rotate(${i % 2 === 0 ? -3 : 3}deg)` }}
                onClick={() =>
                  open({
                    kind: 'image',
                    src: plush.src,
                    title: `${plush.name} plush portrait`,
                    source: 'LINE FRIENDS Collection (bunini)',
                  })
                }
              >
                <span className="taped-print-tape" aria-hidden="true" />
                <img decoding="async" src={plush.src} alt={plush.name} loading="lazy" />
                <span className={styles.plushCap}>{plush.name}</span>
              </button>
            ))}
          </div>

          {/* Horizontal film strip of ASAP & Lo-Fi stills */}
          <div className={styles.filmStripWrap}>
            <div className={styles.sprockets} aria-hidden="true" />
            <div className="marquee-shell">
              <div className={`marquee-track ${styles.filmTrack}`} style={{ '--mq-dur': '44s' } as React.CSSProperties}>
                {[...FILM_STILLS, ...FILM_STILLS].map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className={styles.filmCell}
                    onClick={() =>
                      open({
                        kind: 'image',
                        src,
                        title: `ASAP / Lo-Fi Still #${(i % FILM_STILLS.length) + 1}`,
                        source: 'nayeon-kim.com',
                      })
                    }
                    aria-label={`Inspect ASAP film still ${(i % FILM_STILLS.length) + 1}`}
                  >
                    <img decoding="async" src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.sprockets} aria-hidden="true" />
          </div>

          {/* 4 Apple Music motion loops */}
          <div className={styles.appleRow}>
            {APPLE_MUSIC_LOOPS.map((loop) => (
              <div key={loop.label} className={styles.appleCard}>
                <AutoVideo src={loop.src} label={loop.label} className={styles.appleVid} />
                <span className={styles.appleCap}>{loop.label}</span>
              </div>
            ))}
          </div>

          {/* 8 Taped Summer 2023 feed prints */}
          <div className={styles.summerGrid}>
            {summerPrints.map((p, idx) => (
              <button
                key={p.key}
                type="button"
                className={`taped-print ${styles.summerPrint}`}
                style={{ transform: `rotate(${idx % 2 === 0 ? -2.5 : 2.5}deg)` }}
                onClick={() => open(summerGallery[idx], summerGallery, idx)}
              >
                <span className="taped-print-tape" aria-hidden="true" />
                <img decoding="async" src={p.src} alt={`View summer 2023 photo from ${p.date}`} className={styles.summerPrintImg} loading="lazy" />
                <span className="camera-date">{p.stamp}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
