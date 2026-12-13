import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useModal } from '../../contexts/ModalContext';
import { useReveal } from '../../contexts/RevealContext';
import { getPublicCertificationsByDisplayGroup } from '../../data/certifications';
import type { Certification } from '../../types';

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

const certIconClassName =
  'h-[17px] w-[17px] sm:h-[18px] sm:w-[18px] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110';

function OriginalDocumentIcon() {
  return (
    <svg
      aria-hidden="true"
      className={certIconClassName}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}

function CredentialShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      className={certIconClassName}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function DateLine({ cert }: { cert: Certification }) {
  const { lang } = useLang();
  if (!cert.completionDate && !cert.expirationDate) return null;
  return (
    <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.1em] leading-relaxed text-creamMuted sm:text-xs">
      {cert.completionDate?.[lang]}
      {cert.completionDate && cert.expirationDate && ' · '}
      {cert.expirationDate?.[lang]}
    </p>
  );
}

function CertCard({
  cert,
  index,
  onView,
}: {
  cert: Certification;
  index: number;
  onView: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const { lang, t } = useLang();
  const [imgError, setImgError] = useState(false);
  return (
    <article
      className="spotlight-card reveal-el flex h-full flex-col justify-between overflow-hidden rounded-xl"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div>
        <div className="h-40 w-full overflow-hidden border-b border-hairline bg-elevated sm:h-auto sm:aspect-[16/10]">
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-4 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                {cert.issuer}
              </span>
              <span className="font-heading text-sm font-semibold text-cream">
                {cert.name[lang]}
              </span>
            </div>
          ) : (
            <img
              src={encodeURI(cert.previewImage)}
              alt={cert.name[lang]}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          )}
        </div>
        <div className="p-3.5 sm:p-6">
          {cert.type && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] leading-relaxed text-moss sm:text-[12px]">
              {cert.type[lang]}
            </p>
          )}
          <h4 className="mt-1 font-heading text-[17px] font-semibold leading-snug text-cream sm:mt-2 sm:text-xl">
            {cert.name[lang]}
          </h4>
          <p className="mt-0.5 text-[12px] font-medium text-creamMuted sm:mt-1 sm:text-[13px]">
            {cert.issuer}
          </p>
          <DateLine cert={cert} />
          {cert.description && (
            <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-[1.52] text-creamSoft sm:mt-2.5 sm:text-[14px] sm:leading-[1.6]">
              {cert.description[lang]}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-hairline px-3.5 py-2.5 sm:gap-2.5 sm:px-6 sm:py-4">
        <button
          type="button"
          data-open-certification={cert.id}
          data-ripple="solid"
          onClick={onView}
          className="interactive-press btn-sheen inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-cream px-3.5 py-1.5 text-[13px] font-semibold text-obsidian hover:opacity-95 sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-[13.5px]"
        >
          {t.certifications.viewDetails}
        </button>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={encodeURI(cert.originalDocument)}
            target="_blank"
            rel="noopener noreferrer"
            data-ripple
            aria-label={t.certifications.viewOriginal}
            title={t.certifications.viewOriginal}
            className="interactive-press group inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-hairlineStrong bg-surface text-cream transition-colors hover:border-moss/60 hover:bg-elevated sm:h-10 sm:w-10"
          >
            <OriginalDocumentIcon />
          </a>
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ripple
              aria-label={t.certifications.viewCredential}
              title={t.certifications.viewCredential}
              className="interactive-press group inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-moss/40 bg-mossDeep/55 text-cream transition-colors hover:border-moss/70 hover:bg-mossDeep/80 sm:h-10 sm:w-10"
            >
              <CredentialShieldIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function FeaturedCertCard({
  cert,
  onView,
}: {
  cert: Certification;
  onView: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const { lang, t } = useLang();
  const [imgError, setImgError] = useState(false);
  return (
    <article className="spotlight-card reveal-el overflow-hidden rounded-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-elevated lg:aspect-auto lg:h-full lg:min-h-[280px] lg:border-b-0 lg:border-r">
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-4 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                {cert.issuer}
              </span>
              <span className="font-heading text-sm font-semibold text-cream">
                {cert.name[lang]}
              </span>
            </div>
          ) : (
            <img
              src={encodeURI(cert.previewImage)}
              alt={cert.name[lang]}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          )}
        </div>
        <div className="flex flex-col justify-between p-5 sm:p-8">
          <div>
            {cert.type && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] leading-relaxed text-moss sm:text-[12px]">
                {cert.type[lang]}
              </p>
            )}
            <h4 className="mt-1.5 font-heading text-xl font-semibold leading-snug text-cream sm:text-2xl">
              {cert.name[lang]}
            </h4>
            <p className="mt-1 text-[13px] font-medium text-creamMuted sm:text-sm">
              {cert.issuer}
            </p>
            <DateLine cert={cert} />
            {cert.description && (
              <p className="mt-3 text-[14px] leading-[1.6] text-creamSoft sm:text-[15px]">
                {cert.description[lang]}
              </p>
            )}
            {cert.credentialId && (
              <p className="mt-3 text-[12.5px] leading-[1.55] text-creamMuted [overflow-wrap:anywhere] sm:text-[13px]">
                <span className="font-semibold uppercase tracking-[0.12em] text-creamSoft">
                  {t.certifications.credentialId}:
                </span>{' '}
                {cert.credentialId[lang]}
              </p>
            )}
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              data-open-certification={cert.id}
              data-ripple="solid"
              onClick={onView}
              className="interactive-press btn-sheen inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-cream px-4 py-2 text-sm font-semibold text-obsidian hover:opacity-95 sm:w-auto sm:flex-none"
            >
              {t.certifications.viewDetails}
            </button>
            <a
              href={encodeURI(cert.originalDocument)}
              target="_blank"
              rel="noopener noreferrer"
              data-ripple
              className="interactive-press group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-hairlineStrong bg-surface px-4 py-2 text-sm font-medium text-cream transition-colors hover:border-moss/60 hover:bg-elevated sm:w-auto"
            >
              <span>{t.certifications.viewOriginal}</span>
              <OriginalDocumentIcon />
            </a>
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ripple
                className="interactive-press group inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-moss/40 bg-mossDeep/55 px-4 py-2 text-sm font-medium text-cream transition-colors hover:border-moss/70 hover:bg-mossDeep/80 sm:w-auto"
              >
                <span>{t.certifications.viewCredential}</span>
                <CredentialShieldIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Certifications() {
  const { lang, t } = useLang();
  const { openCertificationModal } = useModal();
  const { observe } = useReveal();
  const containerRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const grouped = getPublicCertificationsByDisplayGroup();
  const professionalGroup = grouped.find(
    (section) => section.group === 'professionalCertification'
  );
  const additionalGroups = grouped.filter(
    (section) => section.group !== 'professionalCertification'
  );
  const additionalCount = additionalGroups.reduce(
    (total, section) => total + section.entries.length,
    0
  );

  const matchesCertification = (cert: Certification) => {
    const catMatch =
      selectedCategory === 'ALL' || cert.displayGroup === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return catMatch;
    const hay = [
      cert.name[lang],
      cert.issuer,
      cert.type?.[lang],
      cert.description?.[lang],
      cert.skills?.[lang],
      cert.credentialId?.[lang],
      cert.completionDate?.[lang],
      cert.expirationDate?.[lang],
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return catMatch && hay.includes(q);
  };

  const filteredAdditionalGroups = additionalGroups
    .map((section) => ({
      ...section,
      entries: section.entries.filter(matchesCertification),
    }))
    .filter((section) => section.entries.length > 0);

  const categories = [
    'ALL',
    ...additionalGroups.map((section) => section.group),
  ];

  useEffect(() => {
    observe(containerRef.current);
  }, [observe]);

  const renderGroup = ({ group, entries }: (typeof grouped)[number]) => (
    <div key={group}>
      <div className="reveal-el mb-5 flex items-center gap-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
          {t.certifications.displayGroups[group]}
        </h3>
        <span className="rounded border border-hairline bg-elevated px-2 py-0.5 font-heading text-[11px] font-semibold text-moss">
          {entries.length}
        </span>
      </div>

      {group === 'professionalCertification' ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {entries.map((cert) => (
            <FeaturedCertCard
              key={cert.id}
              cert={cert}
              onView={(e) => openCertificationModal(cert, e.currentTarget)}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((cert, idx) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={idx}
              onView={(e) => openCertificationModal(cert, e.currentTarget)}
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          num="05"
          eyebrow={t.certifications.eyebrow}
          before={t.certifications.titleBefore}
          emphasis={t.certifications.titleEmphasis}
          after={t.certifications.titleAfter}
          subtitle={t.certifications.subtitle}
          id="certifications-heading"
        />

        <div ref={containerRef} className="space-y-10 sm:space-y-12">
          {professionalGroup && renderGroup(professionalGroup)}

          {additionalGroups.length > 0 && (
            <div className="border-t border-hairline pt-7 sm:pt-8">
              <div className="mb-4 flex flex-col justify-between gap-3.5 sm:mb-5 sm:flex-row sm:items-end sm:gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                      {t.certifications.archiveTitle}
                    </h3>
                    <span className="rounded border border-hairline bg-elevated px-2 py-0.5 font-heading text-[11px] font-semibold text-moss">
                      {additionalCount}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-creamSoft sm:text-[14.5px]">
                    {t.certifications.archiveDescription.replace(
                      '{count}',
                      String(additionalCount)
                    )}
                  </p>
                </div>
                <button
                  id="toggle-certifications-btn"
                  type="button"
                  data-ripple
                  aria-expanded={expanded}
                  aria-controls="certifications-additional"
                  onClick={() => setExpanded((v) => !v)}
                  className="interactive-press inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-hairlineStrong bg-surface px-4 py-2 text-sm font-medium text-cream hover:border-moss/60 hover:bg-elevated sm:w-auto sm:justify-center"
                >
                  <span>
                    {expanded
                      ? t.certifications.hideCertifications
                      : `${t.certifications.showAllCertifications} (${additionalCount})`}
                  </span>
                  <svg
                    aria-hidden="true"
                    className={`h-4 w-4 text-moss transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>

              {expanded && (
                <div id="certifications-additional">
                  <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          data-filter-cat={cat}
                          data-ripple
                          aria-pressed={selectedCategory === cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`interactive-press min-h-[38px] shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-[12.5px] font-medium transition-colors sm:min-h-[42px] sm:text-[13px] ${
                            selectedCategory === cat
                              ? 'border-moss/55 bg-mossDeep/65 text-cream'
                              : 'border-hairline bg-surface text-creamSoft hover:text-cream'
                          }`}
                        >
                          {cat === 'ALL'
                            ? t.certifications.allCategories
                            : t.certifications.displayGroups[
                                cat as keyof typeof t.certifications.displayGroups
                              ]}
                        </button>
                      ))}
                    </div>
                    <input
                      id="certification-search-input"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label={t.certifications.searchLabel}
                      placeholder={t.certifications.searchPlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-hairlineStrong bg-surface px-3.5 py-2 text-[13px] text-cream placeholder:text-creamMuted sm:px-4 sm:text-sm lg:w-80 lg:shrink-0"
                    />
                  </div>

                  {filteredAdditionalGroups.length ? (
                    <div className="space-y-10 sm:space-y-12">
                      {filteredAdditionalGroups.map(renderGroup)}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-hairline bg-surface p-6 text-sm text-creamSoft">
                      {t.certifications.noFilterMatch}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
