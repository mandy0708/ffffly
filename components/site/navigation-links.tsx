"use client";

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/sketchbook', label: 'Sketchbook' },
  { href: '/sketchbook?tag=motion&ai=1', label: 'AI' },
  { href: '/about', label: 'About' },
];
function LinkRow({ ai, pathname, onNavigate }: { ai: boolean; pathname: string; onNavigate: () => void }) {
  return <>{links.map(link => {
    const active = link.label === 'AI' ? ai : link.label === 'Sketchbook' ? pathname === '/sketchbook' && !ai : pathname === link.href;
    return <Link key={link.label} href={link.href} data-active={active} aria-current={active ? 'page' : undefined} onClick={onNavigate}>{link.label}</Link>;
  })}</>;
}
function QueryLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const params = useSearchParams();
  return <LinkRow pathname={pathname} ai={pathname === '/sketchbook' && params.get('ai') === '1'} onNavigate={onNavigate} />;
}
export function NavigationLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return <Suspense fallback={<LinkRow pathname={pathname} ai={false} onNavigate={onNavigate} />}><QueryLinks onNavigate={onNavigate} /></Suspense>;
}
