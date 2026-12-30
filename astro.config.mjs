import { defineConfig } from 'astro/config';
import { SITE_BASE, SITE_ORIGIN } from './site.config.mjs';

// Deployed as a GitHub Pages project site at:
//   https://kehaichen.github.io/personal-website/
// `base` is applied to every internal link/asset through src/data/site.ts.
export default defineConfig({
  site: SITE_ORIGIN,
  base: SITE_BASE,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
