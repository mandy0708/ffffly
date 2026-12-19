'use client';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { LOCALE_COOKIE, type Locale } from '@/lib/i18n/locale';
import { useLanguage } from './language-provider';
export function LanguageSwitch() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  function change(next: Locale) {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    startTransition(() => router.refresh());
  }
  const label = locale === 'zh' ? 'Switch to English' : '切换为中文（中英混合）';
  return <button className="language-switch" type="button" aria-label={label} title={label} aria-busy={pending} disabled={pending} onClick={() => change(locale === 'zh' ? 'en' : 'zh')}>
    <span lang={locale === 'zh' ? 'zh-CN' : 'en'}>{locale === 'zh' ? '中' : 'EN'}</span>
  </button>;
}
