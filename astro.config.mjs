import { defineConfig } from 'astro/config';

// Static output (the default). Trailing slashes everywhere, so relative links resolve the same way.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  // A real stylesheet file, as on a larger site (Astro inlines small ones by default).
  build: { inlineStylesheets: 'never' },
});
