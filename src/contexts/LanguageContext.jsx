import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../i18n/translations.js';

const STORAGE_KEY = 'vitaaura-lang';

/** @typedef {'en' | 'hi' | 'mr'} Locale */

const LanguageContext = createContext(null);

function normalizeLocale(raw) {
  if (raw === 'hi' || raw === 'mr' || raw === 'en') return raw;
  return 'en';
}

/** Replace {var} placeholders */
function interpolate(template, vars) {
  if (!vars || typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : `{${k}}`);
}

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(() => {
    try {
      return normalizeLocale(localStorage.getItem(STORAGE_KEY));
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = locale === 'en' ? 'en' : locale === 'hi' ? 'hi' : 'mr';
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback((next) => {
    setLocaleState(normalizeLocale(next));
  }, []);

  const t = useCallback(
    (key, vars) => {
      const table = translations[locale];
      const fallback = translations.en;
      let raw =
        table && table[key] !== undefined ? table[key] : fallback[key] !== undefined ? fallback[key] : key;
      return interpolate(raw, vars);
    },
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
