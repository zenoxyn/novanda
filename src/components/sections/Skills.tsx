import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useReveal } from '../../contexts/RevealContext';
import { useToast } from '../../contexts/ToastContext';
import { MARQUEE_ITEMS, SKILL_CATEGORIES, SKILL_LOGOS } from '../../data/skills';
import { highlightSkillCategory } from '../../lib/focus';
import { cn, prefersReducedMotion } from '../../lib/utils';

function MarqueeChip({
  categoryId,
  label,
  icon,
  duplicate,
  onPick,
}: {
  categoryId: string;
  label: string;
  icon: string;
  duplicate?: boolean;
  onPick: () => void;
}) {
  return (
    <span
      className={duplicate ? 'inline-flex shrink-0 items-center pr-3.5' : 'inline-flex shrink-0'}
    >
      <button
        type="button"
        data-marquee-cat={categoryId}
        data-marquee-label={label}
        data-ripple
        tabIndex={duplicate ? -1 : 0}
        aria-hidden={duplicate || undefined}
        onClick={onPick}
        className="marquee-logo-chip interactive-press group inline-flex shrink-0 items-center gap-2.5 rounded-lg border border-hairline bg-surface/95 py-1.5 pr-3.5 pl-1.5 text-left hover:bg-elevated"
      >
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairlineStrong bg-elevated text-moss transition-all duration-200 group-hover:scale-105 group-hover:border-moss/60 group-hover:bg-mossDeep/70 group-hover:text-straw"
          dangerouslySetInnerHTML={{ __html: SKILL_LOGOS[icon] ?? '' }}
        />
        <span className="font-heading text-[13px] font-semibold tracking-[0.04em] uppercase text-creamSoft transition-colors group-hover:text-cream">
          {label}
        </span>
      </button>
    </span>
  );
}

export function Skills() {
  const { lang, t } = useLang();
  const { show } = useToast();
  const { observe } = useReveal();
  const [pinnedSkillKey, setPinnedSkillKey] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    observe(containerRef.current);
  }, [observe]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(query.matches);
    onChange();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const track = document.getElementById('skills-marquee-track');
    const container = document.getElementById('skills-marquee-container');
    if (!track || !container) return;

    if (reducedMotion) {
      track.style.transform = 'none';
      return;
    }

    let offset = 0;
    let paused = false;
    let last = performance.now();

    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };
    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);

    const frame = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (!paused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offset += 0.036 * dt;
          if (offset >= halfWidth) offset -= halfWidth;
          track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
        }
      }
      rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
      track.style.transform = 'none';
    };
  }, [reducedMotion]);

  const handleMarqueePick = (categoryId: string, label: string) => {
    if (highlightSkillCategory(categoryId)) {
      show(`${t.common.skillFocusToast} ${label}`);
    }
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal-el mb-7 flex flex-col justify-between gap-3.5 sm:mb-10 sm:gap-4 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-moss">06</span>
              <span aria-hidden="true" className="h-px w-6 bg-hairlineStrong" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                {t.skills.eyebrow}
              </span>
            </div>
            <h2 id="skills-heading" className="font-heading text-[26px] font-semibold leading-[1.16] tracking-[-0.02em] text-cream sm:text-[32px] lg:text-[38px]">
              <EditorialHeading
                before={t.skills.titleBefore}
                emphasis={t.skills.titleEmphasis}
                after={t.skills.titleAfter}
              />
            </h2>
          </div>
          <p id="skills-subtitle" className="max-w-md text-[14.5px] leading-[1.6] text-creamSoft sm:text-[15px]">
            {t.skills.subtitle}
          </p>
        </div>

        <div
          id="skills-marquee-container"
          aria-label="Core technologies and disciplines"
          className={cn(
            'reveal-el marquee-viewport mb-7 overflow-hidden border-y border-hairline bg-surface/50 py-3 sm:mb-10 sm:py-4',
            reducedMotion && 'flex flex-wrap gap-2.5'
          )}
        >
          <div
            id="skills-marquee-track"
            className={cn(
              reducedMotion ? 'flex flex-wrap items-center gap-2.5' : 'marquee-track items-center'
            )}
          >
            {MARQUEE_ITEMS.map((item) => (
              <MarqueeChip
                key={item.icon}
                categoryId={item.categoryId}
                label={item.label}
                icon={item.icon}
                onPick={() => handleMarqueePick(item.categoryId, item.label)}
              />
            ))}
            {!reducedMotion &&
              MARQUEE_ITEMS.map((item) => (
                <MarqueeChip
                  key={`dup-${item.icon}`}
                  categoryId={item.categoryId}
                  label={item.label}
                  icon={item.icon}
                  duplicate
                  onPick={() => handleMarqueePick(item.categoryId, item.label)}
                />
              ))}
          </div>
        </div>

        <div ref={containerRef} className="reveal-el overflow-hidden rounded-xl border border-hairline bg-hairline">
          <div id="skills-grid" className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                data-skill-cat={cat.id}
                className="spotlight-cell group flex flex-col justify-between p-4 sm:p-6 lg:p-7"
              >
                <span aria-hidden="true" className="bento-accent-bar" />
                <div>
                  <div className="mb-3 flex items-start justify-between gap-3 sm:mb-5">
                    <h3 className="font-heading text-[16px] font-semibold leading-[1.3] tracking-[-0.01em] text-cream sm:text-lg lg:text-[19px]">
                      {cat.title[lang]}
                    </h3>
                    <span className="shrink-0 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-moss transition-colors group-hover:text-straw">
                      {cat.number}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-1.5 border-t border-hairline pt-2.5 sm:block sm:space-y-1.5 sm:pt-3.5">
                    {cat.items.map((item, idx) => {
                      const skillKey = `${cat.id}-${idx}`;
                      const isPinned = pinnedSkillKey === skillKey;
                      return (
                        <li key={skillKey} className="sm:w-full">
                          <button
                            type="button"
                            data-skill-key={skillKey}
                            data-ripple
                            aria-pressed={isPinned}
                            title={lang === 'id' ? 'FOKUS' : 'FOCUS'}
                            onClick={() =>
                              setPinnedSkillKey((prev) => (prev === skillKey ? null : skillKey))
                            }
                            className={cn(
                              'skill-item-btn interactive-press group/item inline-flex items-center gap-1.5 rounded-md border border-hairline bg-elevated/55 px-2.5 py-1 text-left text-[13px] leading-[1.35] text-creamSoft hover:border-hairlineStrong hover:bg-elevated/70 hover:text-cream sm:flex sm:w-full sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-2 sm:gap-y-1 sm:border-transparent sm:bg-transparent sm:px-2 sm:py-1.5 sm:text-[14.5px] sm:leading-[1.5]',
                              isPinned && 'is-pinned'
                            )}
                          >
                            <span className="flex items-center gap-2 sm:items-baseline sm:gap-2.5">
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-moss transition-all duration-200 group-hover/item:rotate-45 group-hover/item:rounded-none group-hover/item:bg-straw sm:-translate-y-0.5',
                                  isPinned && 'rotate-45 rounded-none bg-straw'
                                )}
                              />
                              <span className="text-cream/90">{item.name[lang]}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EditorialHeading({
  before,
  emphasis,
  after,
}: {
  before: string;
  emphasis: string;
  after: string;
}) {
  return (
    <span>
      {before}
      {emphasis ? <span className="serif-emphasis font-normal text-straw">{emphasis}</span> : null}
      {after}
    </span>
  );
}
