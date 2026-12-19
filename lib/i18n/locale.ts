export type Locale = 'zh' | 'en';
export const LOCALE_COOKIE = 'site-language';
export function browserLocale(header: string | null): Locale {
  const languages = (header || '').split(',').map((part, index) => {
    const [language, ...parameters] = part.trim().split(';');
    const quality = parameters.find(value => value.trim().startsWith('q='));
    return { language: language.toLowerCase(), quality: quality ? Number(quality.trim().slice(2)) : 1, index };
  }).filter(item => Number.isFinite(item.quality) && item.quality > 0)
    .sort((a,b) => b.quality - a.quality || a.index - b.index);
  for (const { language } of languages) {
    if (/^zh(?:-|$)/.test(language)) return 'zh';
    if (/^en(?:-|$)/.test(language)) return 'en';
  }
  return 'en';
}
export function resolveLocale(choice: string | undefined, country: string | null, acceptLanguage: string | null): Locale {
  if (choice === 'en' || choice === 'zh') return choice;
  if (country && /^[A-Z]{2}$/.test(country)) return ['CN', 'HK', 'TW'].includes(country) ? 'zh' : 'en';
  return browserLocale(acceptLanguage);
}
