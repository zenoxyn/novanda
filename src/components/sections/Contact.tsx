import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../../contexts/LangContext';
import { useToast } from '../../contexts/ToastContext';
import { PROFILE } from '../../data/profile';
import type { Translations } from '../../types';

interface Channel {
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: string;
}

function getChannels(t: Translations): Channel[] {
  const c = t.contact;
  const channels: Channel[] = [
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

export function Contact() {
  const { t } = useLang();
  const { show } = useToast();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const channels = getChannels(t);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    const email = PROFILE.contact.email;
    if (!email) return;

    const copyWithExecCommand = () => {
      const area = document.createElement('textarea');
      area.value = email;
      area.setAttribute('readonly', '');
      area.style.position = 'absolute';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try {
        return document.execCommand('copy');
      } finally {
        document.body.removeChild(area);
      }
    };

    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          if (!copyWithExecCommand()) throw new Error('Copy failed');
        }
      } else if (!copyWithExecCommand()) {
        throw new Error('Copy failed');
      }
      setCopied(true);
      show(t.contact.copiedFeedback);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      show(t.contact.copyFailedFeedback);
    }
  }, [show, t.contact.copiedFeedback, t.contact.copyFailedFeedback]);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="reveal-el lg:col-span-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-moss">07</span>
              <span aria-hidden="true" className="h-px w-6 bg-hairlineStrong" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-creamMuted">
                {t.contact.eyebrow}
              </span>
            </div>
            <h2
              id="contact-heading"
              className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-cream sm:text-[36px] lg:text-[42px]"
            >
              <span>
                {t.contact.titleBefore}
                <span className="serif-emphasis font-normal text-straw">{t.contact.titleEmphasis}</span>
                {t.contact.titleAfter}
              </span>
            </h2>
            <p id="contact-description" className="mt-4 max-w-lg text-[15px] leading-[1.68] text-creamSoft sm:text-base">
              {t.contact.description}
            </p>

            <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
              <button
                id="copy-email-btn"
                type="button"
                data-magnetic
                data-ripple="solid"
                onClick={handleCopy}
                className="interactive-press btn-sheen inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-cream px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-95 sm:w-auto"
              >
                <svg
                  id="copy-icon-default"
                  className={copied ? 'hidden h-4 w-4' : 'h-4 w-4'}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <svg
                  id="copy-icon-check"
                  className={copied ? 'h-4 w-4' : 'hidden h-4 w-4'}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span id="copy-email-label">{copied ? t.contact.copiedButton : t.contact.copyEmail}</span>
              </button>
              <span
                id="copy-email-feedback"
                role="status"
                aria-live="polite"
                className={`text-xs font-medium text-moss transition-opacity duration-200 ${
                  copied ? 'block opacity-100' : 'hidden sm:block sm:opacity-0'
                }`}
              >
                {t.contact.copiedFeedback}
              </span>
            </div>
          </div>

          <div className="reveal-el lg:col-span-6" style={{ transitionDelay: '80ms' }}>
            <div className="overflow-hidden rounded-xl border border-hairline bg-surface">
              <div id="contact-links-grid" className="divide-y divide-hairline">
                {channels.map((ch) => (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noopener noreferrer' : undefined}
                    data-ripple
                    className="contact-row spotlight-cell interactive-press group flex min-h-[68px] items-center justify-between gap-3 px-4 py-3.5 sm:min-h-[76px] sm:gap-4 sm:px-6 sm:py-4"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairlineStrong bg-elevated text-moss transition-all duration-200 group-hover:scale-105 group-hover:border-moss/60 group-hover:text-cream">
                        <span className="inline-flex" dangerouslySetInnerHTML={{ __html: ch.icon }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-creamMuted">{ch.label}</p>
                        <p className="mt-0.5 truncate text-[15px] font-medium text-cream transition-transform duration-200 group-hover:translate-x-0.5">
                          {ch.value}
                        </p>
                      </div>
                    </div>
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-creamMuted transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-straw"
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
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
