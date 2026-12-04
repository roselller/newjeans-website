import React from 'react';
import { useStore } from '@nanostores/react';
import { audioState, play, playSfx, stop, toggle } from '@/stores/audio';

// Backed by a module-level store, so every island (each its own React root) shares one player.
export interface AudioContextValue {
  currentId: string | null;
  currentLabel: string;
  isPlaying: boolean;
  play: typeof play;
  toggle: typeof toggle;
  stop: typeof stop;
  playSfx: typeof playSfx;
}

export function useAudio(): AudioContextValue {
  const s = useStore(audioState);
  return { ...s, play, toggle, stop, playSfx };
}

// Kept for API compatibility: no provider is needed any more.
export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => <>{children}</>;
