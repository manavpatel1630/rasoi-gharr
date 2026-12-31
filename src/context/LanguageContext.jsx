import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_TRANSLATIONS, LANGUAGES, getTranslation } from '../data/translations';

const STORAGE_KEY_LANG = 'rasoi_ghar_lang';
const STORAGE_KEY_DICT = 'rasoi_ghar_translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      return LANGUAGES.some((l) => l.code === saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [dictionary, setDictionary] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DICT);
      return saved ? JSON.parse(saved) : INITIAL_TRANSLATIONS;
    } catch {
      return INITIAL_TRANSLATIONS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DICT, JSON.stringify(dictionary));
    } catch {
      // ignore storage errors
    }
  }, [dictionary]);

  const setLang = useCallback((code) => {
    if (LANGUAGES.some((l) => l.code === code)) {
      setLangState(code);
    }
  }, []);

  const t = useCallback(
    (path, fallback = '') => getTranslation(dictionary, lang, path, fallback),
    [dictionary, lang]
  );

  const updateTranslation = useCallback((locale, path, value) => {
    setDictionary((prev) => {
      const next = structuredClone(prev);
      const keys = path.split('.');
      if (!next[locale]) next[locale] = {};
      let target = next[locale];
      for (let i = 0; i < keys.length - 1; i++) {
        if (!target[keys[i]]) target[keys[i]] = {};
        target = target[keys[i]];
      }
      target[keys[keys.length - 1]] = value;
      return next;
    });
  }, []);

  const resetTranslations = useCallback(() => {
    setDictionary(INITIAL_TRANSLATIONS);
  }, []);

  const currentLanguage = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        languages: LANGUAGES,
        currentLanguage,
        t,
        dictionary,
        updateTranslation,
        resetTranslations,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
