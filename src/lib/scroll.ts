import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => t * t * (3 - 2 * t);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `update` once now, then at most once a frame while the page scrolls or resizes. */
export function onScrollFrame(update: () => void) {
  let frame = 0;
  const run = () => {
    frame = 0;
    update();
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(run);
  };
  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
  };
}

/** Scrolls the page to a position, eased when motion is allowed. */
export function scrollToY(y: number, seconds = 1.2) {
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: seconds });
  else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Pauses page scrolling while something sits on top of the page. */
export function lockScroll(locked: boolean) {
  if (locked) window.__lenis?.stop();
  else window.__lenis?.start();
}
