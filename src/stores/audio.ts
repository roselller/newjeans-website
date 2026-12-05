// Module-level audio store: one <audio> element for the whole site, shared by every island,
// the corner sound toggle and every page (it survives ClientRouter navigations).
import { atom } from 'nanostores';

export interface PlayOptions {
  loop?: boolean;
  label?: string;
  volume?: number;
}

export interface AudioState {
  currentId: string | null;
  currentLabel: string;
  isPlaying: boolean;
}

export const audioState = atom<AudioState>({ currentId: null, currentLabel: '', isPlaying: false });

let el: HTMLAudioElement | null = null;
const set = (patch: Partial<AudioState>) => audioState.set({ ...audioState.get(), ...patch });

function ensure(): HTMLAudioElement | null {
  if (typeof Audio === 'undefined') return null;
  if (el) return el;
  el = new Audio();
  el.preload = 'none';
  el.addEventListener('ended', () => {
    if (!el!.loop) set({ isPlaying: false, currentId: null });
  });
  el.addEventListener('pause', () => set({ isPlaying: false }));
  el.addEventListener('play', () => set({ isPlaying: true }));
  return el;
}

export function stop() {
  const a = ensure();
  if (!a) return;
  a.pause();
  a.currentTime = 0;
  set({ isPlaying: false, currentId: null, currentLabel: '' });
}

export function play(id: string, src: string, opts: PlayOptions = {}) {
  const a = ensure();
  if (!a) return;
  a.pause();
  a.src = src;
  a.loop = opts.loop ?? false;
  a.volume = opts.volume ?? 0.72;
  a.currentTime = 0;
  set({ currentId: id, currentLabel: opts.label ?? id });
  a.play()?.catch(() => set({ isPlaying: false }));
}

export function toggle(id: string, src: string, opts: PlayOptions = {}) {
  const a = ensure();
  if (!a) return;
  const { currentId } = audioState.get();
  if (currentId === id && !a.paused) {
    a.pause();
    return;
  }
  if (currentId === id && a.paused && a.src) {
    a.play()?.catch(() => {});
    return;
  }
  play(id, src, opts);
}

export function playSfx(src: string) {
  if (typeof Audio === 'undefined') return;
  const sfx = new Audio(src);
  sfx.volume = 0.35;
  sfx.play()?.catch(() => {});
}
