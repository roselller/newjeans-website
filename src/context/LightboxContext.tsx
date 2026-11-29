import React, { createContext, useCallback, useContext, useState } from 'react';

export interface LightboxItem {
  kind: 'image' | 'video' | 'audio' | 'atlas';
  src: string;
  title?: string;
  caption?: string;
  source?: string;
  date?: string;
  atlas?: {
    url: string;
    cols: number;
    rows: number;
    col: number;
    row: number;
  };
}

interface LightboxState {
  items: LightboxItem[];
  index: number;
}

interface LightboxContextValue {
  state: LightboxState | null;
  open: (item: LightboxItem, gallery?: LightboxItem[], startIndex?: number) => void;
  close: () => void;
  next: () => void;
  prev: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export const LightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LightboxState | null>(null);

  const open = useCallback((item: LightboxItem, gallery?: LightboxItem[], startIndex?: number) => {
    if (gallery && gallery.length > 0) {
      setState({ items: gallery, index: startIndex ?? 0 });
    } else {
      setState({ items: [item], index: 0 });
    }
  }, []);

  const close = useCallback(() => setState(null), []);

  const next = useCallback(() => {
    setState((s) => (s ? { ...s, index: (s.index + 1) % s.items.length } : null));
  }, []);

  const prev = useCallback(() => {
    setState((s) =>
      s ? { ...s, index: (s.index - 1 + s.items.length) % s.items.length } : null,
    );
  }, []);

  return (
    <LightboxContext.Provider value={{ state, open, close, next, prev }}>
      {children}
    </LightboxContext.Provider>
  );
};

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox must be used inside LightboxProvider');
  return ctx;
}
