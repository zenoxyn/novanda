import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';
import { hasPublicCertifications } from '../../data/certifications';
import { prefersReducedMotion } from '../../lib/utils';

interface HeaderProps {
  activeSectionId: string;
  headerScrolled: boolean;
}

export function Header({ activeSectionId, headerScrolled }: HeaderProps) {
  const { lang, setLang, t } = useLang();
  const { isLight, toggleTheme } = useTheme();
  const { show } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);

  const sunRef = useRef<SVGSVGElement | null>(null);
  const moonRef = useRef<SVGSVGElement | null>(null);
  const themeBtnRef = useRef<HTMLButtonElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.journey },
    { id: 'projects', label: t.nav.projects },
    ...(hasPublicCertifications()
      ? [{ id: 'certifications', label: t.nav.certifications }]
      : []),
  ];

  const updateActiveNavPill = () => {
    const pill = pillRef.current;
    const activeLink = document.querySelector<HTMLElement>(
      `#desktop-nav-links a[data-nav-id="${activeSectionId}"]`
    );
    if (!pill || !activeLink) {
      if (pill) pill.style.opacity = '0';
      return;
    }
    pill.style.width = `${activeLink.offsetWidth}px`;
    pill.style.transform = `translate3d(${activeLink.offsetLeft}px, -50%, 0)`;
    pill.style.opacity = '1';
  };

  useLayoutEffect(() => {
    updateActiveNavPill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSectionId, lang]);

  useEffect(() => {
    const onResize = () => updateActiveNavPill();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const onDesktopChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    desktopMq.addEventListener('change', onDesktopChange);
    return () => desktopMq.removeEventListener('change', onDesktopChange);
  }, []);

  const handleThemeToggle = () => {
    toggleTheme();
    const nextIsLight = !isLight;
    const btn = themeBtnRef.current;
    if (btn && typeof window.__triggerBgRipple === 'function') {
      const rect = btn.getBoundingClientRect();
      window.__triggerBgRipple(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
      );
    }
    const activeIcon = nextIsLight ? moonRef.current : sunRef.current;
    if (activeIcon && !prefersReducedMotion()) {
      activeIcon.classList.remove('theme-icon-spin');
      void activeIcon.getBoundingClientRect();
      activeIcon.classList.add('theme-icon-spin');
    }
    show(nextIsLight ? t.common.themeLightToast : t.common.themeDarkToast);
  };

  const handleMobileNavClick = () => {
    setMenuOpen(false);
    menuBtnRef.current?.focus();
  };

  const handleLangChange = (next: typeof lang) => {
    const changed = next !== lang;
    setLang(next);
    if (changed) show(t.common.langToast);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        headerScrolled
          ? 'bg-obsidian/85 backdrop-blur-md border-hairline'
          : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 py-2 font-heading text-lg font-bold tracking-[-0.02em] text-cream transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-moss transition-transform duration-300 group-hover:scale-125"
          />
          <span className="hidden sm:inline">Novanda Ega Arenta</span>
          <span className="sm:hidden">Novanda</span>
        </a>

        <nav
          id="desktop-nav"
          aria-label={t.nav.primaryLabel}
          className="relative hidden items-center gap-1 lg:flex"
        >
          <div
            id="nav-active-pill"
            aria-hidden="true"
            ref={pillRef}
            className="pointer-events-none absolute top-1/2 -z-10 h-9 rounded-lg border border-hairlineStrong bg-elevated opacity-0 transition-[transform,width,opacity] duration-300 ease-out"
          />
          <div id="desktop-nav-links" className="flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-nav-id={item.id}
                aria-current={activeSectionId === item.id ? 'page' : undefined}
                className={`interactive-press inline-flex min-h-[40px] items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeSectionId === item.id
                    ? 'text-cream'
                    : 'text-creamSoft hover:text-cream'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <div
            role="group"
            id="lang-toggle-group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-hairline bg-surface p-0.5"
          >
            {(['en', 'id'] as const).map((code) => {
              const isActive = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  data-lang-btn={code}
                  data-ripple
                  aria-pressed={isActive}
                  onClick={() => handleLangChange(code)}
                  className={`interactive-press min-h-[34px] min-w-[34px] rounded-md px-2 text-[11.5px] font-semibold tracking-[0.08em] uppercase transition-colors sm:min-h-[36px] sm:min-w-[38px] sm:px-2.5 sm:text-xs ${
                    isActive
                      ? 'bg-cream text-obsidian'
                      : 'text-creamSoft hover:text-cream'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            ref={themeBtnRef}
            id="theme-toggle-btn"
            type="button"
            data-ripple
            aria-label={
              isLight ? t.nav.switchToDark : t.nav.switchToLight
            }
            title={isLight ? t.nav.switchToDark : t.nav.switchToLight}
            aria-pressed={isLight}
            onClick={handleThemeToggle}
            className="interactive-press inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface text-cream hover:border-moss/60 hover:bg-elevated sm:h-[42px] sm:w-[42px]"
          >
            <svg
              ref={sunRef}
              id="icon-theme-sun"
              className={isLight ? 'hidden' : 'h-[18px] w-[18px]'}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
            <svg
              ref={moonRef}
              id="icon-theme-moon"
              className={isLight ? 'h-[18px] w-[18px]' : 'hidden'}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <a
            id="nav-contact-cta"
            href="#contact"
            data-ripple="solid"
            className="interactive-press btn-sheen hidden min-h-[42px] items-center gap-1.5 rounded-lg bg-cream px-4 py-2 text-sm font-semibold text-obsidian transition-opacity hover:opacity-95 sm:inline-flex"
          >
            <span>{t.nav.talkCta}</span>
            {lang === 'en' && (
              <span aria-hidden="true" className="text-[13px] leading-none">
                ↗
              </span>
            )}
          </a>

          <button
            ref={menuBtnRef}
            id="mobile-menu-btn"
            type="button"
            data-ripple
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((v) => !v)}
            className="interactive-press inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface text-cream transition-colors hover:border-hairlineStrong hover:bg-elevated sm:h-11 sm:w-11 lg:hidden"
          >
            <svg
              id="icon-menu-open"
              className={menuOpen ? 'hidden' : 'h-5 w-5'}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <svg
              id="icon-menu-close"
              className={menuOpen ? 'h-5 w-5' : 'hidden'}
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
      </div>

      <div
        id="mobile-drawer"
        className={`max-h-[calc(100dvh_-_4rem)] overflow-y-auto border-t border-hairline bg-obsidian/95 shadow-2xl backdrop-blur-md lg:hidden ${
          menuOpen ? 'block' : 'hidden'
        }`}
      >
        <nav aria-label={t.nav.primaryLabel} className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <ul id="mobile-nav-links" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  data-mobile-link={item.id}
                  aria-current={activeSectionId === item.id ? 'page' : undefined}
                  onClick={handleMobileNavClick}
                  className={`interactive-press flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    activeSectionId === item.id
                      ? 'border border-hairlineStrong bg-elevated text-cream'
                      : 'text-creamSoft hover:bg-surface hover:text-cream'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs text-moss">
                    &rarr;
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-hairline pt-3 sm:hidden">
            <a
              href="#contact"
              data-ripple="solid"
              onClick={handleMobileNavClick}
              className="interactive-press btn-sheen flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-cream px-4 py-2.5 text-sm font-semibold text-obsidian hover:opacity-95"
            >
              <span>{t.nav.talkCta}</span>
              {lang === 'en' && (
                <span aria-hidden="true" className="text-[13px] leading-none">
                  ↗
                </span>
              )}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}