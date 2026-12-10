import { createContext, useContext } from 'react';

export const LangContext = createContext('kh');
export const useLang = () => useContext(LangContext);
// Pick the text for the active language from { kh, en }
export const useT = () => {
  const lang = useLang();
  return (obj) => (obj && (obj[lang] || obj.kh)) || '';
};
