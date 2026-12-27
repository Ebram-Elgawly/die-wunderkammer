// @ts-check
import { defineConfig } from 'astro/config';

// Phase 0: static multi-page foundation.
// No production `site` URL is configured yet: domain/hosting ownership and the
// final canonical domain still require owner confirmation (see ROADMAP.md).
// Until then every page defaults to noindex via BaseLayout.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  // Security hardening: never inline stylesheets or bundled assets,
  // so the CSP in public/_headers needs no 'unsafe-inline'.
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  vite: { build: { assetsInlineLimit: 0 } },
});
