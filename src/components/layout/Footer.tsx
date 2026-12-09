import { useLang } from '../../contexts/LangContext';
import { PROFILE } from '../../data/profile';
import type { Translations } from '../../types';

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const channels = getChannels(t);

  return (
    <footer className="relative z-10 border-t border-hairline bg-surface/65 backdrop-blur-[4px]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-10 lg:px-8">
        <div>
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-heading text-base font-bold tracking-[-0.02em] text-cream"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-moss" />
            <span className="hidden sm:inline">Novanda Ega Arenta</span>
            <span className="sm:hidden">Novanda</span>
          </a>
          <p id="footer-copyright" className="mt-1.5 text-[13px] text-creamMuted">
            &copy; {year} Novanda Ega Arenta. {t.footer.rights}
          </p>
        </div>
        <div id="footer-social-icons" className="flex items-center gap-2">
          {channels.map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target={ch.external ? '_blank' : undefined}
              rel={ch.external ? 'noopener noreferrer' : undefined}
              aria-label={ch.label}
              data-magnetic
              data-ripple
              className="interactive-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-creamSoft transition-colors hover:border-moss/60 hover:bg-elevated hover:text-cream"
            >
              <span className="inline-flex" dangerouslySetInnerHTML={{ __html: ch.icon }} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function getChannels(t: Translations) {
  const c = t.contact;
  const channels = [
    {
      label: c.emailLabel,
      value: PROFILE.contact.email,
      href: `mailto:${PROFILE.contact.email}`,
      external: false,
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    },
    {
      label: c.githubLabel,
      value: PROFILE.contact.githubHandle,
      href: PROFILE.contact.github,
      external: true,
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    },
    {
      label: c.linkedinLabel,
      value: PROFILE.contact.linkedinHandle,
      href: PROFILE.contact.linkedin,
      external: true,
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    },
  ];

  if (PROFILE.contact.instagram.enabled) {
    channels.push({
      label: c.instagramLabel,
      value: PROFILE.contact.instagram.handle,
      href: PROFILE.contact.instagram.url,
      external: true,
      icon: `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
    });
  }

  return channels;
}