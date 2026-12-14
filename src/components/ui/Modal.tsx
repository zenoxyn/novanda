import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useModal } from '../../contexts/ModalContext';
import { PROFILE } from '../../data/profile';

export function Modal() {
  const { modal, closeModal } = useModal();
  const { lang, t } = useLang();
  const [imgError, setImgError] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<Element | null>(null);

  useEffect(() => {
    if (modal) {
      setImgError(false);
      lastTriggerRef.current = modal.trigger || document.activeElement;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else {
      document.body.style.overflow = '';
      const trigger = lastTriggerRef.current;
      if (trigger && trigger instanceof HTMLElement) {
        trigger.focus();
      }
      lastTriggerRef.current = null;
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key === 'Tab' && backdropRef.current) {
        const focusables = backdropRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeElement = document.activeElement;
        if (!activeElement || !backdropRef.current.contains(activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [modal, closeModal]);

  if (!modal) return null;

  const isPortrait = modal.type === 'portrait';
  const isCertification = modal.type === 'certification';
  const eyebrow = isPortrait
    ? t.common.portraitModalEyebrow
    : isCertification
      ? `${modal.certification.issuer} · ${t.certifications.displayGroups[modal.certification.displayGroup]}`
      : `${modal.project.category} · ${modal.project.year}`;
  const title = isPortrait
    ? PROFILE.name
    : isCertification
      ? modal.certification.name[lang]
      : modal.project.title;

  return (
    <div
      ref={backdropRef}
      id="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isPortrait ? PROFILE.name : undefined}
      aria-labelledby={isPortrait ? undefined : 'modal-title'}
      onClick={(e) => {
        if (e.target === backdropRef.current) closeModal();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/75 p-3 backdrop-blur-[4px] sm:p-6"
    >
      <div
        id="modal-panel"
        className={`relative w-full rounded-xl border border-hairlineStrong bg-surface text-cream shadow-2xl ${
          isPortrait && !imgError
            ? 'max-h-[calc(100dvh-1.5rem)] max-w-[calc(min(60vh,100dvh_-_13.5rem)_*_0.750157_+_2rem_+_2px)] overflow-hidden p-4 sm:max-h-[calc(100dvh-3rem)] sm:max-w-[calc(min(60vh,100dvh_-_13.5rem)_*_0.750157_+_2.5rem_+_2px)] sm:p-5'
            : isPortrait
              ? 'max-h-[90dvh] max-w-md overflow-y-auto px-5 pb-5 pt-0 sm:px-8 sm:pb-8'
              : 'max-h-[90dvh] max-w-2xl overflow-y-auto px-4 pb-4 pt-0 sm:px-8 sm:pb-8'
        }`}
      >
        <div
          className={`sticky top-0 z-10 flex justify-between border-b border-hairline bg-surface ${
            isPortrait
              ? imgError
                ? 'mb-3 items-center gap-3 pb-2.5 pt-5 sm:pt-8'
                : 'mb-3 items-center gap-3 pb-2.5'
              : 'mb-4 items-start gap-3 pb-3 pt-4 sm:mb-6 sm:gap-4 sm:pb-4 sm:pt-8'
          }`}
        >
          <div className="min-w-0">
            <p
              id="modal-eyebrow"
              className={`font-semibold uppercase tracking-[0.16em] text-moss ${
                isPortrait ? 'text-[11px]' : 'text-[11px] sm:text-xs'
              }`}
            >
              {eyebrow}
            </p>
            {!isPortrait && (
              <h3
                id="modal-title"
                className="mt-1 font-heading text-lg font-semibold leading-snug text-cream sm:text-2xl"
              >
                {title}
              </h3>
            )}
          </div>
          <button
            ref={closeBtnRef}
            id="modal-close-btn"
            type="button"
            data-ripple
            aria-label={t.common.close}
            onClick={closeModal}
            className={`interactive-press inline-flex shrink-0 items-center justify-center rounded-lg border border-hairline bg-elevated text-cream transition-colors hover:border-moss/60 ${
              isPortrait ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
            }`}
          >
            <svg
              className={isPortrait ? 'h-4 w-4' : 'h-4 w-4 sm:h-5 sm:w-5'}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        <div
          id="modal-body"
          className={`text-[14px] leading-[1.65] text-creamSoft sm:text-[15px] ${
            isPortrait ? 'space-y-2.5' : 'space-y-4 sm:space-y-5'
          }`}
        >
          {isPortrait ? (
            <>
              {!imgError ? (
                <div className="overflow-hidden rounded-xl border border-hairlineStrong bg-elevated">
                  <img
                    src={PROFILE.photo.src}
                    alt={PROFILE.photo.alt[lang]}
                    onError={() => setImgError(true)}
                    className="block max-h-[min(60vh,calc(100dvh_-_13.5rem))] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-hairlineStrong bg-elevated px-6 py-12 text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-xl border border-hairlineStrong bg-surface shadow-inner">
                    <span className="font-heading text-4xl font-bold tracking-[-0.04em] text-cream">
                      {PROFILE.fallbackInitials}
                    </span>
                  </div>
                  <p className="mt-5 font-heading text-lg font-semibold text-cream">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-creamSoft">
                    {PROFILE.positioning[lang]}
                  </p>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5">
                <p
                  className={`text-xs font-medium leading-snug sm:text-[13px] ${
                    imgError ? 'text-creamSoft' : 'text-cream'
                  }`}
                >
                  {PROFILE.educationCaption[lang].split(' — ')[0]}
                </p>
                <span className="rounded border border-hairlineStrong bg-elevated px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-moss">
                  UNESA
                </span>
              </div>
            </>
          ) : modal.type === 'certification' ? (
            <>
              <div className="space-y-3">
                {!imgError ? (
                  [modal.certification.previewImage, ...(modal.certification.additionalPreviewImages ?? [])].map(
                    (src, idx) => (
                      <div
                        key={src}
                        className="w-full overflow-hidden rounded-lg border border-hairlineStrong bg-elevated"
                      >
                        <img
                          src={encodeURI(src)}
                          alt={idx === 0 ? modal.certification.name[lang] : `${modal.certification.name[lang]} (${idx + 1})`}
                          onError={() => setImgError(true)}
                          className="block h-auto w-full object-contain"
                        />
                      </div>
                    )
                  )
                ) : (
                  <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-hairlineStrong bg-elevated px-6 py-12 text-center">
                    <p className="font-heading text-lg font-semibold text-cream">
                      {modal.certification.name[lang]}
                    </p>
                    <p className="mt-1 text-sm text-creamSoft">
                      {modal.certification.issuer}
                    </p>
                  </div>
                )}
              </div>

              <div>
                {modal.certification.type && (
                  <p className="text-[12px] font-semibold uppercase tracking-[0.13em] text-moss sm:text-[13px]">
                    {modal.certification.type[lang]}
                  </p>
                )}
                {modal.certification.completionDate && (
                  <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.1em] text-creamMuted sm:text-[13px]">
                    {modal.certification.completionDate[lang]}
                    {modal.certification.expirationDate &&
                      ` · ${modal.certification.expirationDate[lang]}`}
                  </p>
                )}
              </div>

              {modal.certification.description && (
                <p>{modal.certification.description[lang]}</p>
              )}

              {modal.certification.skills && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                    {t.certifications.skillsTopics}
                  </h4>
                  <p className="mt-2">{modal.certification.skills[lang]}</p>
                </div>
              )}

              {modal.certification.credentialId && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                    {t.certifications.credentialId}
                  </h4>
                  <p className="mt-2 [overflow-wrap:anywhere]">
                    {modal.certification.credentialId[lang]}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={encodeURI(modal.certification.originalDocument)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ripple="solid"
                  className="interactive-press btn-sheen group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-cream px-4 py-2 text-sm font-semibold text-obsidian hover:opacity-95"
                >
                  <span>{t.certifications.viewOriginal}</span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110"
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
                </a>
                {modal.certification.credentialUrl && (
                  <a
                    href={modal.certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ripple
                    className="interactive-press group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-hairlineStrong bg-elevated px-4 py-2 text-sm font-medium text-cream hover:border-moss/60"
                  >
                    <span>{t.certifications.viewCredential}</span>
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </a>
                )}
              </div>
            </>
          ) : (
            <>
              {modal.project.thumbnail &&
                (!imgError ? (
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-hairlineStrong bg-elevated">
                    <img
                      src={modal.project.thumbnail}
                      alt={modal.project.title}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-hairlineStrong bg-elevated px-6 py-12 text-center">
                    <p className="font-heading text-lg font-semibold text-cream">
                      {modal.project.title}
                    </p>
                    <p className="mt-1 text-sm text-creamSoft">{eyebrow}</p>
                  </div>
                ))}

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-12 sm:gap-2.5">
                <div className="col-span-1 rounded-lg border border-hairline bg-elevated/55 px-3 py-2 sm:col-span-3 sm:px-3.5 sm:py-2.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-creamMuted sm:text-[11px]">
                    {t.projects.modalSections.year}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-semibold text-cream sm:text-sm">
                    {modal.project.year}
                  </p>
                </div>
                <div className="col-span-1 rounded-lg border border-hairline bg-elevated/55 px-3 py-2 sm:col-span-4 sm:px-3.5 sm:py-2.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-creamMuted sm:text-[11px]">
                    {t.projects.modalSections.context}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-medium text-cream sm:text-sm">
                    {modal.project.context[lang]}
                  </p>
                </div>
                <div className="col-span-2 rounded-lg border border-hairline bg-elevated/55 px-3 py-2 sm:col-span-5 sm:px-3.5 sm:py-2.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-creamMuted sm:text-[11px]">
                    {t.projects.modalSections.role}
                  </p>
                  <p className="mt-0.5 text-[13.5px] font-medium text-cream sm:text-sm">
                    {modal.project.role[lang]}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                  {t.projects.modalSections.overview}
                </h4>
                <p className="mt-2">
                  {modal.project.overview
                    ? modal.project.overview[lang]
                    : modal.project.shortDescription[lang]}
                </p>
              </div>

              {modal.project.mainFeatures &&
                modal.project.mainFeatures[lang].length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                      {t.projects.modalSections.mainFeatures}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {modal.project.mainFeatures[lang].map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {modal.project.personalContribution && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                    {t.projects.modalSections.personalContribution}
                  </h4>
                  <p className="mt-2">
                    {modal.project.personalContribution[lang]}
                  </p>
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                  {t.projects.modalSections.technologies}
                </h4>
                {modal.project.originalTechnologies &&
                modal.project.demoTechnologies ? (
                  <div className="mt-2.5 space-y-3">
                    <div>
                      <p className="text-xs font-medium text-straw">
                        {t.projects.modalSections.originalStack}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {modal.project.originalTechnologies.map((tech) => (
                          <span
                            key={`orig-${tech}`}
                            className="rounded-md border border-hairlineStrong bg-elevated px-2.5 py-1 text-[13px] font-medium text-cream"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-moss">
                        {t.projects.modalSections.demoStack}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-2">
                        {modal.project.demoTechnologies.map((tech) => (
                          <span
                            key={`demo-${tech}`}
                            className="rounded-md border border-hairlineStrong bg-elevated px-2.5 py-1 text-[13px] font-medium text-cream"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  modal.project.technologies.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {modal.project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-hairlineStrong bg-elevated px-2.5 py-1 text-[13px] font-medium text-cream"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )
                )}
                {modal.project.stackNote && (
                  <p className="mt-2.5 text-[13.5px] leading-[1.55] text-creamMuted">
                    {modal.project.stackNote[lang]}
                  </p>
                )}
              </div>

              {modal.project.limitations &&
                modal.project.limitations[lang].length > 0 && (
                  <div className="rounded-lg border border-hairline bg-elevated/45 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-straw">
                      {t.projects.modalSections.limitations}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-[13.5px] leading-[1.55] text-creamSoft">
                      {modal.project.limitations[lang].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-straw"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {(modal.project.repositoryUrl || modal.project.liveUrl) && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-creamMuted">
                    {t.projects.modalSections.links}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {modal.project.liveUrl && (
                      <a
                        href={modal.project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ripple="solid"
                        aria-label={
                          modal.project.staticDemo
                            ? t.projects.staticPreview
                            : t.projects.liveDemo
                        }
                        title={
                          modal.project.staticDemo
                            ? t.projects.staticPreview
                            : t.projects.liveDemo
                        }
                        className="interactive-press btn-sheen inline-flex h-11 w-11 items-center justify-center rounded-lg bg-cream text-obsidian hover:opacity-95"
                      >
                        <svg
                          aria-hidden="true"
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.85"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    )}
                    {modal.project.repositoryUrl && (
                      <a
                        href={modal.project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ripple
                        aria-label={t.projects.repository}
                        title={t.projects.repository}
                        className="interactive-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairlineStrong bg-elevated text-cream hover:border-moss/60"
                      >
                        <svg
                          aria-hidden="true"
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
