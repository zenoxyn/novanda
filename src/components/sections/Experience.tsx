import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useReveal } from '../../contexts/RevealContext';
import { EXPERIENCES } from '../../data/experience';
import { EDUCATION as EDU_DATA } from '../../data/education';

function SectionHeading({
  num,
  eyebrow,
  before,
  emphasis,
  after,
  subtitle,
  id,
}: {
  num: string;
  eyebrow: string;
  before: string;
  emphasis: string;
  after: string;
  subtitle: string;
  id: string;
}) {
  return (
    <div className="reveal-el mb-10 flex flex-col justify-between gap-4 lg:mb-12 lg:flex-row lg:items-end">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-moss">{num}</span>
          <span aria-hidden="true" className="h-px w-6 bg-hairlineStrong" />
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">{eyebrow}</span>
        </div>
        <h2 id={id} className="font-heading text-[28px] font-semibold leading-[1.16] tracking-[-0.02em] text-cream lg:text-[38px]">
          <span>
            {before}
            <span className="serif-emphasis font-normal text-straw">{emphasis}</span>
            {after}
          </span>
        </h2>
      </div>
      <p className="max-w-md text-[15px] leading-[1.6] text-creamSoft">{subtitle}</p>
    </div>
  );
}

export function Experience() {
  const { lang, t } = useLang();
  const [pinnedExpId, setPinnedExpId] = useState<string | null>(null);
  const [highlightedEdu, setHighlightedEdu] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);
  const { observe } = useReveal();

  useEffect(() => {
    observe(listRef.current);
    observe(eduRef.current);
  }, [observe]);

  useEffect(() => {
    const onHeroJump = (e: CustomEvent) => {
      const id = e.detail as string;
      if (!id) return;
      setPinnedExpId(null);
      setHighlightedEdu(id);
      clearTimeout(window.__eduHighlightTimer);
      window.__eduHighlightTimer = setTimeout(() => {
        setHighlightedEdu(null);
      }, 2200);
    };
    window.addEventListener('edu-school-jump', onHeroJump as EventListener);
    return () => {
      window.removeEventListener('edu-school-jump', onHeroJump as EventListener);
      clearTimeout(window.__eduHighlightTimer);
    };
  }, []);

  const toggleExp = (id: string) => {
    setPinnedExpId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          num="05"
          eyebrow={t.experience.eyebrow}
          before={t.experience.titleBefore}
          emphasis={t.experience.titleEmphasis}
          after={t.experience.titleAfter}
          subtitle={t.experience.subtitle}
          id="experience-heading"
        />

        <div className="mb-14">
          <h3 id="experience-milestones-title" className="reveal-el mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
            {t.experience.milestonesTitle}
          </h3>

          <div id="experience-timeline-wrap" className="relative pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-1.5 w-px bg-hairline sm:left-2.5"
            />
            <div
              id="experience-rail-fill"
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-1.5 w-px origin-top bg-moss sm:left-2.5"
              style={{ transform: 'scaleY(0)' }}
            />

            <ol ref={listRef} id="experience-list" className="divide-y divide-hairline border-y border-hairline">
              {EXPERIENCES.map((exp, idx) => {
                const isPinned = pinnedExpId === exp.id;
                return (
                  <li
                    key={exp.id}
                    data-exp-id={exp.id}
                    data-ripple
                    role="button"
                    tabIndex={0}
                    aria-pressed={isPinned}
                    title={t.common.expFocusHint}
                    onClick={() => toggleExp(exp.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExp(exp.id);
                      }
                    }}
                    className={`exp-row interactive-press reveal-el group relative cursor-pointer rounded-lg px-3 py-7 hover:bg-surface/75 sm:px-5 sm:py-8 ${
                      isPinned ? 'is-pinned' : ''
                    }`}
                    style={{ transitionDelay: `${idx * 55}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="exp-node absolute top-10 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-moss bg-obsidian transition-all duration-200 group-hover:scale-125 group-hover:border-straw group-hover:bg-straw sm:-left-[34px]"
                    />
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-3">
                          <span className="font-heading text-[13px] font-semibold uppercase tracking-[0.14em] text-moss transition-colors group-hover:text-straw">
                            {exp.number}
                          </span>
                          <span className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-creamMuted">
                            {exp.period[lang]}
                          </span>
                        </div>
                        <h4 className={`mt-2.5 font-heading text-lg font-semibold leading-[1.3] tracking-[-0.01em] text-cream transition-transform duration-200 group-hover:translate-x-1 lg:text-[21px]`}>
                          {exp.role[lang]}
                        </h4>
                        <p className="mt-1 text-[15px] font-medium text-straw">{exp.organization}</p>
                      </div>
                      <div className="lg:col-span-7">
                        <ul className="space-y-2.5 text-[15px] leading-[1.65] text-creamSoft">
                          {exp.highlights[lang].map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moss transition-colors group-hover:bg-straw"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div>
          <h3 id="experience-education-title" className="reveal-el mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
            {t.experience.educationTitle}
          </h3>
          <div ref={eduRef} className="reveal-el overflow-hidden rounded-xl border border-hairline bg-hairline">
            <div id="education-grid" className="grid grid-cols-1 gap-px md:grid-cols-2">
              {EDU_DATA.map((edu) => {
                const isHighlighted = highlightedEdu === edu.id;
                return (
                  <article
                    key={edu.id}
                    data-edu-id={edu.id}
                    data-ripple
                    tabIndex={0}
                    className={`spotlight-cell interactive-press group flex cursor-pointer flex-col justify-between p-6 sm:p-7 ${
                      isHighlighted ? 'is-highlighted' : ''
                    }`}
                    onClick={() => setHighlightedEdu((prev) => (prev === edu.id ? null : edu.id))}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setHighlightedEdu((prev) => (prev === edu.id ? null : edu.id));
                      }
                    }}
                  >
                    <span aria-hidden="true" className="bento-accent-bar" />
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-moss transition-colors group-hover:text-straw">
                          {edu.period[lang]}
                        </p>
                        <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted transition-colors group-hover:text-straw">
                          {edu.index}
                        </span>
                      </div>
                      <h4 className={`mt-3 font-heading text-lg font-semibold leading-[1.3] text-cream transition-transform duration-200 group-hover:translate-x-1 lg:text-xl`}>
                        {edu.institution}
                      </h4>
                      <p className="mt-1.5 text-[15px] text-creamSoft">{edu.program[lang]}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
