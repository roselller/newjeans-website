import React from 'react';
import { Collage, type CollageItem } from './Collage';
import { photosBetween } from '@/data/feed';
import { useLightbox } from '@/context/LightboxContext';

/** Feed posts dated inside a chapter's span, hung as prints with their own dates. */
export const FeedPrints: React.FC<{ slug: string; label: string }> = ({ slug, label }) => {
  const { open } = useLightbox();
  const picks = photosBetween(slug);
  if (!picks.length) return null;
  const gallery = picks.map((p) => ({ kind: 'image' as const, src: p.src, title: `${p.acct} · ${p.date}`, date: p.stamp, source: p.acct }));
  const items: CollageItem[] = picks.map((p, i) => ({
    src: p.src,
    alt: `Photo from ${p.acct}, dated ${p.date}`,
    date: p.stamp,
    onOpen: () => open(gallery[i], gallery, i),
  }));
  return <Collage items={items} frame="print" tone="dark" label={label} />;
};
