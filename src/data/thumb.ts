/** Small (480px) version of a lightbox-size image, made by scripts/make-thumbs.mjs. */
export const thumb = (src: string): string => {
  const m = src.match(/^\/media\/(full|ffull)\/(.+)\.[a-z0-9]+$/i);
  return m ? `/media/t/${m[1]}/${m[2]}.webp` : src;
};
