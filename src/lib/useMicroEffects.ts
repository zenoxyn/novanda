import { useEffect } from 'react';
import { pointerFine, prefersReducedMotion } from './utils';

/* Global tactile click ripple + spotlight pointer tracking + magnetic pull.
   Uses event delegation so dynamically rendered elements are handled too. */
export function useMicroEffects() {
  useEffect(() => {
    let magnetEl: HTMLElement | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion()) return;
      const target =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>('[data-ripple]')
          : null;
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.45;
      const ripple = document.createElement('span');
      ripple.className =
        target.getAttribute('data-ripple') === 'solid'
          ? 'click-ripple on-solid'
          : 'click-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(ripple);
      ripple.addEventListener(
        'animationend',
        () => ripple.remove(),
        { once: true }
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerFine() || prefersReducedMotion()) return;

      const card =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>('.spotlight-card, .spotlight-cell')
          : null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      }

      const magnet =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>('[data-magnetic]')
          : null;
      if (magnet !== magnetEl) {
        if (magnetEl) magnetEl.style.transform = '';
        magnetEl = magnet;
      }
      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        magnet.style.transform = `translate3d(${dx.toFixed(
          1
        )}px, ${dy.toFixed(1)}px, 0)`;
      }
    };

    const onDocumentLeave = () => {
      if (magnetEl) {
        magnetEl.style.transform = '';
        magnetEl = null;
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onDocumentLeave);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onDocumentLeave);
    };
  }, []);
}
