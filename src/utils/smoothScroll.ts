import type { MouseEvent } from 'react';

export function smoothScrollToId(
  event: MouseEvent<HTMLAnchorElement>,
  targetId: string
) {
  const target = document.getElementById(targetId);
  if (!target) return;

  event.preventDefault();

  const headerOffset = 64;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset
  );

  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    window.scrollTo(0, targetY);
    window.history.replaceState(null, '', `#${targetId}`);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 4) return;

  const duration = Math.min(850, Math.max(480, Math.abs(distance) * 0.28));
  let startTime: number | null = null;
  let rafId = 0;
  let cancelled = false;

  const cancel = () => {
    cancelled = true;
    window.cancelAnimationFrame(rafId);
    cleanup();
  };

  const cleanup = () => {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
  };

  window.addEventListener('wheel', cancel, { passive: true, once: true });
  window.addEventListener('touchstart', cancel, { passive: true, once: true });
  window.addEventListener('keydown', cancel, { passive: true, once: true });

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (cancelled) return;
    if (startTime === null) startTime = timestamp;

    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      cleanup();
      window.history.replaceState(null, '', `#${targetId}`);
    }
  };

  rafId = window.requestAnimationFrame(step);
}
