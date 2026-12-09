import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useModal } from '../../contexts/ModalContext';
import { useReveal } from '../../contexts/RevealContext';
import { PROFILE } from '../../data/profile';
import { getVisibleProjects, splitFeaturedAndArchive } from '../../data/projects';
import type { Project } from '../../types';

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
    <div className="reveal-el mb-8 flex flex-col justify-between gap-3.5 sm:mb-10 sm:gap-4 lg:mb-12 lg:flex-row lg:items-end">
      <div>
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
      </div>
      <p className="max-w-md text-[14.5px] leading-[1.6] text-creamSoft sm:text-[15px]">{subtitle}</p>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onView,
}: {
  project: Project;
  index: number;
  onView: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const { lang, t } = useLang();
  const extraTechCount = Math.max(0, project.technologies.length - 3);
  return (
    <article
      className="spotlight-card reveal-el flex h-full flex-col justify-between overflow-hidden rounded-xl"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div>
        <div className="h-40 w-full overflow-hidden border-b border-hairline bg-elevated sm:h-auto sm:aspect-[16/10]">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
              {project.category}
            </div>
          )}
        </div>
        <div className="p-3.5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.13em] text-moss sm:text-[12px] sm:tracking-[0.14em]">
              {project.category}
            </p>
            <span className="shrink-0 font-heading text-[11.5px] font-semibold tracking-[0.08em] text-creamMuted sm:text-xs">
              {project.year}
            </span>
          </div>
          <h3 className="mt-1 font-heading text-[17px] font-semibold leading-snug text-cream sm:mt-2 sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[12px] font-medium text-creamMuted sm:mt-1 sm:line-clamp-none sm:text-[13px]">
            {project.context[lang]}
          </p>
          <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.52] text-creamSoft sm:mt-2.5 sm:line-clamp-none sm:text-[14.5px] sm:leading-[1.6]">
            {project.shortDescription[lang]}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-4">
            {project.technologies.map((tech, idx) => (
              <span
                key={tech}
                className={`rounded-md border border-hairline bg-elevated px-2 py-0.5 text-[11.5px] font-medium text-cream sm:px-2.5 sm:py-1 sm:text-[12.5px] ${
                  idx >= 3 ? 'hidden sm:inline-flex' : 'inline-flex'
                }`}
              >
                {tech}
              </span>
            ))}
            {extraTechCount > 0 && (
              <span className="inline-flex rounded-md border border-hairline bg-surface px-2 py-0.5 text-[11.5px] font-medium text-creamMuted sm:hidden">
                +{extraTechCount}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-hairline px-3.5 py-2.5 sm:gap-2.5 sm:px-6 sm:py-4">
        <button
          type="button"
          data-open-project={project.id}
          data-ripple="solid"
          onClick={onView}
          className="interactive-press btn-sheen inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-cream px-3.5 py-1.5 text-[13px] font-semibold text-obsidian hover:opacity-95 sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-[13.5px]"
        >
          {t.projects.viewDetails}
        </button>
        {(project.liveUrl || project.repositoryUrl) && (
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ripple
                aria-label={
                  project.staticDemo
                    ? t.projects.staticPreview
                    : t.projects.liveDemo
                }
                title={
                  project.staticDemo
                    ? t.projects.staticPreview
                    : t.projects.liveDemo
                }
                className="interactive-press inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-moss/40 bg-mossDeep/55 text-cream transition-colors hover:border-moss/70 hover:bg-mossDeep/80 sm:h-10 sm:w-10"
              >
                <svg
                  aria-hidden="true"
                  className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ripple
                aria-label={t.projects.repository}
                title={t.projects.repository}
                className="interactive-press inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-hairlineStrong bg-surface text-cream transition-colors hover:border-moss/60 hover:bg-elevated sm:h-10 sm:w-10"
              >
                <svg
                  aria-hidden="true"
                  className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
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
        )}
      </div>
    </article>
  );
}

function CurationEmptyState() {
  const { t } = useLang();
  const [activeStep, setActiveStep] = useState(0);
  const { observe } = useReveal();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    observe(ref.current);
  }, [observe]);

  return (
    <div ref={ref} className="spotlight-card reveal-el overflow-hidden rounded-xl">
      <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-moss/35 bg-mossDeep/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-moss">
            <span className="h-1.5 w-1.5 rounded-full bg-moss" />
            <span>{t.projects.emptyMetaLabel}</span>
          </div>
          <h3 className="font-heading text-2xl font-semibold leading-[1.25] tracking-[-0.015em] text-cream sm:text-[26px]">
            {t.projects.emptyTitle}
          </h3>
          <p className="mt-3.5 max-w-xl text-[15px] leading-[1.7] text-creamSoft sm:text-base">
            {t.projects.emptyDescription}
          </p>
          <div className="mt-7">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-ripple="solid"
              className="interactive-press btn-sheen group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-cream px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-95"
            >
              <span>{t.projects.emptyCta}</span>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        <div className="bg-elevated/45 p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <ol className="space-y-2">
            {t.projects.emptySteps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <li key={step.num}>
                  <button
                    type="button"
                    data-curation-step={idx}
                    data-ripple
                    aria-expanded={isActive}
                    onClick={() => setActiveStep(idx)}
                    className={`interactive-press group flex w-full items-start gap-4 rounded-lg border px-3.5 py-3.5 text-left transition-colors ${
                      isActive
                        ? 'border-moss/50 bg-surface shadow-sm'
                        : 'border-transparent hover:border-hairlineStrong hover:bg-surface/65'
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] ${
                        isActive ? 'text-straw' : 'text-moss group-hover:text-straw'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading text-[15px] font-semibold text-cream">{step.label}</p>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-straw' : 'bg-hairlineStrong group-hover:bg-moss'
                          }`}
                        />
                      </div>
                      <p className="mt-0.5 text-[13.5px] leading-[1.5] text-creamMuted">{step.note}</p>
                      {isActive && step.detail && (
                        <p className="mt-2.5 border-t border-hairline pt-2.5 text-[13px] leading-[1.6] text-creamSoft">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

function ProjectGrid({ projects, onOpen }: { projects: Project[]; onOpen: (p: Project, el: Element) => void }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, idx) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={idx}
          onView={(e) => onOpen(project, e.currentTarget)}
        />
      ))}
    </div>
  );
}

export function Projects() {
  const { lang, t } = useLang();
  const { openProjectModal } = useModal();
  const { observe } = useReveal();
  const containerRef = useRef<HTMLDivElement>(null);
  const publicProjects = useMemo(() => getVisibleProjects(false), []);
  const hasPublic = publicProjects.length > 0;
  const { featured, archive } = useMemo(() => splitFeaturedAndArchive(publicProjects), [publicProjects]);
  const [archiveExpanded, setArchiveExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const set = new Set<string>();
    publicProjects.forEach((p) => {
      set.add(p.category);
      (p.secondaryCategories || []).forEach((c) => set.add(c));
    });
    return ['ALL', ...Array.from(set)];
  }, [publicProjects]);

  useEffect(() => {
    observe(containerRef.current);
  }, [observe]);

  const matchesFilter = (p: Project) => {
    const catMatch =
      selectedCategory === 'ALL' ||
      p.category === selectedCategory ||
      (p.secondaryCategories || []).includes(selectedCategory);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return catMatch;
    const hay = [
      p.title,
      p.year,
      p.context[lang],
      p.role[lang],
      p.shortDescription[lang],
      ...p.technologies,
      ...(p.originalTechnologies || []),
      ...(p.demoTechnologies || []),
    ]
      .join(' ')
      .toLowerCase();
    return catMatch && hay.includes(q);
  };

  const filteredArchive = archive.filter(matchesFilter);

  if (!hasPublic) {
    return (
      <section id="projects" aria-labelledby="projects-heading" className="py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            num="04"
            eyebrow={t.projects.eyebrow}
            before={t.projects.titleBefore}
            emphasis={t.projects.titleEmphasis}
            after={t.projects.titleAfter}
            subtitle={t.projects.subtitle}
            id="projects-heading"
          />
          <CurationEmptyState />
        </div>
      </section>
    );
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          num="04"
          eyebrow={t.projects.eyebrow}
          before={t.projects.titleBefore}
          emphasis={t.projects.titleEmphasis}
          after={t.projects.titleAfter}
          subtitle={t.projects.subtitle}
          id="projects-heading"
        />

        <div ref={containerRef}>
          {featured.length > 0 && (
            <div className="mb-8 sm:mb-10">
              <h3 className="reveal-el mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted sm:mb-5">
                {t.projects.featuredTitle}
              </h3>
              <ProjectGrid projects={featured} onOpen={(p, el) => openProjectModal(p, el)} />
            </div>
          )}

          {archive.length > 0 && (
            <div className="border-t border-hairline pt-7 sm:pt-8">
              <div className="mb-4 flex flex-col justify-between gap-3.5 sm:mb-5 sm:flex-row sm:items-end sm:gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                      {t.projects.archiveTitle}
                    </h3>
                    <span className="rounded border border-hairline bg-elevated px-2 py-0.5 font-heading text-[11px] font-semibold text-moss">
                      {archive.length}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-creamSoft sm:text-[14.5px]">
                    {t.projects.archiveDescription}
                  </p>
                </div>
                <button
                  id="toggle-archive-btn"
                  type="button"
                  data-ripple
                  aria-expanded={archiveExpanded}
                  onClick={() => setArchiveExpanded((v) => !v)}
                  className="interactive-press inline-flex min-h-[44px] w-full shrink-0 items-center justify-between gap-2 rounded-lg border border-hairlineStrong bg-surface px-4 py-2 text-sm font-medium text-cream hover:border-moss/60 hover:bg-elevated sm:w-auto sm:justify-center"
                >
                  <span>
                    {archiveExpanded ? t.projects.hideArchive : `${t.projects.showArchive} (${archive.length})`}
                  </span>
                  <svg
                    aria-hidden="true"
                    className={`h-4 w-4 text-moss transition-transform duration-200 ${archiveExpanded ? 'rotate-180' : ''}`}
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

              {!archiveExpanded && (
                <div className="rounded-xl border border-hairline bg-surface/55 px-4 py-3.5 text-[13px] leading-[1.65] text-creamMuted sm:px-5 sm:py-4 sm:text-[13.5px]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-2.5 sm:gap-y-1.5">
                    {archive.map((item, idx) => (
                      <span key={item.id} className="inline-flex items-center gap-2 sm:gap-2.5">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-hairlineStrong">
                            ·
                          </span>
                        )}
                        <span className="font-medium text-creamSoft">{item.title}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {archiveExpanded && (
                <>
                  <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          data-filter-cat={cat}
                          data-ripple
                          onClick={() => setSelectedCategory(cat)}
                          className={`interactive-press min-h-[38px] shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-[12.5px] font-medium transition-colors sm:min-h-[42px] sm:text-[13px] ${
                            selectedCategory === cat
                              ? 'border-cream bg-elevated text-cream'
                              : 'border-hairline bg-surface text-creamSoft hover:text-cream'
                          }`}
                        >
                          {cat === 'ALL' ? t.projects.allCategories : cat}
                        </button>
                      ))}
                    </div>
                    <input
                      id="project-search-input"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.projects.searchPlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-hairlineStrong bg-surface px-4 py-2 text-sm text-cream placeholder:text-creamMuted lg:w-72"
                    />
                  </div>

                  {filteredArchive.length ? (
                    <ProjectGrid projects={filteredArchive} onOpen={(p, el) => openProjectModal(p, el)} />
                  ) : (
                    <p className="rounded-xl border border-hairline bg-surface p-6 text-sm text-creamSoft">
                      {t.projects.noFilterMatch}
                    </p>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
