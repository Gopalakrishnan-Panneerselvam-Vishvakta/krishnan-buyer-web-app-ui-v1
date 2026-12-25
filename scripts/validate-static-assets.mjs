#!/usr/bin/env node
/**
 * Validates CDN-first static asset policy for buyer-web-app-ui-v1.
 * - No image files under src/
 * - No import/require of image extensions in source
 * - No next/image usage (use MediaImage + public/assets or CDN URLs)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const publicAssets = path.join(root, 'public', 'assets');
const IMAGE_EXT = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico']);
const SOURCE_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css']);

let failed = false;

function fail(message) {
  console.error(`FAIL: ${message}`);
  failed = true;
}

function ok(message) {
  console.log(`OK:   ${message}`);
}

function walk(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, out);
    else if (predicate(full)) out.push(full);
  }
  return out;
}

const imagesInSrc = walk(srcDir, (file) => IMAGE_EXT.has(path.extname(file).toLowerCase()));
if (imagesInSrc.length) {
  fail(`Image files found under src/:\n${imagesInSrc.map((f) => `  ${path.relative(root, f)}`).join('\n')}`);
} else {
  ok('No image files under src/');
}

const importRe =
  /(?:from\s+|require\s*\(\s*)['"][^'"]+\.(?:svg|png|jpg|jpeg|webp|gif|ico)['"]/g;
const nextImageRe = /from\s+['"]next\/image['"]/;
const importHits = [];
const nextImageHits = [];

for (const file of walk(srcDir, (f) => SOURCE_EXT.has(path.extname(f).toLowerCase()))) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  for (const match of text.matchAll(importRe)) {
    importHits.push(`  ${rel}: ${match[0]}`);
  }
  if (nextImageRe.test(text)) {
    nextImageHits.push(`  ${rel}`);
  }
}

if (importHits.length) {
  fail(`Bundled image imports found:\n${importHits.join('\n')}`);
} else {
  ok('No bundled image imports in src/');
}

if (nextImageHits.length) {
  fail(`next/image usage found (use MediaImage):\n${nextImageHits.join('\n')}`);
} else {
  ok('No next/image imports — MediaImage / CDN URLs only');
}

if (fs.existsSync(publicAssets)) {
  ok('public/assets/ exists (CDN mirror root)');
} else {
  fail('public/assets/ missing');
}

if (failed) {
  console.error('\nStatic asset validation failed.');
  process.exit(1);
}

console.log('\nStatic asset validation passed.');
