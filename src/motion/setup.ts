// Global motion for this site: runs once on the client before the first page initializes.
import { gsap } from 'gsap';
import { setLoaderFormat, setTransition, ease } from '@/engine';
import { wearToDate } from '@/data/site';
import { startWear } from './wear';
import { startChrome } from './chrome';

export function setupMotion() {
  // The loader counter reads as the timeline: 2022.07 to 2026.07
  setLoaderFormat((p) => wearToDate(p / 100));

  // The stitch wipe: a raw-indigo panel rises with a dashed thread on its edge, then lifts away.
  setTransition({
    leave: (c) =>
      gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(c.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) =>
      gsap.timeline()
        .to(c.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.85, ease: ease.inOut })
        .set(c, { autoAlpha: 0 }),
  });

  startWear();
  startChrome();
}
