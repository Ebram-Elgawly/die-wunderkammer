// @ts-check
import { defineConfig } from 'astro/config';

// Phase 0: static multi-page foundation.
// No production `site` URL is configured yet: domain/hosting ownership and the
// final canonical domain still require owner confirmation (see ROADMAP.md).
// Until then every page defaults to noindex via BaseLayout.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
