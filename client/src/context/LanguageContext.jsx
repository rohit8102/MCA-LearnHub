import { createContext, useContext, useEffect, useState } from 'react';
import { getStorageItem, setStorageItem } from '../utils/storage';

const LanguageContext = createContext(null);
const LANG_STORAGE_KEY = 'mca_learnhub_lang';

/**
 * Bilingual English / Hindi foundation provider.
 * Switching language updates UI labels immediately without losing the current route.
 */
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = getStorageItem(LANG_STORAGE_KEY, 'en');
    return saved === 'hi' ? 'hi' : 'en';
  });

  useEffect(() => {
    document.documentElement.setAttribute('lang', language);
    setStorageItem(LANG_STORAGE_KEY, language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  /** Helper to pick text for the active language */
  const t = (enText, hiText) => (language === 'hi' ? hiText : enText);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
}
