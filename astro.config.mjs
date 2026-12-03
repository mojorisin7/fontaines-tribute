import { defineConfig } from 'astro/config';

export default defineConfig({
  // The live address: used for canonical links, the sitemap and link previews.
  site: 'https://fontainestributeband.com',
  vite: {
    // Pre-bundle Leaflet at startup so the dev server doesn't serve a stale copy
    // after re-optimising dependencies (the map goes blank when that happens).
    optimizeDeps: { include: ['leaflet'] },
  },
});
