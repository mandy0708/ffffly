"use client";

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { SketchbookMedia } from '@/lib/sketchbook-media';

export function MediaLightbox({ item, onClose }: { item: SketchbookMedia; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; active?.focus(); };
  }, []);
  return <dialog className="media-lightbox" ref={dialog} aria-label={item.alt} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button className="media-lightbox-close" type="button" onClick={onClose} aria-label="关闭预览"><X size={22} /></button>
    <div className="media-lightbox-content">
      {item.kind === 'image'
        ? <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="95vw" quality={85} />
        : <video src={item.src} poster={item.poster} autoPlay controls playsInline loop={item.kind === 'loop'} muted={item.kind === 'loop'} aria-label={item.alt} />}
      <p>{item.alt}{item.withAI && <span className="media-ai-caption">With AI</span>}</p>
    </div>
  </dialog>;
}
