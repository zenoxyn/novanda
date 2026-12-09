import { Fragment, useEffect, useRef } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useReveal } from '../../contexts/RevealContext';
import { useToast } from '../../contexts/ToastContext';
import { PROFILE } from '../../data/profile';
import { highlightSkillCategory } from '../../lib/focus';

function AboutHeading({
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
      {emphasis ? (
        <span className="serif-emphasis font-normal text-straw">
          {emphasis}
        </span>
      ) : null}
      {after}
    </span>
  );
}

export function About() {
  const { lang, t } = useLang();
  const { show } = useToast();
  const { observe } = useReveal();
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    observe(containerRef.current);
  }, [observe]);

  const focusSkillCategory = (categoryId: string, labelText?: string) => {
    if (highlightSkillCategory(categoryId) && labelText) {
      show(`${t.common.skillFocusToast} ${labelText}`);
    }
  };

  const heading = t.about;
  const paragraphs = PROFILE.aboutParagraphs[lang];

  const interests = PROFILE.interests;

  return (
    <section
      id="about"
      ref={containerRef}
      aria-labelledby="about-heading"
      className="py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="reveal-el lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-moss">
                  02
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-hairlineStrong" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                  {heading.eyebrow}
                </span>
              </div>
              <h2
                id="about-heading"
                className="font-heading text-[26px] font-semibold leading-[1.16] tracking-[-0.02em] text-cream sm:text-[32px] lg:text-[38px]"
              >
                <AboutHeading
                  before={heading.titleBefore}
                  emphasis={heading.titleEmphasis}
                  after={heading.titleAfter}
                />
              </h2>
              <p className="mt-3 max-w-md text-[14.5px] leading-[1.6] text-creamSoft sm:mt-4 sm:text-[15px] sm:leading-[1.65]">
                {heading.subtitle}
              </p>

              <div className="mt-8 border-t border-hairline pt-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                  {heading.focusTitle}
                </p>
                <ol className="divide-y divide-hairline border-y border-hairline">
                  {interests.map((item, idx) => (
                    <li key={item.en}>
                      <button
                        type="button"
                        data-interest-target={item.skillCategoryId}
                        data-interest-label={item[lang]}
                        onClick={() =>
                          focusSkillCategory(item.skillCategoryId, item[lang])
                        }
                        data-ripple
                        title={t.common.interestHint}
                        className="interactive-press group flex w-full items-center justify-between gap-4 rounded-md px-2 py-3.5 text-left text-[15px] font-medium text-cream hover:bg-surface/80"
                      >
                        <span className="transition-transform duration-200 group-hover:translate-x-1">
                          {item[lang]}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-moss transition-colors group-hover:text-straw">
                            0{idx + 1}
                          </span>
                          <svg
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-creamMuted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-straw"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              id="about-prose-wrapper"
              className="max-w-3xl space-y-5 text-[15px] leading-[1.72] text-cream sm:space-y-7 sm:text-[17px] sm:leading-[1.78]"
            >
              {paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-heading text-[19px] font-medium leading-[1.5] tracking-[-0.01em] text-cream sm:text-[23px] sm:leading-[1.52]'
                      : 'text-[15px] leading-[1.72] text-creamSoft sm:text-[17px] sm:leading-[1.78]'
                  }
                >
                  {para.split(' ').map((word, wi) => (
                    <Fragment key={wi}>
                      {wi > 0 ? ' ' : null}
                      <span className="lightup-word">{word}</span>
                    </Fragment>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
