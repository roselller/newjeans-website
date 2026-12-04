import { FEED_PICKS, type FeedPick } from '@/data/feedPicks';
import { SPANS } from '@/data/spans';

const ALL_PICKS: FeedPick[] = Object.values(FEED_PICKS).flat().sort((a, b) => a.date.localeCompare(b.date));

/** Every feed post dated inside a chapter's span (see spans.ts), oldest first. */
export const photosBetween = (slug: string): FeedPick[] => {
  const [a, b] = SPANS[slug];
  return ALL_PICKS.filter((p) => p.date.slice(0, 7) >= a && p.date.slice(0, 7) <= b);
};
