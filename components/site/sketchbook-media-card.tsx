"use client";
import { useLanguage } from "@/components/i18n/language-provider";

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import type { SketchbookMedia } from '@/lib/sketchbook-media';

function LoopPreview({ item }: { item: SketchbookMedia }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !reduced.matches) video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; update(); }, { threshold: .15 });
    observer.observe(video);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); reduced.removeEventListener('change', update); video.pause(); };
  }, []);
  return <video ref={ref} src={item.src} poster={item.poster} muted loop playsInline preload="none" aria-label={item.alt} />;
}

export function SketchbookMediaCard({ item, onOpen, motion = false, eager = false }: { item: SketchbookMedia; onOpen: () => void; motion?: boolean; eager?: boolean }) {
  const { t } = useLanguage();
  const content = <>
    {item.kind === 'loop' ? <LoopPreview item={item} /> : <Image src={item.poster || item.src} alt={item.alt} fill sizes={motion ? '(max-width: 720px) 100vw, 720px' : '(max-width: 720px) 50vw, (max-width: 1080px) 33vw, 350px'} quality={85} loading={eager ? "eager" : "lazy"} />}
    {item.kind === 'video' && <span className="sketchbook-status">{t("创作中")}</span>}
    {item.kind === 'video' && <span className="sketchbook-play" aria-hidden="true"><Play size={26} fill="currentColor" /></span>}
    {motion && item.kind === 'video' && <span className="sketchbook-duration">{Math.floor((item.duration || 0) / 60)}:{String(Math.floor((item.duration || 0) % 60)).padStart(2,'0')}</span>}
  </>;
  const className = `sketchbook-media-button${motion ? ' is-motion' : ''}`;
  if (item.kind !== 'video') return <div className={className}>{content}</div>;
  return <button type="button" className={className} onClick={onOpen} aria-label={`${t("播放视频")}: ${item.alt}`}>{content}</button>;
}
