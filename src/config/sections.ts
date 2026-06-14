/**
 * Sidebar scroll-spy section ids (order = display order).
 * Labels/titles live in src/i18n/content.ts (keyed by id);
 * content components are wired in src/components/home/sections/index.tsx.
 */
export const sectionIds = [
  'xizmatlar',
  'qanday-ishlaydi',
  'afzalliklar',
  'narxlar',
  'shifokorlar',
  'faq',
] as const

export type SectionId = (typeof sectionIds)[number]
