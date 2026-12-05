// Official videos, found by search and confirmed with the public YouTube oEmbed endpoint
// (author_name must be HYBE LABELS, NewJeans or League of Legends). Embeds are click-to-load via youtube-nocookie.
export interface Video { id: string; label: string }

const V = (id: string, label = 'Official MV'): Video => ({ id, label });

const BY_TRACK: Record<string, Video> = {
  'hype boy': V('11cta61wi0g', 'Official MV'),
  attention: V('js1CtxSY38I'),
  cookie: V('VOmIplFAGeg'),
  hurt: V('tVIXY14aJms'),
  ditto: V('pSUydWEqKwE', 'Official MV, side A'),
  omg: V('sVTy_wmn5SU', 'Official MV, performance ver.'),
  'super shy': V('ArmDp-zijuc'),
  eta: V('jOTfBlKSQYY'),
  'cool with you': V('zsYSSVoQnP4', 'Official MV, side A'),
  'get up': V('nJDMAjwxthM', "Official MV, side B (with Cool With You)"),
  asap: V('dJdqn5v4Dkw'),
  zero: V('XIOoqJyx8E4'),
  gods: V('C3GouGa0noM', 'Official MV, League of Legends'),
  'how sweet': V('Q3K0TOvTOno'),
  'bubble gum': V('ft70sAYrFyY'),
  supernatural: V('ZncbtRo7RXs', 'Official MV, part 1'),
  'right now': V('m6pTbEz4w3o'),
};

export const videoFor = (track: string): Video | undefined => BY_TRACK[track.trim().toLowerCase()];

export const YTM_CHANNEL = 'https://music.youtube.com/@NewJeans_official';
/** YouTube Music search for a track (no id is claimed where none is verified). */
export const ytmSearch = (q: string) => `https://music.youtube.com/search?q=${encodeURIComponent(`NewJeans ${q}`)}`;
export const ytmLink = (track: string) => { const v = videoFor(track); return v ? `https://music.youtube.com/watch?v=${v.id}` : ytmSearch(track); };
