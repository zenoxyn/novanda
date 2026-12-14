import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { Theme } from '../types';

const THEME_STORAGE_KEY = 'portfolio-theme';

interface ThemeContextType {
  theme: Theme;
  isLight: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) {}
  return document.documentElement.getAttribute('data-theme') === 'light'
    ? 'light'
    : 'dark';
}

function applyThemeDom(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);

  const metaTheme = document.getElementById('theme-color-meta');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#F4F1E8' : '#0B0E0C');
  }

  const favicon = document.getElementById('site-favicon');
  if (favicon) {
    // Swap between real SVG files (cream-on-obsidian for light theme,
    // obsidian-on-cream for dark) instead of a data URI Google can't crawl.
    favicon.setAttribute(
      'href',
      theme === 'light' ? '/favicon-inverse.svg' : '/favicon.svg'
    );
  }

  const redraw = window.__redrawBgTerrain;
  if (typeof redraw === 'function') redraw();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyThemeDom(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, isLight: theme === 'light', toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
