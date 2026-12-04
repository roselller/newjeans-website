import React from 'react';
import { useStore } from '@nanostores/react';
import { lightboxState, open, close, next, prev } from '@/stores/lightbox';
export type { LightboxItem } from '@/stores/lightbox';

export function useLightbox() {
  const state = useStore(lightboxState);
  return { state, open, close, next, prev };
}

export const LightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => <>{children}</>;
