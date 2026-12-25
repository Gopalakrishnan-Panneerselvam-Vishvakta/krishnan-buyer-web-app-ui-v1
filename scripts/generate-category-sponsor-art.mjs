/**
 * Categories page sponsored art:
 *  - assets/categories/index/header-bg.svg             (1440×560 light blueprint header background)
 *  - assets/categories/tiles/dept-<code>.svg ×10       (800×480 mood banners, one dummy brand each)
 *
 * Department banners overwrite the paths the mock already serves as `bannerUrl`,
 * so DepartmentCard picks them up without code changes.
 * Run: node scripts/generate-category-sponsor-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'categories');

const FONT = 'system-ui,-apple-system,Segoe UI,sans-serif';

function grid(id, stroke = '#0f172a', opacity = 0.045) {
  return `
    <pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0 H0 V28" fill="none" stroke="${stroke}" stroke-opacity="${opacity}"/>
    </pattern>`;
}

/* —— Department scene motifs (drawn in ~360×280 box, stroke {accent}, fill {soft}) —— */
const scenes = {
  furniture: `
    <path d="M40 150 L40 106 Q40 92 56 92 L200 92 Q216 92 216 106 L216 150" fill="{soft}"/>
    <rect x="12" y="142" width="30" height="58" rx="13"/>
    <rect x="214" y="142" width="30" height="58" rx="13"/>
    <path d="M40 150 L216 150 M40 200 L216 200 M128 150 L128 200" stroke-width="2.5"/>
    <path d="M26 200 L26 224 M230 200 L230 224"/>
    <path d="M296 60 L344 60 L334 92 L306 92 Z" fill="{soft}"/>
    <path d="M320 92 L320 196" stroke-width="2.5"/>
    <ellipse cx="320" cy="202" rx="26" ry="7"/>`,
  kids: `
    <rect x="24" y="140" width="66" height="66" rx="10" fill="{soft}"/>
    <path d="M57 162 L57 186 M45 174 L69 174" stroke-width="2.5"/>
    <rect x="112" y="104" width="120" height="72" rx="10"/>
    <rect x="124" y="116" width="96" height="48" rx="6" fill="{soft}"/>
    <path d="M172 176 L172 200 M140 200 L204 200" stroke-width="2.5"/>
    <circle cx="296" cy="150" r="30"/>
    <path d="M282 140 Q296 152 310 140 M282 162 Q296 150 310 162" stroke-width="2" opacity="0.6"/>
    <path d="M16 224 L340 224" opacity="0.4"/>`,
  beds: `
    <rect x="26" y="98" width="18" height="80" rx="7" fill="{soft}"/>
    <path d="M26 172 L262 172 L262 212 L26 212 Z" fill="{soft}"/>
    <rect x="52" y="146" width="58" height="26" rx="12" fill="#fff"/>
    <rect x="118" y="146" width="58" height="26" rx="12" fill="#fff"/>
    <path d="M26 212 L26 236 M262 212 L262 236"/>
    <path d="M300 64 A40 40 0 1 0 340 120 A32 32 0 0 1 300 64 Z" fill="{soft}"/>
    <circle cx="322" cy="168" r="3" fill="{accent}" stroke="none" opacity="0.6"/>`,
  furnishings: `
    <path d="M40 196 L240 196 L240 226 L40 226 Z" fill="{soft}"/>
    <path d="M52 168 L228 168 L228 196 L52 196 Z"/>
    <path d="M64 140 L216 140 L216 168 L64 168 Z" fill="{soft}" opacity="0.7"/>
    <rect x="92" y="76" width="96" height="60" rx="22" fill="#fff"/>
    <path d="M92 106 Q140 94 188 106" stroke-width="2" opacity="0.5"/>
    <path d="M286 96 Q302 76 318 96 Q334 116 318 136 Q302 156 286 136 Q270 116 286 96 Z" fill="{soft}"/>
    <path d="M286 116 L318 116" stroke-width="2" opacity="0.5"/>`,
  kitchen: `
    <circle cx="98" cy="140" r="52"/>
    <circle cx="98" cy="140" r="34" fill="{soft}" stroke-width="2.5"/>
    <path d="M150 140 L212 140" stroke-width="7"/>
    <path d="M74 66 Q82 54 74 42 M100 66 Q108 54 100 42 M126 66 Q134 54 126 42" stroke-width="2.5" opacity="0.6"/>
    <ellipse cx="296" cy="176" rx="56" ry="14"/>
    <path d="M252 188 L252 216 M340 188 L340 216" stroke-width="2.5"/>
    <ellipse cx="296" cy="170" rx="34" ry="9" fill="{soft}"/>
    <path d="M20 232 L352 232" opacity="0.4"/>`,
  lighting: `
    <path d="M78 40 L78 84" stroke-width="2.5"/>
    <path d="M50 116 L106 116 L94 84 L62 84 Z" fill="{soft}"/>
    <path d="M78 126 L70 138 M78 126 L86 138" stroke-width="2" opacity="0.5"/>
    <path d="M186 40 L186 66" stroke-width="2.5"/>
    <circle cx="186" cy="102" r="34" fill="{soft}"/>
    <circle cx="186" cy="102" r="14"/>
    <path d="M294 40 L294 94" stroke-width="2.5"/>
    <path d="M266 128 Q294 158 322 128 L322 94 L266 94 Z" fill="{soft}"/>
    <path d="M186 160 L186 176 M294 160 L294 176" stroke-width="2" opacity="0.5"/>
    <path d="M40 216 L340 216" opacity="0.4"/>
    <path d="M64 190 L72 198 M186 196 L186 206 M310 190 L302 198" stroke-width="2" opacity="0.5"/>`,
  decor: `
    <path d="M64 120 C46 144 46 178 64 202 Q80 214 96 202 C114 178 114 144 96 120 L96 106 L64 106 Z" fill="{soft}"/>
    <path d="M80 106 L80 76 M80 84 Q66 74 62 58 M80 84 Q94 74 98 58" stroke-width="2.5"/>
    <circle cx="60" cy="52" r="5"/>
    <circle cx="100" cy="52" r="5"/>
    <rect x="152" y="60" width="82" height="104" rx="8"/>
    <path d="M166 140 L192 106 L218 132" stroke-width="2.5" opacity="0.6"/>
    <circle cx="212" cy="86" r="7" stroke-width="2"/>
    <rect x="258" y="92" width="92" height="72" rx="8" fill="{soft}"/>
    <path d="M272 148 Q304 112 336 148" stroke-width="2.5" opacity="0.6"/>
    <path d="M36 224 L352 224" opacity="0.4"/>`,
  sports: `
    <rect x="28" y="96" width="26" height="72" rx="10" fill="{soft}"/>
    <rect x="196" y="96" width="26" height="72" rx="10" fill="{soft}"/>
    <rect x="62" y="114" width="126" height="36" rx="15"/>
    <path d="M14 132 L28 132 M222 132 L236 132" stroke-width="2.5"/>
    <circle cx="300" cy="120" r="40"/>
    <path d="M300 80 L316 108 L308 136 L292 136 L284 108 Z" fill="{soft}" stroke-width="2"/>
    <path d="M40 210 L96 210 L112 190 L128 218 L144 198 L332 198" stroke-width="2.5" opacity="0.6"/>`,
  appliances: `
    <rect x="44" y="52" width="130" height="168" rx="14"/>
    <circle cx="109" cy="146" r="44" fill="{soft}"/>
    <circle cx="109" cy="146" r="27" stroke-width="2.5"/>
    <path d="M91 139 Q109 158 127 139" stroke-width="2.5"/>
    <circle cx="64" cy="72" r="4" fill="{accent}" stroke="none"/>
    <path d="M82 72 L122 72" stroke-width="2.5" opacity="0.55"/>
    <rect x="222" y="76" width="120" height="42" rx="12" fill="{soft}"/>
    <path d="M236 146 Q244 160 236 174 Q228 188 236 202 M282 146 Q290 160 282 174 Q274 188 282 202 M328 146 Q336 160 328 174 Q320 188 328 202" stroke-width="2.5" opacity="0.6"/>`,
  spiritual: `
    <path d="M96 130 C82 118 82 104 96 88 C110 104 110 118 96 130 Z" fill="{accent}" fill-opacity="0.3" stroke-width="2.5"/>
    <path d="M48 142 C56 168 136 168 144 142 L144 134 L48 134 Z" fill="{soft}"/>
    <path d="M40 182 L152 182" stroke-width="2.5" opacity="0.5"/>
    <path d="M236 64 Q244 50 252 64" stroke-width="2.5"/>
    <path d="M208 140 C208 96 280 96 280 140 L288 154 L200 154 Z" fill="{soft}"/>
    <path d="M244 154 L244 170" stroke-width="2.5"/>
    <circle cx="244" cy="177" r="6" fill="{accent}" stroke="none"/>
    <path d="M316 92 A70 70 0 0 1 336 130 M328 64 A96 96 0 0 1 352 132" stroke-width="2" opacity="0.4"/>`,
};

const departments = [
  { code: 'furniture-home-and-office', brand: 'Godrej Interio', scene: 'furniture', accent: '#b45309', soft: '#fef3c7', tagline: 'Rooms that work as hard as you do' },
  { code: 'kids-exclusive', brand: 'LuvLap', scene: 'kids', accent: '#059669', soft: '#d1fae5', tagline: 'Little worlds, thoughtfully made' },
  { code: 'beds-and-mattresses', brand: 'Sleepwell', scene: 'beds', accent: '#4338ca', soft: '#e0e7ff', tagline: 'Deep sleep, delivered nightly' },
  { code: 'home-and-living-furnishings', brand: 'Spaces', scene: 'furnishings', accent: '#0d9488', soft: '#ccfbf1', tagline: 'Layers that make a house feel held' },
  { code: 'kitchen-and-dining', brand: 'Prestige', scene: 'kitchen', accent: '#dc2626', soft: '#fee2e2', tagline: 'Everyday meals, beautifully made' },
  { code: 'lighting', brand: 'Philips', scene: 'lighting', accent: '#d97706', soft: '#fef3c7', tagline: 'Set the mood in every room' },
  { code: 'home-decor', brand: "D'Decor", scene: 'decor', accent: '#db2777', soft: '#fce7f3', tagline: 'Details that tell your story' },
  { code: 'sports-and-fitness', brand: 'Decathlon', scene: 'sports', accent: '#16a34a', soft: '#dcfce7', tagline: 'Movement that fits your day' },
  { code: 'home-appliances', brand: 'LG', scene: 'appliances', accent: '#0891b2', soft: '#cffafe', tagline: 'Quietly brilliant, every day' },
  { code: 'spiritual-divine', brand: 'Cycle Pure', scene: 'spiritual', accent: '#ca8a04', soft: '#fef9c3', tagline: 'Calm corners, sacred mornings' },
];

function brandChip(brand, accent, x, y) {
  const width = 96 + brand.length * 10;
  return `
  <g transform="translate(${x} ${y})">
    <rect width="${width + 148}" height="44" rx="22" fill="#ffffff" fill-opacity="0.92" stroke="${accent}" stroke-opacity="0.25"/>
    <text x="20" y="27" font-family="${FONT}" font-size="13" font-weight="600" fill="#64748b">In partnership with</text>
    <text x="${width + 128}" y="28" text-anchor="end" font-family="${FONT}" font-size="17" font-weight="800" letter-spacing="0.06em" fill="${accent}">${brand.toUpperCase()}</text>
  </g>`;
}

function departmentBanner({ brand, scene, accent, soft, tagline, code }) {
  const art = scenes[scene].replaceAll('{accent}', accent).replaceAll('{soft}', soft);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="${soft}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${soft}"/>
    </linearGradient>
    ${grid('grid')}
  </defs>
  <rect width="800" height="480" fill="url(#bg)"/>
  <rect width="800" height="480" fill="url(#grid)"/>
  <circle cx="560" cy="180" r="185" fill="${accent}" opacity="0.06"/>
  <circle cx="560" cy="180" r="185" fill="none" stroke="${accent}" stroke-opacity="0.16" stroke-width="1.5"/>
  <circle cx="560" cy="180" r="228" fill="none" stroke="${accent}" stroke-opacity="0.08" stroke-width="1.5"/>
  <path d="M756 0 L800 0 L800 44 Z" fill="${accent}" opacity="0.16"/>
  <g transform="translate(340 44)" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    ${art}
  </g>
  <text x="40" y="76" font-family="${FONT}" font-size="19" font-weight="700" font-style="italic" fill="#334155">${tagline}</text>
  ${brandChip(brand, accent, 40, 100)}
  <!-- sponsored dept banner: ${code} / ${brand} -->
</svg>
`;
}

/** Light enterprise background for the /categories header panel. */
function headerBg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="52%" stop-color="#f2f8fd"/>
      <stop offset="100%" stop-color="#e3eff9"/>
    </linearGradient>
    ${grid('hdrGrid')}
  </defs>
  <rect width="1440" height="560" fill="url(#bg)"/>
  <rect width="1440" height="560" fill="url(#hdrGrid)"/>
  <g fill="none" stroke="#0a5aa8" stroke-opacity="0.1" stroke-width="1.5">
    <circle cx="1210" cy="120" r="200"/>
    <circle cx="1210" cy="120" r="260"/>
    <circle cx="1210" cy="120" r="320"/>
  </g>
  <circle cx="1210" cy="120" r="150" fill="#0a5aa8" opacity="0.05"/>
  <circle cx="140" cy="470" r="130" fill="#27bdbb" opacity="0.06"/>
  <path d="M0 508 L1440 508" stroke="#0a5aa8" stroke-opacity="0.12" stroke-width="1.5"/>
  <path d="M0 522 L1440 522" stroke="#27bdbb" stroke-opacity="0.18" stroke-width="1.5"/>
  <!-- categories header background (enterprise blueprint) -->
</svg>
`;
}

fs.mkdirSync(path.join(root, 'tiles'), { recursive: true });
fs.mkdirSync(path.join(root, 'index'), { recursive: true });

fs.writeFileSync(path.join(root, 'index', 'header-bg.svg'), headerBg());
for (const dept of departments) {
  fs.writeFileSync(path.join(root, 'tiles', `dept-${dept.code}.svg`), departmentBanner(dept));
}

console.log(
  `Wrote index/header-bg.svg and ${departments.length} dept banners`,
);
