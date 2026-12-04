import { atom } from 'nanostores';

export interface LightboxItem {
  kind: 'image' | 'video' | 'audio' | 'atlas';
  src: string;
  title?: string;
  caption?: string;
  source?: string;
  date?: string;
  atlas?: { url: string; cols: number; rows: number; col: number; row: number };
}

export interface LightboxState {
  items: LightboxItem[];
  index: number;
  /** element that opened the lightbox, so focus can be restored on close */
  trigger: HTMLElement | null;
}

export const lightboxState = atom<LightboxState | null>(null);

export function open(item: LightboxItem, gallery?: LightboxItem[], startIndex?: number) {
  const trigger = typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null;
  lightboxState.set(
    gallery && gallery.length > 0
      ? { items: gallery, index: startIndex ?? 0, trigger }
      : { items: [item], index: 0, trigger },
  );
}
export function close() {
  const s = lightboxState.get();
  lightboxState.set(null);
  s?.trigger?.focus?.();
}
export function next() {
  const s = lightboxState.get();
  if (s) lightboxState.set({ ...s, index: (s.index + 1) % s.items.length });
}
export function prev() {
  const s = lightboxState.get();
  if (s) lightboxState.set({ ...s, index: (s.index - 1 + s.items.length) % s.items.length });
}
