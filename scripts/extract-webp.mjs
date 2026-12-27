#!/usr/bin/env node
/*
 * Launch step: extract the embedded WebP files from their SVG
 * containers (public/images/**\/*.svg, data:image/webp;base64) into
 * real .webp files and rewrite references in src/.
 *
 * Why not already done? The GitHub connector used for this project
 * transfers UTF-8 text only and would corrupt binary files, so the
 * WebP payloads travel inside SVG containers. Run this locally with
 * normal Git access before the commercial launch, after image rights
 * are clarified (docs/IMAGE-CREDITS.md).
 *
 * Usage:
 *   node scripts/extract-webp.mjs          # dry run, prints savings
 *   node scripts/extract-webp.mjs --write  # extract + rewrite refs
 * After --write: delete the .svg containers, run npm run build,
 * visually check every page, and update docs/IMAGE-CREDITS.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = process.argv.includes('--write');

function walk(dir, ext, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, ext, out);
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

const svgs = walk(path.join(root, 'public', 'images'), '.svg');
let svgBytes = 0;
let webpBytes = 0;
const renames = [];

for (const svgPath of svgs) {
  const svg = fs.readFileSync(svgPath, 'utf8');
  const match = svg.match(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/);
  if (!match) {
    console.warn(`skip (no embedded WebP): ${path.relative(root, svgPath)}`);
    continue;
  }
  const webp = Buffer.from(match[1], 'base64');
  if (webp.subarray(0, 4).toString() !== 'RIFF' || webp.subarray(8, 12).toString() !== 'WEBP') {
    throw new Error(`embedded payload is not WebP: ${svgPath}`);
  }
  const webpPath = svgPath.replace(/\.svg$/, '.webp');
  svgBytes += Buffer.byteLength(svg);
  webpBytes += webp.length;
  renames.push([
    '/' + path.relative(path.join(root, 'public'), svgPath).split(path.sep).join('/'),
    '/' + path.relative(path.join(root, 'public'), webpPath).split(path.sep).join('/'),
  ]);
  if (write) fs.writeFileSync(webpPath, webp);
  console.log(
    `${path.relative(root, svgPath)}  ${Buffer.byteLength(svg)} -> ${webp.length} bytes`,
  );
}

console.log(
  `\n${renames.length} images: ${(svgBytes / 1024).toFixed(0)} KiB (SVG containers) -> ` +
    `${(webpBytes / 1024).toFixed(0)} KiB (WebP), saving ` +
    `${(((svgBytes - webpBytes) / svgBytes) * 100).toFixed(1)} %.`,
);

if (!write) {
  console.log('Dry run only. Re-run with --write to extract and rewrite src/ references.');
  process.exit(0);
}

let rewritten = 0;
for (const file of walk(path.join(root, 'src'), '')) {
  if (!/\.(astro|ts|css|md)$/.test(file)) continue;
  let text = fs.readFileSync(file, 'utf8');
  const before = text;
  for (const [from, to] of renames) text = text.split(from).join(to);
  if (text !== before) {
    fs.writeFileSync(file, text);
    rewritten += 1;
    console.log(`references updated: ${path.relative(root, file)}`);
  }
}
console.log(
  `\nDone. ${rewritten} source files updated. Now delete the .svg containers, ` +
    'run npm run check && npm run build, and visually verify all pages.',
);
