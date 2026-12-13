import { useEffect, useRef, useState } from 'react';
import { useLang } from '../contexts/LangContext';
import { pointerFine, prefersReducedMotion } from './utils';

export function useScrollEngine() {
  const { lang } = useLang();
  const [activeSectionId, setActiveSectionId] = useState('home');
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const runFrameRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let navClickLockId: string | null = null;
    let navClickLockTimer: ReturnType<typeof setTimeout> | null = null;
    let scrollTicking = false;

    const getNavIds = (): string[] => {
      const links = document.querySelectorAll(
        '#desktop-nav-links a[data-nav-id]'
      );
      return Array.from(links).map(
        (a) => a.getAttribute('data-nav-id') || ''
      );
    };

    const updateActiveSectionFromScroll = () => {
      if (navClickLockId) return;
      const items = getNavIds();
      if (!items.length) return;
      // skills & contact ada di DOM setelah item nav terakhir, tapi bukan item nav.
      const sectionIds = [...items, 'skills', 'contact'];
      const scrollY = window.scrollY || 0;
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight || 800;

      if (scrollY < 40) {
        setActiveSectionId('home');
        return;
      }
      if (scrollY + viewHeight >= docHeight - 24) {
        setActiveSectionId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const header = document.getElementById('site-header');
      const headerHeight = header ? header.offsetHeight : 80;
      const probeY = headerHeight + 96;

      let currentId = items[0];
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) continue;
        if (rect.top <= probeY) {
          currentId = sectionIds[i];
        } else {
          break;
        }
      }
      setActiveSectionId(currentId);
    };

    const updateAboutWordLightup = () => {
      const words = document.querySelectorAll<HTMLElement>(
        '#about-prose-wrapper .lightup-word'
      );
      if (!words.length) return;
      if (prefersReducedMotion()) {
        words.forEach((w) => (w.style.opacity = '1'));
        return;
      }
      const wrap = document.getElementById('about-prose-wrapper');
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.22;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / (start - end + rect.height * 0.55))
      );
      const litCount = Math.floor(progress * words.length * 1.15);
      words.forEach((word, index) => {
        word.style.opacity = index <= litCount ? '1' : '0.76';
      });
    };

    const onScrollFrame = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      const progressBar = document.getElementById('scroll-progress-bar');
      if (progressBar) {
        progressBar.style.transform = `scaleX(${scrollProgress.toFixed(4)})`;
      }

      setHeaderScrolled(scrollY > 24);
      setShowBackToTop(scrollY > 400);

      updateAboutWordLightup();
      updateActiveSectionFromScroll();

      const railWrap = document.getElementById('experience-timeline-wrap');
      const railFill = document.getElementById('experience-rail-fill');
      if (railWrap && railFill) {
        if (prefersReducedMotion()) {
          railFill.style.transform = 'scaleY(1)';
        } else {
          const rect = railWrap.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const p = Math.min(
            1,
            Math.max(0, (vh * 0.72 - rect.top) / Math.max(1, rect.height))
          );
          railFill.style.transform = `scaleY(${p.toFixed(4)})`;
        }
      }

      if (pointerFine() && !prefersReducedMotion()) {
        const heroSection = document.getElementById('home');
        const heroStage = document.getElementById('hero-stage');
        const photoLayer = document.getElementById('hero-photo-layer');
        const glowLayer = document.getElementById('hero-glow-layer');

        if (heroSection && heroStage) {
          const heroH = heroSection.offsetHeight || 700;
          const exitRatio = Math.min(
            1,
            Math.max(0, scrollY / (heroH * 0.95))
          );
          const scale = 1 - exitRatio * 0.04;
          const opacity = 1 - exitRatio * 0.35;

          heroStage.style.transform = `scale(${scale.toFixed(4)})`;
          heroStage.style.opacity = opacity.toFixed(3);
          if (photoLayer && !photoLayer.matches(':hover')) {
            photoLayer.style.transform = `translate3d(0, ${(
              scrollY * -0.06
            ).toFixed(1)}px, 0)`;
          }
          if (glowLayer) {
            glowLayer.style.transform = `translate3d(0, ${(
              scrollY * 0.08
            ).toFixed(1)}px, 0)`;
          }
        }
      }
    };
    runFrameRef.current = onScrollFrame;

    const scheduleScrollFrame = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          onScrollFrame();
        });
      }
    };

    const onScroll = () => scheduleScrollFrame();
    const onResize = () => scheduleScrollFrame();

    const releaseLock = () => {
      if (!navClickLockId) return;
      if (navClickLockTimer) clearTimeout(navClickLockTimer);
      navClickLockId = null;
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target;
      const link =
        target instanceof Element
          ? target.closest('a[href^="#"]')
          : null;
      if (!link) return;
      const targetId = (link.getAttribute('href') || '').slice(1);
      const validIds = getNavIds();
      if (validIds.includes(targetId)) {
        navClickLockId = targetId;
        setActiveSectionId(targetId);
        if (navClickLockTimer) clearTimeout(navClickLockTimer);
        navClickLockTimer = setTimeout(() => {
          navClickLockId = null;
          updateActiveSectionFromScroll();
        }, 850);
      }
    };

    const onWheel = () => releaseLock();
    const onTouchStart = () => releaseLock();
    const onScrollEnd = () => {
      if (navClickLockId) {
        releaseLock();
        updateActiveSectionFromScroll();
      }
    };

    const onReducedMotionChange = () => scheduleScrollFrame();

    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window
      .matchMedia('(prefers-reduced-motion: reduce)')
      .addEventListener('change', onReducedMotionChange);

    scheduleScrollFrame();

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('resize', onResize);
      window
        .matchMedia('(prefers-reduced-motion: reduce)')
        .removeEventListener('change', onReducedMotionChange);
    };
  }, [lang]);

  return { activeSectionId, headerScrolled, showBackToTop, setActiveSectionId };
}