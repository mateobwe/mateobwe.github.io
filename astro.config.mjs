// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Published locales. To publish Japanese later: add 'ja' here AND in
// src/i18n/index.ts (PUBLISHED_LOCALES), then fill src/i18n/ja.json.
const locales = ['en', 'fr'];

export default defineConfig({
  site: 'https://mateobwe.github.io',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      filter: (page) => !page.includes('/404'),
      // Static page served from public/, invisible to Astro's router.
      customPages: ['https://mateobwe.github.io/bubblehunt/'],
    }),
  ],
  build: { inlineStylesheets: 'always' }, // CSS is tiny: inline it, no render-blocking request
});
