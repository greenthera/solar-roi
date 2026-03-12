import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations, type Lang, type Translations } from './translations';

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const STORAGE_KEY = 'solar_roi_lang';

const I18nContext = createContext<I18nContextType | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
    return stored && translations[stored] ? stored : 'en';
  });

  const setLang = (nextLang: Lang) => {
    localStorage.setItem(STORAGE_KEY, nextLang);
    setLangState(nextLang);
    document.documentElement.dir = translations[nextLang].dir;
    document.documentElement.lang = translations[nextLang].locale.split('-')[0];
  };

  useEffect(() => {
    document.documentElement.dir = translations[lang].dir;
    document.documentElement.lang = translations[lang].locale.split('-')[0];
  }, [lang]);

  const value = useMemo<I18nContextType>(() => ({
    lang,
    setLang,
    t: translations[lang],
  }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useTranslation(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used inside I18nProvider');
  }
  return context;
}
