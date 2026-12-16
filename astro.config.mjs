import { defineConfig } from 'astro/config';

// The first release is a root-hosted static site. When a GitHub account and a
// repository are ready, set `site` (and `base` if it is a project site) here.
export default defineConfig({
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
