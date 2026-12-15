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
