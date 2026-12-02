import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { translations, type Language, type SiteDictionary } from './translations';

const STORAGE_KEY = 'amir-portfolio-lang';

interface LanguageContextValue {
  lang: Language;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: SiteDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  dir: 'ltr',
  isRtl: false,
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
});

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang === 'fa' || urlLang === 'en') {
    return urlLang;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'fa' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframe contexts
  }

  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const dir: 'ltr' | 'rtl' = lang === 'fa' ? 'rtl' : 'ltr';
  const t = translations[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = t.meta.title;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = t.meta.description;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }

    // Re-measure GSAP ScrollTrigger positions after font/direction layout changes
    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(refreshId);
  }, [lang, dir, t.meta.title, t.meta.description]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'en' ? 'fa' : 'en'));
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      isRtl: lang === 'fa',
      setLang,
      toggleLang,
      t,
    }),
    [lang, dir, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
