import { useEffect, useRef } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useReveal } from '../../contexts/RevealContext';
import { getPublicCertificationsByGroup } from '../../data/certifications';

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
    <div className="reveal-el mb-8 sm:mb-10 lg:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-moss">{num}</span>
        <span aria-hidden="true" className="h-px w-6 bg-hairlineStrong" />
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">{eyebrow}</span>
      </div>
      <h2 id={id} className="font-heading text-[26px] font-semibold leading-[1.16] tracking-[-0.02em] text-cream sm:text-[32px] lg:text-[38px]">
        <span>
          {before}
          <span className="serif-emphasis font-normal text-straw">{emphasis}</span>
          {after}
        </span>
      </h2>
      <p className="mt-3 max-w-2xl text-base text-creamSoft">{subtitle}</p>
    </div>
  );
}

export function Certifications() {
  const { lang, t } = useLang();
  const { observe } = useReveal();
  const containerRef = useRef<HTMLDivElement>(null);
  const grouped = getPublicCertificationsByGroup();

  useEffect(() => {
    observe(containerRef.current);
  }, [observe]);

  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          num="06"
          eyebrow={t.certifications.eyebrow}
          before={t.certifications.titleBefore}
          emphasis={t.certifications.titleEmphasis}
          after={t.certifications.titleAfter}
          subtitle={t.certifications.subtitle}
          id="certifications-heading"
        />

        <div ref={containerRef} className="space-y-10">
          {Object.entries(grouped).map(([groupKey, entries]) => (
            <div key={groupKey}>
              <h3 className="reveal-el mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                {t.certifications.groups[groupKey as keyof typeof t.certifications.groups]}
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {entries.map((cert) => (
                  <article key={cert.id} className="spotlight-card reveal-el rounded-xl p-6">
                    <h4 className="font-heading text-lg font-semibold text-cream">{cert.name[lang]}</h4>
                    <p className="mt-1 text-sm text-creamSoft">{cert.issuer}</p>
                    {cert.completionDate && (
                      <p className="mt-2 text-xs uppercase tracking-[0.1em] text-creamMuted">
                        {cert.completionDate[lang]}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
