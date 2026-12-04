import releases from './releases.json';

export interface Track { n: number; name: string; ms: number; url: string }
export interface Release { id: string; title: string; date: string; tracks: Track[]; apple: string }

export const RELEASES = releases as Release[];
export const releaseById = (id: string) => RELEASES.find((r) => r.id === id)!;
export const ARTIST_SPOTIFY = 'https://open.spotify.com/artist/6HvZYsbFfjnjFrWF950C9d';
// Spotify links are searches: the public Spotify pages expose no album ids without an API key.
export const spotifySearch = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(`${q} NewJeans`)}`;
export const duration = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.round((ms % 60000) / 1000)).padStart(2, '0')}`;
// "NewJeans 2nd EP 'Get Up'" -> "Get Up"; keeps short, honest titles for display
export const shortTitle = (t: string) =>
  t.replace(/^NewJeans (1st|2nd) EP '(.+)'$/, '$2').replace(/^NewJeans '(.+)' - Single$/, '$1').replace(/ - (Single|EP)$/, '')
    .replace(/ \(from .+$/, '').replace(/ \[feat\..+$/, '').replace(/^MY DEMON, Pt\. 1 \(Original Soundtrack\)$/, 'My Demon, Pt. 1');
