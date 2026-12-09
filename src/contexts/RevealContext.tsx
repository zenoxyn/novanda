import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from 'react';
import type { ReactNode } from 'react';
import { prefersReducedMotion } from '../lib/utils';

interface RevealContextType {
  observe: (container: HTMLElement | null) => void;
}

const RevealContext = createContext<RevealContextType | undefined>(undefined);

const REVEAL_SELECTOR = '.reveal-el';

export function RevealProvider({ children }: { children: ReactNode }) {
  const ioRef = useRef<IntersectionObserver | null>(null);
  const seenRef = useRef<WeakSet<Element>>(new WeakSet());

  const getObserver = useCallback((): IntersectionObserver | null => {
    if (ioRef.current) return ioRef.current;
    if (typeof window === 'undefined') return null;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      return null;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    );
    ioRef.current = io;
    return io;
  }, []);

  const attach = useCallback(
    (el: Element) => {
      if (seenRef.current.has(el)) return;
      const io = getObserver();
      if (!io) {
        el.classList.add('is-visible');
        seenRef.current.add(el);
        return;
      }
      seenRef.current.add(el);
      io.observe(el);
    },
    [getObserver]
  );

  const observe = useCallback(
    (container: HTMLElement | null) => {
      if (!container) return;
      if (container.matches(REVEAL_SELECTOR)) attach(container);
      container
        .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
        .forEach((el) => attach(el));
    },
    [attach]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Reduced motion (or no IntersectionObserver): reveal everything at once.
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      document
        .querySelectorAll(REVEAL_SELECTOR)
        .forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Initial sweep: catch every reveal element already in the DOM, no matter
    // which section container it lives in.
    document
      .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      .forEach((el) => attach(el));

    // Catch reveal elements added later (archive expansion, curation state,
    // language/theme re-renders, etc.).
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const el = node as HTMLElement;
          if (el.matches(REVEAL_SELECTOR)) attach(el);
          el.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((child) =>
            attach(child)
          );
        });
      }
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      ioRef.current?.disconnect();
      ioRef.current = null;
      seenRef.current = new WeakSet();
    };
  }, [attach]);

  return (
    <RevealContext.Provider value={{ observe }}>
      {children}
    </RevealContext.Provider>
  );
}

export function useReveal() {
  const ctx = useContext(RevealContext);
  if (!ctx) throw new Error('useReveal must be used within RevealProvider');
  return ctx;
}
