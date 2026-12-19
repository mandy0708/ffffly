import type { WorkProjectDetail } from '@/lib/work-projects';
import type { Locale } from './locale';
import { projectEnglish } from './projects.en';
export function localizeProject(project: WorkProjectDetail, locale: Locale): WorkProjectDetail {
  return locale === 'en' ? { ...project, ...projectEnglish[project.slug] } : project;
}
