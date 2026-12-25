#!/usr/bin/env node
/**
 * Mirrors Next.js hasNecessaryDependencies checks (verify-typescript-setup).
 * Fails fast in CI before next build when pnpm layout hides packages from resolve-from.
 */
import { existsSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const baseDir = process.cwd();

const required = [
  { pkg: 'typescript', file: 'typescript/lib/typescript.js' },
  { pkg: '@types/react', file: '@types/react/index.d.ts' },
  { pkg: '@types/node', file: '@types/node/index.d.ts' },
  { pkg: '@tailwindcss/postcss', file: '@tailwindcss/postcss/package.json' },
];

function resolveFrom(fromDir, moduleId) {
  const paths = require('module')._nodeModulePaths(fromDir);
  for (const dir of paths) {
    const candidate = join(dir, moduleId);
    if (existsSync(candidate)) {
      return realpathSync(candidate);
    }
  }
  throw new Error(`Cannot resolve "${moduleId}" from ${fromDir}`);
}

const missing = [];

for (const entry of required) {
  try {
    const pkgJson = resolveFrom(baseDir, `${entry.pkg}/package.json`);
    const pkgDir = dirname(pkgJson);
    const rel = entry.file.startsWith(`${entry.pkg}/`)
      ? entry.file.slice(entry.pkg.length + 1)
      : entry.file;
    const filePath = join(pkgDir, rel);
    if (!existsSync(filePath)) {
      missing.push(`${entry.file} (missing file under ${entry.pkg})`);
    }
  } catch {
    missing.push(entry.pkg);
  }
}

if (missing.length > 0) {
  console.error('Next.js build prerequisites missing (pnpm hoisting / devDependencies):');
  for (const pkg of missing) {
    console.error(`  - ${pkg}`);
  }
  process.exit(1);
}

console.log('Next.js build prerequisites OK');
