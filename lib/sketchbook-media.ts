import media from './sketchbook-media.json';

export type SketchbookForm = 'graphic' | 'motion';
export type SketchbookMedia = {
  id: string;
  form: SketchbookForm;
  withAI: boolean;
  kind: 'image' | 'loop' | 'video';
  src: string;
  poster?: string;
  alt: string;
  width: number;
  height: number;
  duration?: number;
};

export const sketchbookMedia = media as SketchbookMedia[];
// Desktop row height; items shrink only if wider than the available container.
export const MOTION_ROW_HEIGHT = 400;

// Preserve source order. Mixed swaps only its fourth opening image so the
// first screen differs slightly from With AI without promoting older work.
const MIXED_OPENING_IMAGE = 'graphic-af7f9d04abf4';
export function orderGraphicMedia(items: SketchbookMedia[], withAI: boolean) {
  if (withAI) return items;
  const featured = items.find(item => item.id === MIXED_OPENING_IMAGE);
  if (!featured) return items;
  const ordered = items.filter(item => item.id !== MIXED_OPENING_IMAGE);
  ordered.splice(3, 0, featured);
  return ordered;
}
