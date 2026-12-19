"use client";
import { useLanguage } from "@/components/i18n/language-provider";

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { FilterPills } from './filter-pills';
import { AIFilterSwitch } from './ai-filter-switch';
import { BrowseHeading } from './browse-heading';
import { SketchbookMasonry } from './sketchbook-masonry';
import { SketchbookMediaCard } from './sketchbook-media-card';
import { MediaLightbox } from './media-lightbox';
import { MOTION_ROW_HEIGHT, orderGraphicMedia, type SketchbookMedia } from '@/lib/sketchbook-media';
import type { CSSProperties } from 'react';

const FORMS = [{ value: 'graphic', label: 'Graphic' }, { value: 'motion', label: 'Motion & Video' }] as const;
const SUBTITLES = {
  'graphic-all': '记录创作过程中的视觉碎片、想法与实验',
  'motion-all': '让画面动起来：动态设计与视频的探索',
  'graphic-ai': '用 AI 记录创作过程中的视觉碎片、想法与实验',
  'motion-ai': '用 AI 让画面动起来：动态与视频的探索',
};

export function SketchbookBrowser({ items }: { items: SketchbookMedia[] }) {
  const { t } = useLanguage();
  const params = useSearchParams();
  const form = params.get('tag') === 'motion' ? 'motion' : 'graphic';
  const ai = params.get('ai') === '1' ? 'ai' : 'all';
  const [selected, setSelected] = useState<SketchbookMedia | null>(null);
  const filtered = items.filter(item => item.form === form && (ai === 'all' || item.withAI));
  const graphicItems = form === 'graphic' ? orderGraphicMedia(filtered, ai === 'ai') : [];
  function openVideo(item: SketchbookMedia) { if (item.kind === 'video') setSelected(item); }
  function select(key: 'tag' | 'ai', value: string) {
    const url = new URL(window.location.href);
    if ((key === 'tag' && value === 'graphic') || (key === 'ai' && value === 'all')) url.searchParams.delete(key);
    else url.searchParams.set(key, key === 'ai' ? '1' : value);
    window.history.pushState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }
  return <>
    <BrowseHeading title="Visual Sketchbook" subtitle={t(SUBTITLES[`${form}-${ai}`])} />
    <div className="browse-filters sketchbook-filters">
      <FilterPills options={FORMS} value={form} onChange={value => select('tag', value)} label={t("作品形式")} />
      <AIFilterSwitch active={ai === 'ai'} onChange={active => select('ai', active ? 'ai' : 'all')} />
    </div>
    <div className="sketchbook-results">
      {filtered.length === 0 ? <p className="sketchbook-empty" role="status">{t("这个分类的作品正在整理中。")}</p>
        : form === 'graphic' ? <SketchbookMasonry images={graphicItems} onOpen={openVideo} />
        : <div className="sketchbook-motion-grid" style={{ '--motion-row-height': `${MOTION_ROW_HEIGHT}px` } as CSSProperties}>
          {filtered.map(item => <div className="sketchbook-motion-item" key={item.id} style={{ '--media-ratio': item.width / item.height } as CSSProperties}>
            <SketchbookMediaCard item={item} motion onOpen={() => openVideo(item)} />
          </div>)}
        </div>}
    </div>
    {selected && <MediaLightbox item={selected} onClose={() => setSelected(null)} />}
  </>;
}
