/**
 * Secondary nav department icons — locked design (gray circle + themed glyph).
 * Output: public/assets/icons/department-nav/{l1Code}.svg
 * Run: node scripts/generate-department-nav-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'public', 'assets', 'icons', 'department-nav');

/** Palette lock — themes/registry.ts + electronics */
const THEMES = {
  'furniture-home-and-office': { accent: '#ea580c' },
  'kids-exclusive': { accent: '#f97316' },
  'beds-and-mattresses': { accent: '#7c3aed' },
  'home-and-living-furnishings': { accent: '#0d9488' },
  'kitchen-and-dining': { accent: '#16a34a' },
  lighting: { accent: '#f59e0b' },
  'home-decor': { accent: '#e11d48' },
  'sports-and-fitness': { accent: '#0d9488' },
  'home-appliances': { accent: '#2563eb' },
  'spiritual-divine': { accent: '#c2410c' },
  electronics: { accent: '#0284c7' },
};

const CHIP = { fill: '#eef1f5', stroke: '#d8dee8' };

/** Glyphs in 24×24 — centered via translate(12,12) */
const GLYPHS = {
  'furniture-home-and-office': `
    <path d="M4 14V11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" fill="ACCENT" opacity="0.2"/>
    <path d="M4 14V11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" fill="none" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M3 14h18v3H3z" fill="ACCENT"/>
    <path d="M6 17v3M18 17v3" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>`,
  'kids-exclusive': `
    <path d="M12 3L14 9h5l-4 3 1.5 6L12 14l-4.5 4L9 12 5 9h5z" fill="ACCENT"/>
    <path d="M12 14v7" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M9 21h6" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>`,
  'beds-and-mattresses': `
    <path d="M3 16V10a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6" fill="none" stroke="ACCENT" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M3 13h18v6H3z" fill="ACCENT" opacity="0.25"/>
    <path d="M3 16v4M21 16v4" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="8" cy="11" r="1.5" fill="ACCENT"/>`,
  'home-and-living-furnishings': `
    <path d="M4 11l8-6 8 6v10H4z" fill="ACCENT" opacity="0.2"/>
    <path d="M4 11l8-6 8 6v10H4z" fill="none" stroke="ACCENT" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 21v-6h4v6" fill="ACCENT"/>`,
  'kitchen-and-dining': `
    <path d="M7 3v7a2 2 0 0 0 4 0V3" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M9 10v11" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M15 3v18" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M19 3v5a2 2 0 0 1-4 0V3" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>`,
  lighting: `
    <path d="M9 17h6" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M10 19h4" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M12 4a5 5 0 0 0-2 8.5V15h4v-2.5A5 5 0 0 0 12 4z" fill="ACCENT" opacity="0.25"/>
    <path d="M12 4a5 5 0 0 0-2 8.5V15h4v-2.5A5 5 0 0 0 12 4z" fill="none" stroke="ACCENT" stroke-width="1.6" stroke-linejoin="round"/>`,
  'home-decor': `
    <rect x="5" y="5" width="14" height="14" rx="1" fill="none" stroke="ACCENT" stroke-width="1.6"/>
    <path d="M5 9h14" stroke="ACCENT" stroke-width="1.6"/>
    <path d="M8 14l2-2 2 2 3-3 3 4H8z" fill="ACCENT" opacity="0.85"/>`,
  'sports-and-fitness': `
    <path d="M2 11h4v2H2zM18 11h4v2h-4z" fill="ACCENT"/>
    <rect x="6" y="10" width="12" height="4" rx="1.5" fill="ACCENT"/>
    <path d="M8 10V8M16 10V8M8 14v2M16 14v2" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>`,
  'home-appliances': `
    <rect x="7" y="3" width="10" height="18" rx="2" fill="none" stroke="ACCENT" stroke-width="1.6"/>
    <circle cx="12" cy="12" r="4" fill="none" stroke="ACCENT" stroke-width="1.6"/>
    <circle cx="12" cy="12" r="2" fill="ACCENT" opacity="0.35"/>
    <circle cx="12" cy="18" r="0.8" fill="ACCENT"/>`,
  'spiritual-divine': `
    <path d="M12 4c-2 2.5-4 4.5-4 7a4 4 0 0 0 8 0c0-2.5-2-4.5-4-7z" fill="ACCENT"/>
    <path d="M9 18h6" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M10 18v-3l2-2 2 2v3" fill="ACCENT" opacity="0.5"/>`,
  electronics: `
    <rect x="8" y="4" width="8" height="16" rx="1" fill="none" stroke="ACCENT" stroke-width="1.6"/>
    <rect x="9" y="6" width="6" height="4" rx="0.5" fill="ACCENT" opacity="0.35"/>
    <circle cx="12" cy="16" r="1" fill="ACCENT"/>
    <path d="M10 20h4" stroke="ACCENT" stroke-width="1.6" stroke-linecap="round"/>`,
};

function navIconSvg(l1Code, theme) {
  const glyph = (GLYPHS[l1Code] ?? GLYPHS['furniture-home-and-office']).replace(/ACCENT/g, theme.accent);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" role="img" aria-hidden="true">
  <circle cx="24" cy="24" r="22" fill="${CHIP.fill}"/>
  <circle cx="24" cy="24" r="22" fill="none" stroke="${CHIP.stroke}" stroke-width="1"/>
  <g transform="translate(12 12)" fill="none" stroke-linecap="round" stroke-linejoin="round">
    ${glyph.trim()}
  </g>
</svg>
`;
}

fs.mkdirSync(outDir, { recursive: true });
let written = 0;
for (const [code, theme] of Object.entries(THEMES)) {
  fs.writeFileSync(path.join(outDir, `${code}.svg`), navIconSvg(code, theme), 'utf8');
  written += 1;
}

console.log(JSON.stringify({ ok: true, outDir, filesWritten: written, style: 'circle-chip-lock' }, null, 2));
