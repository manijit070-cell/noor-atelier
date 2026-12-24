import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerTick: ((time: number) => void) | null = null;

/**
 * Unified single-clock scroll engine:
 * Drives ONE Lenis instance directly through GSAP's ticker (`lagSmoothing(0)`),
 * synchronizing ScrollTrigger so scrubbed horizontal runways, 3D chambers,
 * and parallax reveals stay frame-locked without drift.
 */
export function initUnifiedScroll(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || lenisInstance) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  lenisInstance = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };
  tickerTick = tick;

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onLoadRefresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoadRefresh);

  return () => {
    window.removeEventListener('load', onLoadRefresh);
    if (tickerTick) {
      gsap.ticker.remove(tickerTick);
      tickerTick = null;
    }
    lenis.destroy();
    lenisInstance = null;
  };
}

export function scrollToTop(): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
}
