'use client';
import { createContext, useContext } from 'react';
import type { Locale } from '@/lib/i18n/locale';
import { translate } from '@/lib/i18n/messages';
const LanguageContext = createContext<Locale>('zh');
export function LanguageProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LanguageContext.Provider value={locale}>{children}</LanguageContext.Provider>;
}
export function useLanguage() {
  const locale = useContext(LanguageContext);
  return { locale, t: (text: string) => translate(text, locale) };
}
