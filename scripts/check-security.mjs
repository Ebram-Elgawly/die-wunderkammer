#!/usr/bin/env node
/**
 * Static security gate for the production build (run after `npm run build`).
 * Fails if the CSP regresses to unsafe-inline/unsafe-eval, if inline
 * scripts/styles reappear beyond the single hashed boot script, if external
 * resources are referenced, or if internal files leak into dist/.
 */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const failures = [];
const fail = (msg) => failures.push(msg);

const headers = readFileSync(join(root, 'public/_headers'), 'utf8');
for (const required of [
  'Strict-Transport-Security:',
  'X-Content-Type-Options: nosniff',
  'Referrer-Policy:',
  'Permissions-Policy:',
  'Cross-Origin-Opener-Policy: same-origin',
  'Cross-Origin-Resource-Policy: same-origin',
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  'X-Robots-Tag: noindex, nofollow',
]) {
  if (!headers.includes(required)) fail(`public/_headers missing: ${required}`);
}
for (const banned of ["'unsafe-inline'", "'unsafe-eval'", 'data:', '*']) {
  const csp = headers.split('\n').find((l) => l.includes('Content-Security-Policy:')) ?? '';
  if (csp.includes(banned)) fail(`CSP must not contain ${banned}`);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const files = walk(dist);
for (const file of files) {
  const rel = relative(dist, file);
  if (/(^|\/)(\.env|ROADMAP\.md|package(-lock)?\.json|wrangler\.jsonc)$/.test(rel) || rel.endsWith('.map') || rel.startsWith('docs/')) {
    fail(`internal file leaked into dist: ${rel}`);
  }
}

const htmlFiles = files.filter((f) => f.endsWith('.html'));
if (htmlFiles.length === 0) fail('no HTML files in dist — run npm run build first');
for (const file of htmlFiles) {
  const rel = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  if (!html.includes('content="noindex, nofollow"')) fail(`${rel}: missing noindex meta`);
  if (/<style[\s>]/.test(html)) fail(`${rel}: inline <style> found (CSP style-src would block it)`);
  if (/\sstyle=/.test(html)) fail(`${rel}: inline style attribute found`);
  for (const match of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    const hash = 'sha256-' + createHash('sha256').update(match[1]).digest('base64');
    if (!headers.includes(`'${hash}'`)) {
      fail(`${rel}: inline script not covered by CSP hash (${hash}) — externalize it or update public/_headers deliberately`);
    }
  }
  for (const match of html.matchAll(/(?:src=|<link[^>]*href=)"(https?:)?\/\/([^"/]+)/g)) {
    fail(`${rel}: external resource reference to ${match[2]} (only user-clicked links may leave the origin)`);
  }
}

if (failures.length) {
  console.error(`security:check FAILED (${failures.length}):\n- ` + failures.join('\n- '));
  process.exit(1);
}
console.log(`security:check OK — ${htmlFiles.length} HTML pages, CSP strict, no leaks, noindex intact.`);
