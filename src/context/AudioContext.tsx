import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface PlayOptions {
  loop?: boolean;
  label?: string;
  volume?: number;
}

interface AudioContextValue {
  currentId: string | null;
  currentLabel: string;
  isPlaying: boolean;
  play: (id: string, src: string, opts?: PlayOptions) => void;
  toggle: (id: string, src: string, opts?: PlayOptions) => void;
  stop: () => void;
  playSfx: (src: string) => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [currentLabel, setCurrentLabel] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audioRef.current = audio;

    const onEnded = () => {
      if (!audio.loop) {
        setIsPlaying(false);
        setCurrentId(null);
      }
    };
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('play', onPlay);

    return () => {
      audio.pause();
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('play', onPlay);
    };
  }, []);

  const stop = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    a.currentTime = 0;
    setIsPlaying(false);
    setCurrentId(null);
    setCurrentLabel('');
  }, []);

  const play = useCallback((id: string, src: string, opts: PlayOptions = {}) => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    a.src = src;
    a.loop = opts.loop ?? false;
    a.volume = opts.volume ?? 0.72;
    a.currentTime = 0;
    setCurrentId(id);
    setCurrentLabel(opts.label ?? id);
    const p = a.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const toggle = useCallback(
    (id: string, src: string, opts: PlayOptions = {}) => {
      const a = audioRef.current;
      if (!a) return;
      if (currentId === id && !a.paused) {
        a.pause();
        setIsPlaying(false);
        return;
      }
      if (currentId === id && a.paused && a.src) {
        const p = a.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
        return;
      }
      play(id, src, opts);
    },
    [currentId, play],
  );

  const playSfx = useCallback((src: string) => {
    const sfx = new Audio(src);
    sfx.volume = 0.35;
    const p = sfx.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }, []);

  return (
    <AudioContext.Provider
      value={{ currentId, currentLabel, isPlaying, play, toggle, stop, playSfx }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
