// Fixed corner UI steps aside while scrolling down and returns on scroll up (or near the top),
// so it never covers content. One clock: the engine's scroll feed.
import { onScroll } from '@/engine';

export function startChrome() {
  let last = 0;
  let state: 'show' | 'hide' = 'show';
  const set = (s: 'show' | 'hide') => {
    if (s === state) return;
    state = s;
    document.documentElement.dataset.chrome = s;
  };
  document.documentElement.dataset.chrome = 'show';
  onScroll(({ y }) => {
    const dy = y - last;
    last = y;
    if (y < 140) return set('show');
    if (dy > 6) set('hide');
    else if (dy < -6) set('show');
  });
}
