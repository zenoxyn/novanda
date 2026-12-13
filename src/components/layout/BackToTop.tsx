import { useLang } from '../../contexts/LangContext';
import { prefersReducedMotion } from '../../lib/utils';

interface BackToTopProps {
  visible: boolean;
}

export function BackToTop({ visible }: BackToTopProps) {
  const { t } = useLang();

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      id="back-to-top"
      type="button"
      data-magnetic
      data-ripple
      aria-label={t.footer.backToTop}
      inert={!visible}
      onClick={handleClick}
      className={`interactive-press fixed right-4 bottom-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairlineStrong bg-surface text-cream shadow-lg transition-[opacity,transform,background-color,border-color] duration-300 hover:border-moss/70 hover:bg-elevated sm:right-5 sm:bottom-5 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </button>
  );
}
