import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useModal } from '../../contexts/ModalContext';
import { useReveal } from '../../contexts/RevealContext';
import { PROFILE } from '../../data/profile';
import { pointerFine, prefersReducedMotion } from '../../lib/utils';

function EditorialHeading({
  before,
  emphasis,
  after,
  className,
  id,
}: {
  before: string;
  emphasis: string;
  after: string;
  className?: string;
  id?: string;
}) {
  return (
    <span id={id} className={className}>
      {before}
      {emphasis ? (
        <span className="serif-emphasis font-normal text-straw">
          {emphasis}
        </span>
      ) : null}
      {after}
    </span>
  );
}

export function Hero() {
  const { lang, t } = useLang();
  const { openPortraitModal } = useModal();
  const { observe } = useReveal();
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const photoLayerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    observe(containerRef.current);
  }, [observe]);

  useEffect(() => {
    const layer = photoLayerRef.current;
    const glare = glareRef.current;
    if (!layer) return;
    if (!pointerFine()) return;

    const onMove = (e: PointerEvent) => {
      if (prefersReducedMotion()) {
        layer.style.transform = '';
        return;
      }
      const rect = layer.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      const tiltX = (0.5 - ry) * 7.5;
      const tiltY = (rx - 0.5) * 7.5;
      layer.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(
        2
      )}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(0)`;
      if (glare) {
        glare.style.setProperty('--glare-x', `${(rx * 100).toFixed(1)}%`);
        glare.style.setProperty('--glare-y', `${(ry * 100).toFixed(1)}%`);
      }
    };

    const onLeave = () => {
      layer.style.transform = '';
    };

    layer.addEventListener('pointermove', onMove);
    layer.addEventListener('pointerleave', onLeave);
    return () => {
      layer.removeEventListener('pointermove', onMove);
      layer.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const handleSchoolJump = () => {
    const unesaCard = document.querySelector<HTMLElement>('[data-edu-id="unesa"]');
    if (!unesaCard) return;
    unesaCard.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
    window.dispatchEvent(
      new CustomEvent('edu-school-jump', { detail: 'unesa' })
    );
  };

  const headline = PROFILE.headlineParts[lang];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      ref={containerRef}
      className="relative overflow-hidden pt-24 pb-12 sm:pt-30 sm:pb-16 lg:pt-36 lg:pb-24"
    >
      <div
        id="hero-stage"
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 will-change-transform"
      >
        <div className="reveal-el mb-6 flex flex-wrap items-center justify-between gap-2.5 border-b border-hairline pb-3.5 sm:mb-8 sm:gap-4 sm:pb-4 lg:mb-12">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.14em] text-moss sm:text-[13px]">
              01
            </span>
            <span aria-hidden="true" className="h-px w-5 bg-hairlineStrong sm:w-6" />
            <span
              id="hero-positioning"
              className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-creamSoft sm:text-xs sm:tracking-[0.16em]"
            >
              {PROFILE.positioning[lang]}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {PROFILE.internshipStatus.enabled && (
              <span
                id="hero-internship-pill"
                className="inline-flex items-center gap-2 rounded-md border border-moss/40 bg-mossDeep/70 px-2.5 py-1 text-xs font-medium text-cream"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-moss" />
                <span id="hero-internship-text">
                  {PROFILE.internshipStatus.label[lang]}
                </span>
              </span>
            )}
            <button
              id="hero-school-jump"
              type="button"
              data-ripple
              onClick={handleSchoolJump}
              className="interactive-press inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-creamMuted hover:border-hairlineStrong hover:bg-surface hover:text-cream sm:border-transparent sm:bg-transparent sm:px-2 sm:text-xs sm:tracking-[0.16em]"
            >
              <span className="sm:hidden">UNESA</span>
              <span className="hidden sm:inline">UNESA · Informatics Engineering</span>
              <span aria-hidden="true" className="text-moss">
                &darr;
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          <div id="hero-text-col" className="lg:col-span-7 xl:col-span-8">
            <h1
              id="hero-heading"
              className="hero-name text-cream reveal-el"
            >
              <span className="block">
                <span className="hero-word">{PROFILE.shortName}</span>
              </span>
              <span className="block text-cream/95">
                <span className="hero-word">Ega</span>{' '}
                <span className="hero-word serif-emphasis font-normal text-straw">
                  Arenta
                </span>
              </span>
            </h1>

            <div
              className="reveal-el mt-6 border-l border-moss/50 pl-4 sm:mt-8 sm:pl-6 lg:mt-10"
              style={{ transitionDelay: '80ms' }}
            >
              <p
                id="hero-headline"
                className="max-w-2xl font-heading text-lg font-semibold leading-[1.35] tracking-[-0.01em] text-cream sm:text-2xl"
              >
                <EditorialHeading
                  before={headline.before}
                  emphasis={headline.emphasis}
                  after={headline.after}
                />
              </p>
              <p
                id="hero-description"
                className="mt-3 max-w-2xl text-[15px] leading-[1.65] text-creamSoft sm:mt-4 sm:text-base sm:leading-[1.68]"
              >
                {PROFILE.heroDescription[lang]}
              </p>
            </div>

            <div
              className="reveal-el mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center lg:mt-10"
              style={{ transitionDelay: '160ms' }}
            >
              <a
                href="#projects"
                data-magnetic
                data-ripple="solid"
                className="interactive-press btn-sheen group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-cream px-6 py-3 text-sm font-semibold text-obsidian transition-opacity duration-200 hover:opacity-95"
              >
                <span id="hero-cta-primary">{t.hero.exploreProjects}</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a
                href="#contact"
                data-magnetic
                data-ripple
                className="interactive-press group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-hairlineStrong bg-surface/60 px-6 py-3 text-sm font-medium text-cream transition-colors duration-200 hover:border-moss/60 hover:bg-elevated"
              >
                <span id="hero-cta-secondary">{t.hero.getInTouch}</span>
                <span
                  aria-hidden="true"
                  className="text-moss transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </a>
            </div>
          </div>

          <div
            className="reveal-el lg:col-span-5 xl:col-span-4"
            style={{ transitionDelay: '140ms' }}
          >
            <figure className="relative mx-auto max-w-[280px] sm:max-w-sm lg:mx-0 lg:max-w-none">
              <div
                id="hero-glow-layer"
                aria-hidden="true"
                className="hero-photo-glow pointer-events-none absolute -inset-12 -z-10 rounded-full"
              />

              <div
                id="hero-photo-layer"
                ref={photoLayerRef}
                role="button"
                tabIndex={0}
                aria-label={t.common.inspectPortrait}
                data-ripple
                onClick={() => openPortraitModal(photoLayerRef.current)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openPortraitModal(photoLayerRef.current);
                  }
                }}
                className="group relative cursor-pointer overflow-hidden rounded-xl border border-hairlineStrong bg-surface p-2.5 shadow-2xl"
              >
                <div
                  id="hero-photo-glare"
                  ref={glareRef}
                  aria-hidden="true"
                  className="absolute inset-0 z-10 rounded-xl"
                />

                <div className="relative z-10 mb-2 flex items-center justify-between px-1 text-[11px] font-medium uppercase tracking-[0.16em] text-creamMuted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-moss transition-transform duration-200 group-hover:scale-125" />
                    <span>Portrait</span>
                  </span>
                  <span className="text-moss transition-colors group-hover:text-straw">
                    01 / NE
                  </span>
                </div>

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-hairline bg-elevated">
                  {!imgError ? (
                    <img
                      id="hero-profile-img"
                      src={PROFILE.photo.src}
                      alt={PROFILE.photo.alt[lang]}
                      loading="eager"
                      fetchPriority="high"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}

                  <div
                    id="hero-profile-fallback"
                    className={`relative h-full w-full flex-col justify-between overflow-hidden bg-surface p-6 ${
                      imgError ? 'flex' : 'hidden'
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 400"
                      fill="none"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                    >
                      <path
                        d="M-20 275 Q 75 215, 165 225 T 345 255"
                        stroke="currentColor"
                        className="text-moss"
                        strokeWidth="1"
                      />
                      <path
                        d="M-20 295 Q 90 245, 180 258 T 345 280"
                        stroke="currentColor"
                        className="text-moss"
                        strokeWidth="0.8"
                        opacity="0.6"
                      />
                      <path
                        d="M-20 318 Q 105 278, 195 292 T 345 310"
                        stroke="currentColor"
                        className="text-straw"
                        strokeWidth="0.7"
                        opacity="0.45"
                      />
                      <path
                        d="M-20 344 Q 120 314, 210 328 T 345 342"
                        stroke="currentColor"
                        className="text-hairlineStrong"
                        strokeWidth="0.7"
                      />
                      <circle
                        cx="255"
                        cy="82"
                        r="46"
                        stroke="currentColor"
                        className="text-hairlineStrong"
                        strokeWidth="0.75"
                        strokeDasharray="3 5"
                      />
                    </svg>

                    <div className="relative flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-creamMuted">
                      <span>Monogram</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-moss" />
                    </div>

                    <div className="relative my-auto flex flex-col items-center justify-center py-6 text-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-xl border border-hairlineStrong bg-elevated/90 shadow-inner transition-transform duration-300 group-hover:scale-105">
                        <span className="font-heading text-4xl font-bold tracking-[-0.04em] text-cream">
                          {PROFILE.fallbackInitials}
                        </span>
                      </div>
                      <p className="mt-5 font-heading text-sm font-semibold tracking-[0.02em] text-cream">
                        {PROFILE.name}
                      </p>
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-creamMuted">
                        Informatics Engineering
                      </p>
                    </div>

                    <div className="relative flex items-center justify-between border-t border-hairline pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-creamMuted">
                      <span>UNESA</span>
                      <span className="text-straw">Portfolio</span>
                    </div>
                  </div>
                </div>

                <figcaption className="relative z-10 mt-2.5 flex items-center justify-between gap-3 px-1 pt-1">
                  <span className="text-[12.5px] font-medium leading-[1.4] text-creamSoft transition-colors group-hover:text-cream">
                    {PROFILE.educationCaption[lang]}
                  </span>
                  <span className="shrink-0 rounded border border-hairlineStrong bg-elevated px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-moss transition-colors group-hover:border-moss/60 group-hover:text-straw">
                    UNESA
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}