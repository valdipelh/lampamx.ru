import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lampamx.ru',
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'ru',
        locales: {
          ru: 'ru',
          ua: 'ua', 
          kz: 'kz',
          uz: 'uz'
        }
      }
    })
  ],
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'ua', 'kz', 'uz'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});