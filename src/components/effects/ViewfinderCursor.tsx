import { useEffect, useRef } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useTheme } from '../../contexts/ThemeContext';

interface CursorContextValue {
  mode: 'default' | 'interactive' | 'card';
  text: string;
}

export function ViewfinderCursor() {
  const { lang } = useLang();
  const { isLight } = useTheme();
  const langRef = useRef(lang);
  const lightRef = useRef(isLight);
  const systemRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    lightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const system = systemRef.current;
    const reticle = reticleRef.current;
    const core = coreRef.current;
    const label = labelRef.current;
    if (!system || !reticle || !core || !label) return;

    const pointerFineQuery = window.matchMedia('(pointer: fine)');
    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    let targetX = -100;
    let targetY = -100;
    let coreX = -100;
    let coreY = -100;
    let retX = -100;
    let retY = -100;
    let retAngle = 0;
    let targetAngle = 0;
    let visible = false;
    let rafId = 0;
    let running = false;

    const resolveCursorContext = (target: EventTarget | null): CursorContextValue => {
      if (!target || !(target instanceof Element)) {
        return { mode: 'default', text: '' };
      }
      const currentLang = langRef.current;
      const themeBtn = target.closest('#theme-toggle-btn');
      if (themeBtn) {
        return {
          mode: 'interactive',
          text: lightRef.current
            ? currentLang === 'id'
              ? 'GELAP'
              : 'DARK'
            : currentLang === 'id'
              ? 'TERANG'
              : 'LIGHT',
        };
      }

      const copyBtn = target.closest('#copy-email-btn');
      if (copyBtn)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'SALIN' : 'COPY',
        };

      const langBtn = target.closest('[data-lang-btn]');
      if (langBtn) {
        return {
          mode: 'interactive',
          text: (langBtn.getAttribute('data-lang-btn') || '').toUpperCase(),
        };
      }

      const interestBtn = target.closest('[data-interest-target]');
      if (interestBtn)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'LIHAT' : 'VIEW',
        };

      const marqueeBtn = target.closest('[data-marquee-cat]');
      if (marqueeBtn)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'CARI' : 'FIND',
        };

      const curationBtn = target.closest('[data-curation-step]');
      if (curationBtn)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'DETAIL' : 'INSPECT',
        };

      const skillBtn = target.closest('[data-skill-key]');
      if (skillBtn)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'SOROT' : 'PIN',
        };

      const expRow = target.closest('[data-exp-id]');
      if (expRow)
        return {
          mode: 'card',
          text: currentLang === 'id' ? 'FOKUS' : 'FOCUS',
        };

      const link = target.closest('a');
      if (link) {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('mailto:')) return { mode: 'interactive', text: 'MAIL' };
        if (href.startsWith('http'))
          return {
            mode: 'interactive',
            text: currentLang === 'id' ? 'BUKA' : 'OPEN',
          };
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'MENUJU' : 'GO',
        };
      }

      const btn = target.closest('button');
      if (btn)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'KLIK' : 'CLICK',
        };

      const portrait = target.closest('#hero-photo-layer');
      if (portrait)
        return {
          mode: 'interactive',
          text: currentLang === 'id' ? 'LIHAT' : 'ZOOM',
        };

      const card = target.closest('.spotlight-card, .spotlight-cell');
      if (card) return { mode: 'card', text: '' };

      return { mode: 'default', text: '' };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        coreX = retX = targetX;
        coreY = retY = targetY;
        system.classList.add('is-visible');
      }

      const ctx = resolveCursorContext(e.target);
      const isInteractive = ctx.mode === 'interactive';
      const isCard = ctx.mode === 'card';
      system.classList.toggle('is-interactive', isInteractive);
      system.classList.toggle('is-card', isCard);
      targetAngle = isInteractive ? 45 : 0;

      if (ctx.text) {
        label.textContent = ctx.text;
        system.classList.add('has-label');
      } else {
        system.classList.remove('has-label');
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      system.classList.add('is-pressed');
    };

    const onPointerUp = () => {
      system.classList.remove('is-pressed');
    };

    const onLeave = () => {
      visible = false;
      system.classList.remove(
        'is-visible',
        'is-interactive',
        'is-card',
        'has-label',
        'is-pressed'
      );
    };

    const tick = () => {
      if (visible) {
        coreX += (targetX - coreX) * 0.45;
        coreY += (targetY - coreY) * 0.45;
        retX += (targetX - retX) * 0.16;
        retY += (targetY - retY) * 0.16;

        const vx = targetX - retX;
        const dynamicTilt = Math.max(-12, Math.min(12, vx * 0.18));
        retAngle += (targetAngle + dynamicTilt - retAngle) * 0.16;

        core.style.transform = `translate3d(${coreX.toFixed(1)}px, ${coreY.toFixed(1)}px, 0) rotate(45deg)`;
        reticle.style.transform = `translate3d(${retX.toFixed(1)}px, ${retY.toFixed(1)}px, 0) rotate(${retAngle.toFixed(1)}deg)`;
        label.style.transform = `translate3d(${(retX + 26).toFixed(1)}px, ${(retY + 22).toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      system.classList.remove('hidden');
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerleave', onLeave);
      visible = false;
      system.classList.remove(
        'is-visible',
        'is-interactive',
        'is-card',
        'has-label',
        'is-pressed'
      );
      system.classList.add('hidden');
    };

    const sync = () => {
      if (pointerFineQuery.matches && !reducedMotionQuery.matches) {
        start();
      } else {
        stop();
      }
    };

    pointerFineQuery.addEventListener('change', sync);
    reducedMotionQuery.addEventListener('change', sync);
    sync();

    return () => {
      pointerFineQuery.removeEventListener('change', sync);
      reducedMotionQuery.removeEventListener('change', sync);
      stop();
    };
  }, []);

  return (
    <div id="cursor-system" aria-hidden="true" className="hidden" ref={systemRef}>
      <div id="cursor-reticle" ref={reticleRef}>
        <span className="cursor-bracket cb-tl" />
        <span className="cursor-bracket cb-tr" />
        <span className="cursor-bracket cb-bl" />
        <span className="cursor-bracket cb-br" />
        <span className="absolute top-1/2 -left-1.5 h-px w-1.5 -translate-y-1/2 bg-moss/55" />
        <span className="absolute top-1/2 -right-1.5 h-px w-1.5 -translate-y-1/2 bg-moss/55" />
        <span className="absolute -top-1.5 left-1/2 h-1.5 w-px -translate-x-1/2 bg-moss/55" />
        <span className="absolute -bottom-1.5 left-1/2 h-1.5 w-px -translate-x-1/2 bg-moss/55" />
      </div>
      <div id="cursor-core" ref={coreRef} />
      <div id="cursor-label" ref={labelRef}>
        OPEN
      </div>
    </div>
  );
}
