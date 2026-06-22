/**
 * Site-wide config (routes + non-translatable contact data).
 * Translatable labels live in src/i18n/content.ts.
 */

export const site = {
  name: 'UyquLab',
  domain: 'uyqulab.uz',
  telegram: 'https://t.me/uyqulab',
  telegramBot: 'https://t.me/uyqulab_bot',
  phone: '+998 (77) 103 38 83',
  partnersEmail: 'partners@uyqulab.uz',
} as const

// key → label in content.nav; `to` is the route.
export const navRoutes = [
  { key: 'about', to: '/biz-haqimizda' },
  { key: 'blog', to: '/blog' },
  { key: 'contact', to: '/boglanish' },
] as const

// Aligned by index with content.footer.pages.
export const footerRoutes = [
  '/#xizmatlar',
  '/#narxlar',
  '/#shifokorlar',
  '/blog',
  '/#faq',
] as const
