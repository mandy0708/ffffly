import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { isIP } from 'node:net';
import { LOCALE_COOKIE, resolveLocale } from './locale';

// Only Nginx's overwritten X-Real-IP is trusted on ECS. Country lookup is
// server-side, bounded, and cached; no browser geolocation permission needed.
const countries = new Map<string, { country: string | null; expires: number }>();
async function lookupCountry(ip: string | null): Promise<string | null> {
  if (!ip || !isIP(ip) || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.|::1$|f[cd]|fe80:)/i.test(ip)) return null;
  const previous = countries.get(ip);
  if (previous && previous.expires > Date.now()) return previous.country;
  let country: string | null = null;
  try {
    const response = await fetch(`https://api.country.is/${encodeURIComponent(ip)}`, { signal: AbortSignal.timeout(1200), cache: 'no-store' });
    if (response.ok) {
      const data = await response.json();
      if (typeof data.country === 'string' && /^[A-Z]{2}$/.test(data.country)) country = data.country;
    }
  } catch { /* Browser language remains available if the lookup fails. */ }
  if (countries.size >= 2000) countries.delete(countries.keys().next().value!);
  countries.set(ip, { country, expires: Date.now() + (country ? 86400000 : 60000) });
  return country;
}
export const getLocale = cache(async () => {
  const [jar, requestHeaders] = await Promise.all([cookies(), headers()]);
  const choice = jar.get(LOCALE_COOKIE)?.value;
  if (choice === 'en' || choice === 'zh') return choice;
  const country = await lookupCountry(requestHeaders.get('x-real-ip'));
  return resolveLocale(choice, country, requestHeaders.get('accept-language'));
});
