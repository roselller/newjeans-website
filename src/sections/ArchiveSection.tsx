import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Music, Play } from 'lucide-react';
import { allUrls } from '@/data/assetIndex';
import { CREDITS } from '@/data/credits';
import { useLightbox, type LightboxItem } from '@/context/LightboxContext';
import { thumb } from '@/data/thumb';
import styles from './ArchiveSection.module.css';

interface AssetRecord {
  slug: string;
  src: string;
  name: string;
  group: string;
  sub: string;
  ext: string;
  w: number;
  h: number;
  cell: string | null;
  full: string | null;
  anim: string | null;
  audio: string | null;
}

// Compact tuple from public/data/feed-manifest.json:
// [atlasIdx, col, row, date, acctIdx (0=twt,1=ador), isVideo, key, hasFull, clipName]
type FeedRow = [number, number, number, string, number, number, string, number, string];

interface FeedManifest {
  atlases: [string, number, number][];
  posts: FeedRow[];
}

const BANNERS = allUrls('layouts', (n) => n.includes('banner'));
const AVATARS = allUrls('layouts', (n) => !n.includes('banner'));

const YEARS = ['All', '2022', '2023', '2024', '2025', '2026'] as const;
const MONTHS = [
  { num: 0, label: 'All' },
  { num: 1, label: 'Jan' },
  { num: 2, label: 'Feb' },
  { num: 3, label: 'Mar' },
  { num: 4, label: 'Apr' },
  { num: 5, label: 'May' },
  { num: 6, label: 'Jun' },
  { num: 7, label: 'Jul' },
  { num: 8, label: 'Aug' },
  { num: 9, label: 'Sep' },
  { num: 10, label: 'Oct' },
  { num: 11, label: 'Nov' },
  { num: 12, label: 'Dec' },
];

export const ArchiveSection: React.FC = () => {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [assets, setAssets] = useState<AssetRecord[] | null>(null);
  const [feedData, setFeedData] = useState<FeedManifest | null>(null);

  // Asset filters
  const [assetGroup, setAssetGroup] = useState<string>('All');
  const [assetLimit, setAssetLimit] = useState<number>(120);

  // Feed filters (96 at a time per brief)
  const [feedAcct, setFeedAcct] = useState<-1 | 0 | 1>(-1);
  const [feedYear, setFeedYear] = useState<string>('2022');
  const [feedMonth, setFeedMonth] = useState<number>(0);
  const [feedLimit, setFeedLimit] = useState<number>(96);

  const { open } = useLightbox();

  useEffect(() => {
    let alive = true;
    Promise.all([
      fetch('/data/assets-manifest.json').then((r) => r.json() as Promise<AssetRecord[]>),
      fetch('/data/feed-manifest.json').then((r) => r.json() as Promise<FeedManifest>),
    ])
      .then(([a, f]) => {
        if (!alive) return;
        setAssets(a);
        setFeedData(f);
      })
      .catch(() => {
        // graceful fallback
      });
    return () => {
      alive = false;
    };
  }, []);

  const groupChips = useMemo(() => {
    if (!assets) return [];
    const counts = new Map<string, number>();
    for (const item of assets) {
      counts.set(item.group, (counts.get(item.group) ?? 0) + 1);
    }
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    return [{ group: 'All', count: assets.length }, ...sorted.map(([group, count]) => ({ group, count }))];
  }, [assets]);

  const filteredAssets = useMemo(() => {
    if (!assets) return [];
    return assetGroup === 'All' ? assets : assets.filter((a) => a.group === assetGroup);
  }, [assets, assetGroup]);

  const visibleAssets = useMemo(
    () => filteredAssets.slice(0, assetLimit),
    [filteredAssets, assetLimit],
  );

  const filteredFeed = useMemo(() => {
    if (!feedData) return [];
    return feedData.posts.filter((row) => {
      const date = row[3];
      const acct = row[4];
      if (feedAcct !== -1 && acct !== feedAcct) return false;
      if (feedYear !== 'All' && !date.startsWith(feedYear)) return false;
      if (feedMonth !== 0) {
        const m = Number(date.slice(5, 7));
        if (m !== feedMonth) return false;
      }
      return true;
    });
  }, [feedData, feedAcct, feedYear, feedMonth]);

  const visibleFeed = useMemo(
    () => filteredFeed.slice(0, feedLimit),
    [filteredFeed, feedLimit],
  );

  const openAssetLightbox = (item: AssetRecord) => {
    if (item.audio) {
      open({
        kind: 'audio',
        src: item.audio,
        title: item.name,
        caption: item.src,
        source: item.group,
      });
      return;
    }
    const src = item.anim || item.full || item.cell;
    if (!src) return;
    open({
      kind: 'image',
      src,
      title: item.name,
      caption: `${item.src}${item.w && item.h ? ` · ${item.w}×${item.h}` : ''}`,
      source: item.group,
    });
  };

  const buildFeedLightboxItem = (row: FeedRow): LightboxItem => {
    const [atlasIdx, col, rowIdx, date, acctIdx, isVideo, key, hasFull, clipName] = row;
    const handle = acctIdx === 0 ? '@NewJeans_twt' : '@NewJeans_ADOR';
    const stamp = `'${date.slice(2, 4)} ${date.slice(5, 7)} ${date.slice(8, 10)}`;

    if (clipName) {
      return {
        kind: 'video',
        src: `/media/vid/feed/${clipName}.mp4`,
        title: `${handle} · Official Video`,
        date: stamp,
        caption: `${date} · ${key}`,
        source: handle,
      };
    }
    if (hasFull) {
      return {
        kind: 'image',
        src: `/media/ffull/${key}.webp`,
        title: `${handle} · ${date}`,
        date: stamp,
        caption: isVideo ? 'Video poster frame (high-res)' : 'Official feed photo',
        source: handle,
      };
    }
    const atlas = feedData?.atlases[atlasIdx] ?? ['feed00', 8, 8];
    return {
      kind: 'atlas',
      src: `${atlas[0]}-${col}-${rowIdx}`,
      title: `${handle} · ${date}`,
      date: stamp,
      caption: isVideo
        ? 'Official video post (archived thumbnail frame)'
        : 'Official feed post (archived thumbnail frame)',
      source: handle,
      atlas: {
        url: `/media/fatlas/${atlas[0]}.webp`,
        cols: atlas[1],
        rows: atlas[2],
        col,
        row: rowIdx,
      },
    };
  };

  const openFeedLightbox = (idx: number) => {
    const gallery = visibleFeed.map(buildFeedLightboxItem);
    open(gallery[idx], gallery, idx);
  };

  return (
    <section id="archive" className={styles.section} aria-label="Archive and credits">
      <div className="container">
        <header className={`${styles.header} sd-reveal`}>
          <span className={styles.kicker}>Archive</span>
          <h2 className={styles.heading}>Every file in the folder.</h2>
          <p className={styles.lead}>
            All {assets ? assets.length.toLocaleString() : '1,007'} design pieces and{' '}
            {feedData ? feedData.posts.length.toLocaleString() : '2,668'} official social posts
            archived across 2022-2026. Click any item to open it in the Lightbox.
          </p>
        </header>

        {/* 1. Channel art carousel + avatars */}
        <div className={styles.block}>
          <div className={styles.blockBar}>
            <h3 className={styles.subHeading}>Channel art, 2022 → 2024</h3>
            <div className={styles.carouselCtrls}>
              <span className={styles.counter}>
                {bannerIdx + 1} / {BANNERS.length}
              </span>
              <button
                type="button"
                className={styles.circleBtn}
                onClick={() => setBannerIdx((i) => (i - 1 + BANNERS.length) % BANNERS.length)}
                aria-label="Previous channel banner"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className={styles.circleBtn}
                onClick={() => setBannerIdx((i) => (i + 1) % BANNERS.length)}
                aria-label="Next channel banner"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <button
            type="button"
            className={styles.bannerFrame}
            onClick={() =>
              open(
                {
                  kind: 'image',
                  src: BANNERS[bannerIdx],
                  title: `Channel Banner ${bannerIdx + 1} / ${BANNERS.length}`,
                  source: 'Layouts · Official Channel Art',
                },
                BANNERS.map((u, bi) => ({
                  kind: 'image' as const,
                  src: u,
                  title: `Channel Banner ${bi + 1} / ${BANNERS.length}`,
                  source: 'Layouts · Official Channel Art',
                })),
                bannerIdx,
              )
            }
 aria-label={`NewJeans channel banner ${bannerIdx + 1}`}
>
            <img loading="lazy" decoding="async" src={BANNERS[bannerIdx]} alt={`NewJeans channel banner ${bannerIdx + 1}`} />
          </button>

          <div className={styles.avatarRow} aria-label="Official profile avatars">
            {AVATARS.map((url, idx) => (
              <button
                key={url}
                type="button"
                className={styles.avatarTile}
                onClick={() =>
                  open({
                    kind: 'image',
                    src: url,
                    title: `Channel Avatar #${idx + 1}`,
                    source: 'Layouts · Official Channel Art',
                  })
                }
                aria-label={`Inspect profile avatar ${idx + 1}`}
              >
                <img decoding="async" src={thumb(url)} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* 2. Filterable Asset Grid */}
        <div className={styles.block}>
          <div className={styles.blockBar}>
            <div>
              <h3 className={styles.subHeading}>Design folder by source</h3>
              <p className={styles.caption}>
                Showing {visibleAssets.length.toLocaleString()} of{' '}
                {filteredAssets.length.toLocaleString()} pieces
                {assetGroup !== 'All' ? ` in ${assetGroup}` : ''}.
              </p>
            </div>
          </div>

          <div role="radiogroup" aria-label="Filter assets by source" className={styles.chipRow}>
            {groupChips.map((c) => (
              <button
                key={c.group}
                type="button"
                role="radio"
                aria-checked={assetGroup === c.group}
                className={`${styles.chip} ${assetGroup === c.group ? styles.chipOn : ''}`}
                onClick={() => {
                  setAssetGroup(c.group);
                  setAssetLimit(120);
                }}
              >
                <span>{c.group}</span>
                <small>{c.count}</small>
              </button>
            ))}
          </div>

          <div className={styles.assetGrid}>
            {visibleAssets.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={styles.assetTile}
                onClick={() => openAssetLightbox(item)}
                title={`${item.src}: click to inspect`}
              >
                <span className="sr-only">Inspect {item.name} from {item.group}. </span>
                {item.cell ? (
                  <img decoding="async" src={item.cell} alt="" loading="lazy" />
                ) : item.audio ? (
                  <span className={styles.audioCell}>
                    <Music size={20} />
                    <small>{item.name.slice(0, 12)}</small>
                  </span>
                ) : (
                  <span className={styles.fontCell}>{item.ext.toUpperCase()}</span>
                )}
              </button>
            ))}
          </div>

          {visibleAssets.length < filteredAssets.length && (
            <div className={styles.loadMoreWrap}>
              <button
                type="button"
                className={styles.loadMoreBtn}
                onClick={() => setAssetLimit((n) => n + 120)}
              >
                Load 120 more ({filteredAssets.length - visibleAssets.length} remaining)
              </button>
            </div>
          )}
        </div>

        {/* 3. "The Feed" — all 2,668 official posts (2022 -> 2026), 96 at a time */}
        <div className={styles.block}>
          <div className={styles.feedHeader}>
            <div>
              <span className={styles.kicker}>The feed</span>
              <h3 className={styles.feedHeading}>2022 → 2026, post by post.</h3>
            </div>

            <div role="radiogroup" aria-label="Filter feed by account" className={styles.chipRow}>
              {[
                { val: -1 as const, label: 'All accounts' },
                { val: 0 as const, label: '@NewJeans_twt' },
                { val: 1 as const, label: '@NewJeans_ADOR' },
              ].map((ac) => (
                <button
                  key={ac.label}
                  type="button"
                  role="radio"
                  aria-checked={feedAcct === ac.val}
                  className={`${styles.chip} ${feedAcct === ac.val ? styles.chipOn : ''}`}
                  onClick={() => {
                    setFeedAcct(ac.val);
                    setFeedLimit(96);
                  }}
                >
                  {ac.label}
                </button>
              ))}
            </div>
          </div>

          <div role="radiogroup" aria-label="Filter feed by year" className={styles.chipRow}>
            {YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                role="radio"
                aria-checked={feedYear === yr}
                className={`${styles.chip} ${feedYear === yr ? styles.chipOn : ''}`}
                onClick={() => {
                  setFeedYear(yr);
                  setFeedMonth(0);
                  setFeedLimit(96);
                }}
              >
                {yr}
              </button>
            ))}
          </div>

          <div role="radiogroup" aria-label="Filter feed by month" className={styles.chipRow}>
            {MONTHS.map((m) => (
              <button
                key={m.num}
                type="button"
                role="radio"
                aria-checked={feedMonth === m.num}
                className={`${styles.chipSm} ${feedMonth === m.num ? styles.chipOn : ''}`}
                onClick={() => {
                  setFeedMonth(m.num);
                  setFeedLimit(96);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          <p className={styles.caption}>
            Showing {visibleFeed.length.toLocaleString()} of {filteredFeed.length.toLocaleString()}{' '}
            matching posts (loads 96 at a time · videos marked ▶).
          </p>

          <div className={styles.feedGrid}>
            {visibleFeed.map((row, idx) => {
              const [atlasIdx, col, rowIdx, date, acctIdx, isVideo, key] = row;
              const atlas = feedData?.atlases[atlasIdx] ?? ['feed00', 8, 8];
              const bgX = atlas[1] > 1 ? (col / (atlas[1] - 1)) * 100 : 0;
              const bgY = atlas[2] > 1 ? (rowIdx / (atlas[2] - 1)) * 100 : 0;
              return (
                <button
                  key={`${key}-${idx}`}
                  type="button"
                  className={styles.feedTile}
                  onClick={() => openFeedLightbox(idx)}
                >
                  <span className="sr-only">Inspect {acctIdx === 0 ? '@NewJeans_twt' : '@NewJeans_ADOR'} {isVideo ? 'video' : 'photo'} from {date}. </span>
                  <span
                    className={styles.feedThumb}
                    style={{
                      backgroundImage: `url(/media/fatlas/${atlas[0]}.webp)`,
                      backgroundSize: `${atlas[1] * 100}% ${atlas[2] * 100}%`,
                      backgroundPosition: `${bgX}% ${bgY}%`,
                    }}
                  />
                  {isVideo === 1 && (
                    <span className={styles.videoBadge} aria-label="Video post">
                      <Play size={11} fill="currentColor" />
                    </span>
                  )}
                  <span className={styles.feedDate}>{date.slice(2)}</span>
                </button>
              );
            })}
          </div>

          {visibleFeed.length < filteredFeed.length && (
            <div className={styles.loadMoreWrap}>
              <button
                type="button"
                className={styles.loadMoreBtn}
                onClick={() => setFeedLimit((n) => n + 96)}
              >
                Load 96 more ({(filteredFeed.length - visibleFeed.length).toLocaleString()} remaining)
              </button>
            </div>
          )}
        </div>

        {/* 4. Credits & Fan-Made Disclaimer */}
        <div className={styles.creditsBlock}>
          <span className={styles.kicker}>Credits</span>
          <h3 className={styles.feedHeading}>Built from remarkable work.</h3>
          <p className={styles.caption}>
            Every archived image, loop, font, and sound belongs to its creators: ADOR, the studios
            and designers below, and the artists who shared their studies.
          </p>

          <ul className={styles.creditsList}>
            {CREDITS.map((c) => (
              <li key={c.source} className={styles.creditRow}>
                <span className={styles.creditSource}>{c.source}</span>
                <span className={styles.creditRole}>{c.role}</span>
              </li>
            ))}
          </ul>

          <footer className={styles.footer}>
            <p className={styles.disclaimer}>
              A fan-made tribute website. Not affiliated with, endorsed by, or connected to ADOR,
              HYBE, or any featured brand. Dates and milestones current as of November 2026.
            </p>
            <a href="#top" className={styles.topLink}>
              Back to top ↑
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
};
