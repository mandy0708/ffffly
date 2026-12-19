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
  return <div className="language-switch" role="group" aria-label="Language / 语言" aria-busy={pending}>
    <button type="button" lang="zh-CN" aria-label="中文（中英混合）" aria-pressed={locale === 'zh'} disabled={pending} onClick={() => change('zh')}>中</button>
    <span aria-hidden="true">/</span>
    <button type="button" lang="en" aria-label="English" aria-pressed={locale === 'en'} disabled={pending} onClick={() => change('en')}>EN</button>
  </div>;
}
