// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Saytning to'liq manzili. Keyin o'z domeningizga o'tsangiz, faqat shu qatorni
// (yoki Cloudflare'dagi SITE_URL o'zgaruvchisini) yangilaysiz.
const SITE_URL = process.env.SITE_URL ?? 'https://sunnatillo.sunnatillo19912006.workers.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uz'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', uz: 'uz-UZ' } },
    }),
  ],
});
