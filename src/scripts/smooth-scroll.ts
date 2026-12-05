/**
 * Smooth wheel scrolling for the whole page.
 *
 * Mouse wheels move the page in jumps; this eases each wheel turn into a glide. Everything else stays
 * native: touch, keys, the scrollbar, anchor links, trackpad pinch (ctrl + wheel), sideways scrolls,
 * and any inner scroll area (a phone mock, a window) that can still scroll that way. Off for reduced
 * motion and on touch-only devices. A wheel handler that already called preventDefault (the house
 * canvas zooms on scroll) keeps the event.
 */
const RATE = 11; // easing, 1/s: higher follows the wheel more tightly
const LINE = 16; // px per wheel "line" (Firefox)

export function smoothScroll() {
  if (typeof window === 'undefined' || (window as any).__smoothScroll) return;
  (window as any).__smoothScroll = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');

  let target = 0;
  let current = 0;
  let wrote = 0; // the last position this script set, to notice someone else scrolling
  let raf = 0;
  let then = 0;

  const maxY = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);

  /** Does an element between the target and the page scroll on its own in this direction? */
  const innerScroller = (from: EventTarget | null, dy: number) => {
    for (let el = from instanceof Element ? from : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.hasAttribute('data-native-scroll')) return true;
      if (el.scrollHeight <= el.clientHeight + 1) continue;
      const oy = getComputedStyle(el).overflowY;
      if (oy !== 'auto' && oy !== 'scroll' && oy !== 'overlay') continue;
      if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    return false;
  };

  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const tick = (now: number) => {
    // someone else moved the page (scrollbar, keys, a link): let them have it
    if (Math.abs(scrollY - wrote) > 2) return stop();
    const dt = Math.min(0.05, (now - then) / 1000 || 1 / 60);
    then = now;
    current += (target - current) * (1 - Math.exp(-RATE * dt));
    if (Math.abs(target - current) < 0.5) current = target;
    scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
    wrote = scrollY;
    if (current === target) return stop();
    raf = requestAnimationFrame(tick);
  };

  addEventListener(
    'wheel',
    (e) => {
      if (reduce.matches || !fine.matches) return;
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const max = maxY();
      if (max <= 0 || innerScroller(e.target, e.deltaY)) return;
      e.preventDefault();
      if (!raf) {
        target = current = wrote = scrollY;
        then = performance.now();
      }
      const px = e.deltaMode === 1 ? e.deltaY * LINE : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max, target + px));
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: false },
  );

  // Taking over with anything else ends the glide.
  for (const ev of ['pointerdown', 'keydown', 'touchstart'] as const) addEventListener(ev, stop, { passive: true });
}
