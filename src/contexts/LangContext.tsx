import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { Language, Translations } from '../types';
import { TRANSLATIONS } from '../translations';

const STORAGE_KEY = 'portfolio-language';

interface LangContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch (_) {}
    return 'en';
  });

  const setLang = (next: Language) => {
    if (next !== 'en' && next !== 'id') return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {}
  };

  const t = useMemo<Translations>(() => TRANSLATIONS[lang], [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.seo.description);
  }, [lang, t]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
