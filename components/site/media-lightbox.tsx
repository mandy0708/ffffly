"use client";
import { useLanguage } from "@/components/i18n/language-provider";

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { SketchbookMedia } from '@/lib/sketchbook-media';

export function MediaLightbox({ item, onClose }: { item: SketchbookMedia; onClose: () => void }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; active?.focus({ preventScroll: true }); };
  }, []);
  return <dialog className="media-lightbox" ref={dialog} aria-label={item.alt} onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button className="media-lightbox-close" type="button" onClick={onClose} aria-label={t("关闭预览")}><X size={22} /></button>
    <div className="media-lightbox-content">
      <video src={item.src} poster={item.poster} autoPlay controls playsInline aria-label={item.alt} />
      <p>{item.alt}</p>
    </div>
  </dialog>;
}
