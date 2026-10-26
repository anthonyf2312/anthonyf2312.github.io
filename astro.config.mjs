import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anthonyf2312.github.io',
  devToolbar: { enabled: false },
  // Patchr's pages moved to mrlush.tech/patchr; the old addresses send visitors there.
  redirects: {
    '/patchr': 'https://mrlush.tech/patchr/',
    '/patchr/privacy': 'https://mrlush.tech/patchr/privacy/',
    '/patchr/terms': 'https://mrlush.tech/patchr/terms/',
  },
  // A preview tool can assign a free port through PORT; a plain `npm run dev` keeps Astro's 4321.
  server: { port: Number(process.env.PORT) || 4321 },
});
