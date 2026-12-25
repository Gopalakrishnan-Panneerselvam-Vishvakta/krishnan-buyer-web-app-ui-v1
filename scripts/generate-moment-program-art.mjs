/**
 * P3.1 — Enterprise-grade program hub SVG art (hero + 15 L1 card-bg).
 * Visual language: fine line-work illustrations, architectural grid, duotone
 * accent geometry. Run: node scripts/generate-moment-program-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'moments');

const themes = [
  { code: 'new-home', soft: '#e0f2fe', accent: '#0284c7', art: 'newHome' },
  { code: 'wfh', soft: '#eef2ff', accent: '#4f46e5', art: 'wfh' },
  { code: 'festive-spiritual', soft: '#fef3c7', accent: '#d97706', art: 'festive' },
  { code: 'kids-play-study', soft: '#d1fae5', accent: '#059669', art: 'kids' },
  { code: 'gifting', soft: '#fce7f3', accent: '#db2777', art: 'gift' },
  { code: 'refresh-room', soft: '#ccfbf1', accent: '#0d9488', art: 'refresh' },
  { code: 'hosting', soft: '#ffedd5', accent: '#ea580c', art: 'hosting' },
  { code: 'sleep-better', soft: '#e0e7ff', accent: '#4338ca', art: 'sleep' },
  { code: 'home-gym', soft: '#dcfce7', accent: '#16a34a', art: 'gym' },
  { code: 'smarter-appliances', soft: '#cffafe', accent: '#0891b2', art: 'appliance' },
  { code: 'kitchen-upgrade', soft: '#fee2e2', accent: '#dc2626', art: 'kitchen' },
  { code: 'small-space', soft: '#ede9fe', accent: '#7c3aed', art: 'smallSpace' },
  { code: 'new-baby', soft: '#fce7f3', accent: '#ec4899', art: 'baby' },
  { code: 'housewarming-gifts', soft: '#fef9c3', accent: '#ca8a04', art: 'housewarming' },
  { code: 'balcony-outdoor', soft: '#dcfce7', accent: '#15803d', art: 'outdoor' },
];

/**
 * Line-art motifs — placed on an 800×360 canvas, right-hand safe zone
 * (x ≈ 520–780). Thin architectural strokes, duotone accent + soft fill.
 * Tokens {accent} and {soft} are replaced per theme.
 */
const illustrations = {
  newHome: `
    <g transform="translate(540 56)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 132 L110 60 L200 132" />
      <path d="M40 120 L40 226 L180 226 L180 120" />
      <rect x="92" y="160" width="36" height="66" fill="{soft}" />
      <rect x="56" y="140" width="24" height="24" fill="{soft}" />
      <rect x="140" y="140" width="24" height="24" fill="{soft}" />
      <path d="M110 60 L110 34 M96 44 L124 44" stroke-width="2" opacity="0.55" />
      <circle cx="118" cy="192" r="2.5" fill="{accent}" stroke="none" />
    </g>`,
  wfh: `
    <g transform="translate(532 66)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="30" y="40" width="164" height="102" rx="8" />
      <rect x="42" y="52" width="140" height="78" rx="4" fill="{soft}" />
      <path d="M112 142 L112 168 M76 168 L148 168" />
      <path d="M20 196 L216 196" />
      <path d="M226 120 Q246 108 244 84 Q262 96 258 122 Z" fill="{soft}" stroke-width="2" />
      <path d="M54 74 L104 74 M54 90 L128 90 M54 106 L92 106" stroke-width="2" opacity="0.5" />
    </g>`,
  festive: `
    <g transform="translate(548 58)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M110 96 C82 96 66 120 66 142 C66 172 92 190 110 190 C128 190 154 172 154 142 C154 120 138 96 110 96 Z" fill="{soft}" />
      <path d="M110 96 C104 80 104 66 110 50 C116 66 116 80 110 96 Z" fill="{accent}" fill-opacity="0.35" stroke-width="2" />
      <path d="M110 214 L110 226 M74 206 L66 218 M146 206 L154 218" stroke-width="2" opacity="0.6" />
      <path d="M30 84 A88 88 0 0 1 60 40" stroke-width="2" opacity="0.4" />
      <path d="M190 84 A88 88 0 0 0 160 40" stroke-width="2" opacity="0.4" />
      <circle cx="40" cy="150" r="3" fill="{accent}" stroke="none" opacity="0.6" />
      <circle cx="184" cy="128" r="3" fill="{accent}" stroke="none" opacity="0.6" />
    </g>`,
  kids: `
    <g transform="translate(536 62)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="24" y="128" width="64" height="64" rx="8" fill="{soft}" />
      <rect x="100" y="96" width="64" height="96" rx="8" />
      <rect x="176" y="128" width="56" height="64" rx="8" fill="{soft}" />
      <path d="M56 148 L56 172 M44 160 L68 160" stroke-width="2" />
      <circle cx="132" cy="128" r="12" stroke-width="2" />
      <path d="M190 148 L218 176 M218 148 L190 176" stroke-width="2" />
      <path d="M14 210 L244 210" opacity="0.5" />
    </g>`,
  gift: `
    <g transform="translate(544 60)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="38" y="112" width="144" height="104" rx="10" />
      <rect x="26" y="84" width="168" height="34" rx="8" fill="{soft}" />
      <path d="M110 84 L110 216" />
      <path d="M110 84 C96 60 66 58 66 76 C66 92 92 88 110 84 Z" fill="{soft}" stroke-width="2" />
      <path d="M110 84 C124 60 154 58 154 76 C154 92 128 88 110 84 Z" fill="{soft}" stroke-width="2" />
      <circle cx="196" cy="60" r="4" fill="{accent}" stroke="none" opacity="0.5" />
      <circle cx="30" cy="52" r="3" fill="{accent}" stroke="none" opacity="0.4" />
    </g>`,
  refresh: `
    <g transform="translate(536 58)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 132 L40 196 L180 196 L180 132" />
      <path d="M28 132 L192 132" />
      <path d="M56 132 L56 108 Q56 92 76 92 L144 92 Q164 92 164 108 L164 132" fill="{soft}" />
      <path d="M60 196 L60 216 M160 196 L160 216" stroke-width="2" />
      <path d="M216 120 C216 96 236 92 240 72 C252 92 244 116 216 132 Z" fill="{soft}" stroke-width="2" />
      <path d="M226 132 L226 168" stroke-width="2" />
      <ellipse cx="226" cy="176" rx="18" ry="7" stroke-width="2" opacity="0.6" />
    </g>`,
  hosting: `
    <g transform="translate(534 62)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="120" cy="150" rx="96" ry="30" />
      <ellipse cx="120" cy="150" rx="60" ry="17" fill="{soft}" stroke-width="2" />
      <path d="M120 46 L120 74 M108 52 Q120 40 132 52" stroke-width="2" opacity="0.6" />
      <path d="M42 96 C46 112 58 120 74 118 M198 96 C194 112 182 120 166 118" stroke-width="2" opacity="0.55" />
      <path d="M120 180 L120 208 M92 208 L148 208" stroke-width="2" />
    </g>`,
  sleep: `
    <g transform="translate(538 56)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M148 44 A54 54 0 1 0 202 116 A44 44 0 0 1 148 44 Z" fill="{soft}" />
      <path d="M24 156 Q60 138 120 152 Q180 166 220 150" />
      <path d="M16 186 L228 186 M16 186 L16 214 M228 186 L228 214" />
      <rect x="34" y="160" width="52" height="20" rx="10" fill="{soft}" stroke-width="2" />
      <circle cx="56" cy="72" r="2.5" fill="{accent}" stroke="none" opacity="0.6" />
      <circle cx="86" cy="46" r="3.5" fill="{accent}" stroke="none" opacity="0.4" />
    </g>`,
  gym: `
    <g transform="translate(534 66)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="24" y="104" width="26" height="64" rx="8" fill="{soft}" />
      <rect x="196" y="104" width="26" height="64" rx="8" fill="{soft}" />
      <rect x="58" y="118" width="130" height="36" rx="14" />
      <path d="M12 136 L24 136 M222 136 L234 136" stroke-width="2" />
      <path d="M30 210 L74 210 L92 190 L110 216 L128 196 L216 196" stroke-width="2" opacity="0.6" />
    </g>`,
  appliance: `
    <g transform="translate(538 56)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="36" y="44" width="152" height="172" rx="14" />
      <circle cx="112" cy="140" r="48" fill="{soft}" />
      <circle cx="112" cy="140" r="30" stroke-width="2" />
      <path d="M92 132 Q112 152 132 132" stroke-width="2" />
      <circle cx="58" cy="66" r="4" fill="{accent}" stroke="none" />
      <path d="M78 66 L120 66" stroke-width="2" opacity="0.55" />
      <path d="M212 96 L232 96 M212 128 L240 128 M212 160 L226 160" stroke-width="2" opacity="0.45" />
    </g>`,
  kitchen: `
    <g transform="translate(534 60)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="104" cy="150" r="58" />
      <circle cx="104" cy="150" r="38" fill="{soft}" stroke-width="2" />
      <path d="M162 150 L232 150" stroke-width="6" />
      <path d="M76 64 Q84 52 76 40 M104 64 Q112 52 104 40 M132 64 Q140 52 132 40" stroke-width="2" opacity="0.55" />
      <path d="M30 216 L216 216" opacity="0.5" />
    </g>`,
  smallSpace: `
    <g transform="translate(538 58)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="26" y="36" width="196" height="184" rx="10" />
      <path d="M118 36 L118 130 L26 130" stroke-width="2" />
      <path d="M118 130 L222 130 M164 130 L164 220" stroke-width="2" />
      <rect x="44" y="58" width="52" height="30" rx="6" fill="{soft}" stroke-width="2" />
      <rect x="138" y="58" width="62" height="44" rx="6" fill="{soft}" stroke-width="2" />
      <rect x="44" y="152" width="90" height="44" rx="6" fill="{soft}" stroke-width="2" />
      <circle cx="192" cy="176" r="14" stroke-width="2" />
    </g>`,
  baby: `
    <g transform="translate(540 56)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M36 150 L36 216 M188 150 L188 216" />
      <path d="M28 150 L196 150" />
      <path d="M36 150 C36 116 72 96 112 96 C152 96 188 116 188 150" fill="{soft}" />
      <path d="M52 150 L52 216 M84 150 L84 216 M116 150 L116 216 M148 150 L148 216 M172 150 L172 216" stroke-width="1.5" opacity="0.5" />
      <path d="M112 96 L112 60" stroke-width="2" />
      <path d="M112 60 L86 60 M112 60 L138 60" stroke-width="2" opacity="0.7" />
      <path d="M86 60 L86 72 M138 60 L138 76" stroke-width="2" opacity="0.7" />
      <path d="M82 78 L90 78 M134 82 L142 82" stroke-width="3" opacity="0.85" />
    </g>`,
  housewarming: `
    <g transform="translate(540 54)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="60" y="72" width="104" height="148" rx="8" />
      <circle cx="144" cy="146" r="5" fill="{accent}" stroke="none" />
      <circle cx="112" cy="130" r="52" stroke-width="2" opacity="0.5" />
      <path d="M112 78 C100 66 112 52 112 52 C112 52 124 66 112 78 Z" fill="{soft}" stroke-width="2" />
      <path d="M40 220 L184 220" />
      <path d="M196 96 C210 90 218 96 220 108" stroke-width="2" opacity="0.5" />
      <path d="M28 108 C34 96 44 92 54 96" stroke-width="2" opacity="0.5" />
    </g>`,
  outdoor: `
    <g transform="translate(534 56)" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="196" cy="70" r="30" fill="{soft}" />
      <path d="M196 26 L196 34 M240 70 L232 70 M228 38 L222 44 M228 102 L222 96" stroke-width="2" opacity="0.6" />
      <path d="M20 148 L212 148 M20 148 L20 216 M68 148 L68 216 M116 148 L116 216 M164 148 L164 216 M212 148 L212 216" />
      <path d="M12 216 L222 216" />
      <path d="M52 148 C52 116 76 102 96 106 C96 130 80 146 52 148 Z" fill="{soft}" stroke-width="2" />
      <path d="M64 132 L64 148" stroke-width="2" opacity="0.7" />
    </g>`,
};

function injectArt(template, accent, soft) {
  return template.replaceAll('{accent}', accent).replaceAll('{soft}', soft);
}

/** Fine architectural grid — replaces the dot texture for an enterprise feel. */
function gridPattern(id, stroke = '#0f172a', opacity = 0.045) {
  return `
    <pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0 H0 V28" fill="none" stroke="${stroke}" stroke-opacity="${opacity}"/>
    </pattern>`;
}

function cardSvg({ soft, accent, art, code }) {
  const artSvg = injectArt(illustrations[art], accent, soft);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="60%" stop-color="${soft}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${soft}"/>
    </linearGradient>
    ${gridPattern('grid')}
  </defs>
  <rect width="800" height="360" fill="url(#bg)"/>
  <rect width="800" height="360" fill="url(#grid)"/>
  <circle cx="672" cy="140" r="150" fill="none" stroke="${accent}" stroke-opacity="0.14" stroke-width="1.5"/>
  <circle cx="672" cy="140" r="112" fill="${accent}" opacity="0.05"/>
  <path d="M0 332 L800 332" stroke="${accent}" stroke-opacity="0.18" stroke-width="1.5"/>
  <path d="M0 344 L800 344" stroke="${accent}" stroke-opacity="0.08" stroke-width="1"/>
  <path d="M760 0 L800 0 L800 40 Z" fill="${accent}" opacity="0.16"/>
  ${artSvg}
  <!-- P3.1 enterprise art: ${code} -->
</svg>
`;
}

function heroSvg() {
  const icons = `
  <g fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.5">
    <g transform="translate(880 150)">
      <path d="M0 64 L44 28 L88 64 M10 58 L10 108 L78 108 L78 58"/>
      <rect x="34" y="80" width="20" height="28"/>
    </g>
    <g transform="translate(1020 168)">
      <rect x="0" y="22" width="72" height="50" rx="6"/>
      <rect x="-6" y="8" width="84" height="18" rx="6"/>
      <path d="M36 8 L36 72"/>
    </g>
    <g transform="translate(1148 140)">
      <path d="M42 0 A38 38 0 1 0 80 52 A30 30 0 0 1 42 0 Z"/>
    </g>
    <g transform="translate(1258 176)">
      <ellipse cx="34" cy="30" rx="34" ry="12"/>
      <path d="M34 42 L34 62 M20 62 L48 62"/>
    </g>
    <g transform="translate(940 280)">
      <path d="M28 44 C28 24 44 18 48 2 C58 18 52 38 28 50 Z"/>
      <path d="M36 50 L36 76"/>
      <ellipse cx="36" cy="82" rx="16" ry="6"/>
    </g>
    <g transform="translate(1080 286)">
      <rect x="0" y="14" width="56" height="42" rx="6"/>
      <rect x="-6" y="0" width="68" height="16" rx="5"/>
      <path d="M28 0 C20 -16 4 -14 8 -2"/>
    </g>
    <g transform="translate(1204 278)">
      <circle cx="30" cy="30" r="26"/>
      <circle cx="30" cy="30" r="14"/>
    </g>
  </g>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#071d38"/>
      <stop offset="55%" stop-color="#0a3d70"/>
      <stop offset="100%" stop-color="#0a5aa8"/>
    </linearGradient>
    <radialGradient id="glowTeal" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#27bdbb" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#27bdbb" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowSky" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>
    ${gridPattern('heroGrid', '#ffffff', 0.06)}
  </defs>
  <rect width="1440" height="520" fill="url(#heroBg)"/>
  <rect width="1440" height="520" fill="url(#heroGrid)"/>
  <circle cx="1180" cy="140" r="320" fill="url(#glowTeal)"/>
  <circle cx="880" cy="420" r="260" fill="url(#glowSky)"/>
  <g fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5">
    <circle cx="1150" cy="240" r="210"/>
    <circle cx="1150" cy="240" r="280"/>
    <circle cx="1150" cy="240" r="350"/>
  </g>
  <path d="M0 452 L1440 452" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.5"/>
  <path d="M0 466 L1440 466" stroke="#27bdbb" stroke-opacity="0.35" stroke-width="2"/>
  ${icons}
  <!-- P3.1 enterprise art: Find Your Moments program hero -->
</svg>
`;
}

/* —— L2 chapter tiles (640×360 art windows): per-chapter motif on blueprint grid —— */

function inferChapterKind(slug) {
  if (slug === 'explore') return 'explore';
  if (slug.includes('under') || slug.includes('budget') || slug.includes('weekend')) return 'need';
  return 'category';
}

/**
 * Per-chapter motif library. Each motif is drawn in a 240×220 box
 * (stroke {accent}, fills {soft}); {label} is only used by `pricetag`.
 */
const chapterMotifs = {
  compass: `
    <circle cx="120" cy="105" r="78"/>
    <circle cx="120" cy="105" r="62" opacity="0.35"/>
    <path d="M120 27 L120 39 M120 171 L120 183 M42 105 L54 105 M186 105 L198 105" stroke-width="2"/>
    <path d="M146 79 L128 113 L94 131 L112 97 Z" fill="{soft}"/>
    <circle cx="120" cy="105" r="5" fill="{accent}" stroke="none"/>`,
  pricetag: `
    <g transform="rotate(-8 120 105)">
      <path d="M52 70 L150 70 L188 105 L150 140 L52 140 Z" fill="{soft}"/>
      <circle cx="72" cy="105" r="5"/>
      <text x="128" y="114" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="26" font-weight="800" fill="{accent}" stroke="none">{label}</text>
    </g>
    <circle cx="184" cy="54" r="12" opacity="0.5"/>
    <circle cx="204" cy="78" r="8" opacity="0.35"/>`,
  bed: `
    <rect x="30" y="58" width="14" height="62" rx="5" fill="{soft}"/>
    <path d="M30 118 L210 118 L210 150 L30 150 Z" fill="{soft}"/>
    <rect x="50" y="98" width="44" height="20" rx="9" fill="#fff"/>
    <path d="M110 118 L210 118" stroke-width="2" opacity="0.5"/>
    <path d="M30 150 L30 170 M210 150 L210 170"/>`,
  mattress: `
    <rect x="36" y="84" width="168" height="28" rx="12" fill="{soft}"/>
    <rect x="36" y="118" width="168" height="24" rx="10"/>
    <rect x="36" y="148" width="168" height="20" rx="8" opacity="0.6"/>
    <path d="M56 98 Q64 90 72 98 M96 98 Q104 90 112 98 M136 98 Q144 90 152 98 M176 98 Q184 90 192 98" stroke-width="2" opacity="0.6"/>
    <path d="M168 46 L186 46 L170 64 L188 64" stroke-width="2" opacity="0.6"/>`,
  crib: `
    <path d="M46 96 L46 170 M194 96 L194 170"/>
    <path d="M40 96 L200 96"/>
    <path d="M46 96 C46 70 78 56 120 56 C162 56 194 70 194 96" fill="{soft}"/>
    <path d="M66 96 L66 170 M92 96 L92 170 M118 96 L118 170 M144 96 L144 170 M170 96 L170 170" stroke-width="1.5" opacity="0.5"/>
    <path d="M120 56 L120 34 M120 34 L96 34 L96 44 M120 34 L144 34 L144 46" stroke-width="2" opacity="0.7"/>
    <path d="M92 48 L100 48 M140 52 L148 52" stroke-width="3"/>`,
  babymonitor: `
    <rect x="76" y="70" width="88" height="110" rx="18" fill="{soft}"/>
    <rect x="92" y="92" width="56" height="52" rx="8" fill="#fff"/>
    <path d="M120 134 C108 122 112 106 120 114 C128 106 132 122 120 134 Z" fill="{accent}" fill-opacity="0.35" stroke-width="2"/>
    <path d="M154 70 L168 52" stroke-width="2"/>
    <circle cx="171" cy="49" r="3.5" fill="{accent}" stroke="none"/>
    <path d="M180 86 A26 26 0 0 1 188 106 M192 76 A40 40 0 0 1 202 108" stroke-width="2" opacity="0.5"/>
    <circle cx="120" cy="162" r="6"/>`,
  sofa: `
    <path d="M48 112 L48 76 Q48 64 62 64 L178 64 Q192 64 192 76 L192 112" fill="{soft}"/>
    <rect x="22" y="104" width="26" height="48" rx="11"/>
    <rect x="192" y="104" width="26" height="48" rx="11"/>
    <path d="M48 112 L192 112 M48 152 L192 152 M120 112 L120 152" stroke-width="2"/>
    <path d="M34 152 L34 172 M206 152 L206 172"/>`,
  armchair: `
    <path d="M62 118 L62 72 Q62 58 80 58 L136 58 Q154 58 154 72 L154 118" fill="{soft}"/>
    <rect x="42" y="108" width="24" height="46" rx="10"/>
    <rect x="150" y="108" width="24" height="46" rx="10"/>
    <path d="M66 118 L150 118 M66 154 L150 154" stroke-width="2"/>
    <path d="M52 154 L52 174 M164 154 L164 174"/>
    <path d="M202 118 C202 100 216 96 218 82 C228 96 222 112 202 124 Z" fill="{soft}" stroke-width="2"/>
    <path d="M208 124 L208 148" stroke-width="2"/>
    <path d="M196 148 L220 148 L216 170 L200 170 Z" stroke-width="2"/>`,
  dining: `
    <path d="M120 26 L120 42 M104 58 L136 58 L128 42 L112 42 Z" fill="{soft}" stroke-width="2"/>
    <path d="M112 66 L110 74 M128 66 L130 74 M120 66 L120 76" stroke-width="1.5" opacity="0.5"/>
    <ellipse cx="120" cy="112" rx="86" ry="22"/>
    <path d="M50 124 L50 168 M190 124 L190 168 M120 134 L120 176" stroke-width="2"/>
    <ellipse cx="94" cy="108" rx="20" ry="7" fill="#fff"/>
    <path d="M152 88 C153 100 161 102 162 88 Z" fill="{soft}" stroke-width="2"/>
    <path d="M157 102 L157 112 M151 112 L163 112" stroke-width="1.5"/>`,
  serveware: `
    <ellipse cx="120" cy="152" rx="74" ry="14"/>
    <ellipse cx="120" cy="136" rx="60" ry="12" fill="{soft}"/>
    <ellipse cx="120" cy="121" rx="46" ry="10"/>
    <path d="M88 92 C92 112 148 112 152 92 Z" fill="{soft}"/>
    <path d="M172 58 Q180 64 174 72 L162 92" stroke-width="2"/>`,
  cookware: `
    <circle cx="110" cy="120" r="46"/>
    <circle cx="110" cy="120" r="30" fill="{soft}" stroke-width="2"/>
    <path d="M156 120 L212 120" stroke-width="6"/>
    <path d="M92 58 Q100 46 92 34 M116 58 Q124 46 116 34" stroke-width="2" opacity="0.6"/>
    <path d="M56 180 L196 180" opacity="0.4"/>`,
  chopping: `
    <rect x="44" y="88" width="120" height="84" rx="14" fill="{soft}"/>
    <circle cx="64" cy="106" r="4"/>
    <path d="M178 58 L212 108 Q216 118 206 118 L186 118 Z" fill="#fff"/>
    <path d="M178 58 L164 38" stroke-width="4"/>
    <circle cx="118" cy="132" r="14"/>
    <circle cx="118" cy="132" r="7" stroke-width="1.5" opacity="0.6"/>`,
  kettle: `
    <path d="M84 88 Q76 140 92 156 L156 156 Q172 140 164 88 Z" fill="{soft}"/>
    <path d="M84 88 L164 88 M116 78 L132 78" stroke-width="2"/>
    <circle cx="124" cy="72" r="4"/>
    <path d="M84 100 L60 112 L84 124" stroke-width="2"/>
    <path d="M164 96 Q192 108 168 136" stroke-width="2"/>
    <path d="M112 58 Q118 48 112 38 M136 58 Q142 48 136 38" stroke-width="2" opacity="0.6"/>
    <path d="M194 140 L220 140 L216 164 L198 164 Z" stroke-width="2"/>`,
  lamp: `
    <path d="M96 44 L160 44 L146 84 L110 84 Z" fill="{soft}"/>
    <path d="M128 84 L128 166" stroke-width="2"/>
    <ellipse cx="128" cy="170" rx="26" ry="6"/>
    <path d="M92 96 L82 106 M164 96 L174 106 M128 96 L128 108" stroke-width="1.5" opacity="0.5"/>`,
  diya: `
    <path d="M120 92 C104 78 104 64 120 46 C136 64 136 78 120 92 Z" fill="{accent}" fill-opacity="0.3" stroke-width="2"/>
    <path d="M64 104 C72 132 168 132 176 104 L176 96 L64 96 Z" fill="{soft}"/>
    <path d="M56 142 L184 142" stroke-width="2" opacity="0.5"/>
    <path d="M52 64 A80 80 0 0 1 76 34 M188 64 A80 80 0 0 0 164 34" stroke-width="1.5" opacity="0.4"/>`,
  bell: `
    <path d="M112 44 Q120 30 128 44" stroke-width="2"/>
    <path d="M84 120 C84 76 156 76 156 120 L164 134 L76 134 Z" fill="{soft}"/>
    <path d="M120 134 L120 150" stroke-width="2"/>
    <circle cx="120" cy="156" r="6" fill="{accent}" stroke="none"/>
    <path d="M62 110 A70 70 0 0 1 74 76 M178 110 A70 70 0 0 0 166 76" stroke-width="1.5" opacity="0.4"/>`,
  arch: `
    <path d="M64 84 L64 170 M176 84 L176 170"/>
    <path d="M64 84 Q76 56 96 66 Q108 40 120 52 Q132 40 144 66 Q164 56 176 84" fill="{soft}"/>
    <path d="M52 170 L188 170"/>
    <path d="M120 118 C112 110 112 100 120 90 C128 100 128 110 120 118 Z" fill="{accent}" fill-opacity="0.3" stroke-width="2"/>
    <path d="M100 134 C104 146 136 146 140 134 Z" fill="#fff" stroke-width="2"/>`,
  gift: `
    <rect x="60" y="96" width="120" height="82" rx="10"/>
    <rect x="50" y="72" width="140" height="28" rx="8" fill="{soft}"/>
    <path d="M120 72 L120 178"/>
    <path d="M120 72 C106 50 80 48 80 64 C80 78 102 76 120 72 Z" fill="{soft}" stroke-width="2"/>
    <path d="M120 72 C134 50 160 48 160 64 C160 78 138 76 120 72 Z" fill="{soft}" stroke-width="2"/>
    <circle cx="198" cy="52" r="3" fill="{accent}" stroke="none" opacity="0.5"/>`,
  textiles: `
    <path d="M56 150 L184 150 L184 172 L56 172 Z" fill="{soft}"/>
    <path d="M64 130 L176 130 L176 150 L64 150 Z"/>
    <path d="M72 110 L168 110 L168 130 L72 130 Z" fill="{soft}" opacity="0.7"/>
    <rect x="88" y="64" width="64" height="42" rx="15" fill="#fff"/>
    <path d="M88 85 Q120 77 152 85" stroke-width="1.5" opacity="0.5"/>
    <path d="M60 161 L180 161" stroke-width="1.5" opacity="0.4"/>`,
  shelves: `
    <rect x="48" y="52" width="144" height="120" rx="8"/>
    <path d="M48 112 L192 112 M120 52 L120 172" stroke-width="2"/>
    <path d="M64 92 L64 72 M74 92 L74 76 M84 92 L84 70" stroke-width="3"/>
    <circle cx="156" cy="84" r="10"/>
    <rect x="136" y="128" width="36" height="28" rx="4" fill="{soft}" stroke-width="2"/>
    <path d="M76 152 Q84 136 92 152" stroke-width="2"/>
    <path d="M60 172 L60 182 M180 172 L180 182" stroke-width="2"/>`,
  tallshelf: `
    <rect x="84" y="36" width="72" height="150" rx="8"/>
    <path d="M84 74 L156 74 M84 112 L156 112 M84 150 L156 150" stroke-width="2"/>
    <circle cx="104" cy="58" r="7"/>
    <path d="M132 64 L132 48" stroke-width="3"/>
    <rect x="96" y="90" width="24" height="16" rx="3" fill="{soft}" stroke-width="2"/>
    <path d="M134 128 Q140 118 146 128" stroke-width="2"/>`,
  floorplan: `
    <rect x="48" y="48" width="144" height="128" rx="8"/>
    <path d="M120 48 L120 112 L48 112 M120 112 L192 112 M156 112 L156 176" stroke-width="2"/>
    <rect x="62" y="64" width="36" height="20" rx="4" fill="{soft}" stroke-width="2"/>
    <rect x="134" y="64" width="42" height="28" rx="4" fill="{soft}" stroke-width="2"/>
    <circle cx="176" cy="146" r="10" stroke-width="2"/>`,
  boxes: `
    <rect x="64" y="108" width="88" height="64" rx="8" fill="{soft}"/>
    <rect x="88" y="56" width="72" height="52" rx="8"/>
    <path d="M124 56 L124 108 M64 140 L152 140" stroke-width="2" opacity="0.6"/>
    <path d="M152 126 L176 118 L184 134 L164 144 Z" fill="#fff" stroke-width="2"/>
    <circle cx="170" cy="127" r="2.5"/>`,
  blocks: `
    <rect x="52" y="112" width="56" height="56" rx="8" fill="{soft}"/>
    <rect x="116" y="84" width="56" height="84" rx="8"/>
    <path d="M80 132 L80 148 M72 140 L88 140" stroke-width="2"/>
    <circle cx="144" cy="114" r="10" stroke-width="2"/>
    <circle cx="196" cy="152" r="16"/>
    <path d="M184 142 Q196 152 208 142 M184 162 Q196 152 208 162" stroke-width="1.5" opacity="0.6"/>
    <path d="M44 168 L212 168" opacity="0.4"/>`,
  sportsball: `
    <circle cx="108" cy="112" r="52"/>
    <path d="M108 84 L128 100 L120 124 L96 124 L88 100 Z" fill="{soft}" stroke-width="2"/>
    <path d="M108 84 L108 60 M128 100 L152 92 M120 124 L134 146 M96 124 L82 146 M88 100 L64 92" stroke-width="1.5" opacity="0.6"/>
    <path d="M182 168 L196 122 L210 168 Z" fill="{soft}" stroke-width="2"/>
    <path d="M174 168 L218 168" stroke-width="2"/>
    <path d="M189 150 L203 150" stroke-width="1.5"/>`,
  dumbbell: `
    <rect x="44" y="84" width="22" height="60" rx="8" fill="{soft}"/>
    <rect x="174" y="84" width="22" height="60" rx="8" fill="{soft}"/>
    <rect x="72" y="100" width="96" height="28" rx="12"/>
    <path d="M32 114 L44 114 M196 114 L208 114" stroke-width="2"/>
    <path d="M52 176 L92 176 L104 160 L118 184 L130 168 L188 168" stroke-width="2" opacity="0.6"/>`,
  yogamat: `
    <circle cx="76" cy="102" r="26"/>
    <circle cx="76" cy="102" r="12" fill="{soft}" stroke-width="2"/>
    <path d="M76 128 L196 128 M84 140 L196 140 M196 128 L196 140" stroke-width="2"/>
    <path d="M60 72 Q76 60 92 72" stroke-width="2"/>
    <rect x="186" y="72" width="18" height="40" rx="8"/>
    <path d="M190 72 L190 64 L200 64 L200 72" stroke-width="2"/>
    <path d="M48 164 L208 164" opacity="0.4"/>`,
  moon: `
    <path d="M132 40 A58 58 0 1 0 190 116 A46 46 0 0 1 132 40 Z" fill="{soft}"/>
    <path d="M70 60 L70 76 M62 68 L78 68" stroke-width="2"/>
    <circle cx="88" cy="112" r="3" fill="{accent}" stroke="none" opacity="0.6"/>
    <path d="M58 140 L80 140 L56 164 L80 164" stroke-width="2" opacity="0.7"/>`,
  plant: `
    <path d="M120 118 C120 92 142 86 146 64 C160 86 148 108 122 122 Z" fill="{soft}"/>
    <path d="M118 118 C114 98 96 96 90 78 C78 100 94 116 116 124 Z" fill="{soft}" opacity="0.7"/>
    <path d="M118 124 L118 148" stroke-width="2"/>
    <path d="M92 148 L146 148 L138 182 L100 182 Z" fill="#fff"/>
    <path d="M86 148 L152 148" stroke-width="2"/>`,
  balconyRail: `
    <circle cx="180" cy="56" r="22" fill="{soft}"/>
    <path d="M180 24 L180 30 M212 56 L206 56 M203 34 L199 38 M203 78 L199 74" stroke-width="2" opacity="0.6"/>
    <path d="M44 108 L200 108 M44 108 L44 170 M83 108 L83 170 M122 108 L122 170 M161 108 L161 170 M200 108 L200 170"/>
    <path d="M36 170 L208 170"/>
    <path d="M64 108 C64 92 76 88 80 76 C88 90 80 102 64 112 Z" fill="{soft}" stroke-width="2"/>`,
  washer: `
    <rect x="64" y="44" width="112" height="140" rx="12"/>
    <circle cx="120" cy="126" r="36" fill="{soft}"/>
    <circle cx="120" cy="126" r="22" stroke-width="2"/>
    <path d="M104 120 Q120 136 136 120" stroke-width="2"/>
    <circle cx="84" cy="62" r="4" fill="{accent}" stroke="none"/>
    <path d="M100 62 L136 62" stroke-width="2" opacity="0.6"/>
    <circle cx="156" cy="62" r="6" stroke-width="2"/>`,
  vacuum: `
    <path d="M148 36 L120 118" stroke-width="2"/>
    <path d="M142 30 L158 40" stroke-width="4"/>
    <rect x="96" y="112" width="44" height="52" rx="14" fill="{soft}"/>
    <path d="M76 176 L156 176 L148 162 L86 162 Z" fill="#fff"/>
    <path d="M64 118 L64 130 M58 124 L70 124 M180 96 L180 108 M174 102 L186 102" stroke-width="2" opacity="0.5"/>
    <path d="M56 182 L196 182" opacity="0.4"/>`,
  climate: `
    <rect x="52" y="56" width="136" height="44" rx="12" fill="{soft}"/>
    <path d="M64 86 L176 86" stroke-width="2" opacity="0.6"/>
    <path d="M76 116 Q84 128 76 140 Q68 152 76 164 M120 116 Q128 128 120 140 Q112 152 120 164 M164 116 Q172 128 164 140 Q156 152 164 164" stroke-width="2" opacity="0.6"/>
    <path d="M206 120 L206 140 M198 124 L214 136 M214 124 L198 136" stroke-width="2" opacity="0.6"/>`,
  bolt: `
    <circle cx="112" cy="110" r="62"/>
    <path d="M122 66 L92 116 L112 116 L102 154 L136 102 L114 102 Z" fill="{soft}"/>
    <path d="M186 140 C186 118 202 114 206 98 C216 116 208 134 186 148 Z" fill="{soft}" stroke-width="2"/>`,
  cable: `
    <circle cx="84" cy="112" r="34"/>
    <circle cx="84" cy="112" r="18" opacity="0.5"/>
    <path d="M118 112 Q150 112 150 140 L150 160" stroke-width="2"/>
    <rect x="130" y="160" width="76" height="24" rx="8" fill="{soft}"/>
    <path d="M148 160 L148 184 M170 160 L170 184 M190 160 L190 184" stroke-width="1.5" opacity="0.6"/>
    <path d="M84 78 L84 62 M76 62 L92 62" stroke-width="2"/>`,
  desk: `
    <rect x="64" y="52" width="112" height="70" rx="8"/>
    <rect x="74" y="62" width="92" height="50" rx="4" fill="{soft}"/>
    <path d="M120 122 L120 138 M96 138 L144 138" stroke-width="2"/>
    <path d="M40 158 L200 158"/>
    <path d="M52 158 L52 184 M188 158 L188 184" stroke-width="2"/>
    <path d="M162 144 L180 144 L178 158 L164 158 Z" stroke-width="2"/>`,
  chair: `
    <path d="M92 40 Q92 32 100 32 L140 32 Q148 32 148 40 L148 96 L92 96 Z" fill="{soft}"/>
    <path d="M84 108 L156 108" stroke-width="4"/>
    <path d="M92 96 L92 108 M148 96 L148 108" stroke-width="2"/>
    <path d="M120 108 L120 140"/>
    <path d="M120 140 L84 164 M120 140 L156 164 M120 140 L120 172" stroke-width="2"/>
    <circle cx="84" cy="168" r="5"/>
    <circle cx="156" cy="168" r="5"/>
    <circle cx="120" cy="176" r="5"/>
    <path d="M78 84 L92 84 M148 84 L162 84" stroke-width="2"/>`,
  vase: `
    <rect x="132" y="40" width="64" height="76" rx="6"/>
    <path d="M144 96 L160 72 L172 88 L184 64" stroke-width="2" opacity="0.6"/>
    <path d="M76 96 C60 116 60 146 76 166 Q90 176 104 166 C120 146 120 116 104 96 L104 84 L76 84 Z" fill="{soft}"/>
    <path d="M90 84 L90 60 M90 66 Q78 58 74 46 M90 66 Q102 58 106 46" stroke-width="2"/>
    <circle cx="74" cy="42" r="4"/>
    <circle cx="106" cy="42" r="4"/>
    <path d="M52 178 L196 178" opacity="0.4"/>`,
  frames: `
    <rect x="44" y="48" width="60" height="76" rx="6"/>
    <path d="M56 108 L74 84 L92 102" stroke-width="2" opacity="0.6"/>
    <circle cx="86" cy="66" r="5" stroke-width="1.5"/>
    <rect x="118" y="40" width="78" height="56" rx="6" fill="{soft}"/>
    <path d="M157 82 C147 72 151 58 157 64 C163 58 167 72 157 82 Z" stroke-width="2"/>
    <rect x="126" y="110" width="60" height="66" rx="6"/>
    <path d="M136 162 Q156 134 176 162" stroke-width="2" opacity="0.6"/>
    <rect x="44" y="138" width="66" height="40" rx="6" fill="{soft}"/>`,
  roller: `
    <rect x="56" y="52" width="96" height="34" rx="12" fill="{soft}"/>
    <path d="M152 69 L176 69 L176 96 L166 96 L166 122" stroke-width="2"/>
    <rect x="158" y="122" width="16" height="34" rx="6"/>
    <path d="M56 100 L152 100 L152 132 Q104 144 56 132 Z" fill="{accent}" fill-opacity="0.25" stroke="none"/>
    <path d="M72 140 L72 152 M120 144 L120 158" stroke-width="2" opacity="0.5"/>
    <path d="M196 44 L196 58 M189 51 L203 51" stroke-width="2" opacity="0.6"/>`,
  clock: `
    <circle cx="120" cy="104" r="58"/>
    <circle cx="120" cy="104" r="46" fill="{soft}" opacity="0.5" stroke="none"/>
    <path d="M120 52 L120 60 M120 148 L120 156 M68 104 L76 104 M164 104 L172 104" stroke-width="2"/>
    <path d="M120 104 L120 74 M120 104 L142 116" stroke-width="3"/>
    <circle cx="120" cy="104" r="4" fill="{accent}" stroke="none"/>
    <path d="M40 84 A88 88 0 0 1 52 60 M200 84 A88 88 0 0 0 188 60" stroke-width="2" opacity="0.4"/>`,
  bottle: `
    <path d="M104 58 L104 76 Q88 92 88 116 L88 160 Q88 176 104 176 L136 176 Q152 176 152 160 L152 116 Q152 92 136 76 L136 58 Z" fill="{soft}"/>
    <rect x="100" y="44" width="40" height="16" rx="6"/>
    <path d="M96 116 L112 116 M96 136 L108 136 M96 156 L112 156" stroke-width="1.5" opacity="0.5"/>
    <path d="M180 128 L208 128 L204 168 L184 168 Z" stroke-width="2"/>
    <path d="M196 96 C190 104 190 112 196 112 C202 112 202 104 196 96 Z" stroke-width="2"/>`,
};

/**
 * Ordered slug→motif rules; first match wins. Order is load-bearing —
 * verified so no two chapters within one theme share a motif.
 */
const motifRules = [
  [/explore/, 'compass'],
  [/bedding|linens|soft-layers|soft-furnishings|furnishings|cozy/, 'textiles'],
  [/bundle|-kits?$/, 'boxes'],
  [/under-|weekend|-save/, 'pricetag'],
  [/diya/, 'diya'],
  [/puja/, 'arch'],
  [/spiritual/, 'bell'],
  [/mattress/, 'mattress'],
  [/cot|kids-sleep/, 'crib'],
  [/monitor/, 'babymonitor'],
  [/last-minute/, 'clock'],
  [/hydration/, 'bottle'],
  [/recovery|calm-decor/, 'moon'],
  [/cooling|climate/, 'climate'],
  [/clean/, 'vacuum'],
  [/energy/, 'bolt'],
  [/cable/, 'cable'],
  [/vertical/, 'tallshelf'],
  [/storage|organis|wardrobe/, 'shelves'],
  [/planter|plant/, 'plant'],
  [/light|lamp/, 'lamp'],
  [/mats/, 'yogamat'],
  [/bed|sleep/, 'bed'],
  [/kids|toy/, 'blocks'],
  [/sports|active/, 'sportsball'],
  [/balcony|outdoor/, 'balconyRail'],
  [/gym|workout|fitness|fit-/, 'dumbbell'],
  [/dining/, 'dining'],
  [/serve|grill/, 'serveware'],
  [/cookware/, 'chopping'],
  [/kitchen/, 'cookware'],
  [/small-appliances|desk-appliances/, 'kettle'],
  [/appliance/, 'washer'],
  [/quiet|lounge/, 'armchair'],
  [/sofa|seating|living|furniture/, 'sofa'],
  [/desk|study|wfh/, 'desk'],
  [/chair/, 'chair'],
  [/decor|accents|statement|impress|minimal|gentle/, 'vase'],
  [/make-it-yours/, 'frames'],
  [/refresh/, 'roller'],
  [/compact|multi-use|one-room|tight/, 'floorplan'],
  [/gift|hamper/, 'gift'],
];

function pickChapterMotif(slug) {
  for (const [pattern, motif] of motifRules) {
    if (pattern.test(slug)) return motif;
  }
  return 'compass';
}

function pricetagLabel(slug) {
  const match = slug.match(/(\d{3,5})/);
  if (!match) return 'DEALS';
  return `\u20B9${Number(match[1]).toLocaleString('en-IN')}`;
}

/** Small top-left emblem hinting at the chapter kind. */
const kindMarks = {
  need: `
    <g transform="translate(26 24)" fill="none" stroke="{accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6">
      <path d="M2 14 L14 2 L34 2 L34 22 L22 34 L2 14 Z"/>
      <circle cx="27" cy="9" r="2.5" fill="{accent}" stroke="none"/>
    </g>`,
  category: `
    <g transform="translate(26 24)" fill="none" stroke="{accent}" stroke-width="2" stroke-linecap="round" opacity="0.6">
      <path d="M0 8 L34 8 M0 20 L34 20 M0 32 L34 32"/>
      <path d="M4 8 L4 2 M30 8 L30 2"/>
    </g>`,
  explore: `
    <g transform="translate(26 24)" fill="none" stroke="{accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.6">
      <circle cx="17" cy="17" r="16"/>
      <path d="M23 11 L19 19 L11 23 L15 15 Z" fill="{accent}" fill-opacity="0.3"/>
    </g>`,
};

function chapterSvg({ soft, accent }, slug) {
  const kind = inferChapterKind(slug);
  const motifName = pickChapterMotif(slug);
  const motifBody = chapterMotifs[motifName]
    .replaceAll('{accent}', accent)
    .replaceAll('{soft}', soft)
    .replaceAll('{label}', pricetagLabel(slug));
  const mark = injectArt(kindMarks[kind], accent, soft);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="58%" stop-color="${soft}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${soft}" stop-opacity="0.9"/>
    </linearGradient>
    ${gridPattern('grid')}
  </defs>
  <rect width="640" height="360" fill="url(#bg)"/>
  <rect width="640" height="360" fill="url(#grid)"/>
  <circle cx="472" cy="176" r="140" fill="${accent}" opacity="0.06"/>
  <circle cx="472" cy="176" r="140" fill="none" stroke="${accent}" stroke-opacity="0.16" stroke-width="1.5"/>
  <circle cx="472" cy="176" r="172" fill="none" stroke="${accent}" stroke-opacity="0.08" stroke-width="1.5"/>
  <path d="M96 296 L620 296" stroke="${accent}" stroke-opacity="0.25" stroke-width="2"/>
  <path d="M40 310 L600 310" stroke="${accent}" stroke-opacity="0.1" stroke-width="1.5"/>
  <path d="M604 0 L640 0 L640 36 Z" fill="${accent}" opacity="0.16"/>
  ${mark}
  <g transform="translate(352 76)" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    ${motifBody}
  </g>
  <!-- P3.2 chapter motif: ${slug} → ${motifName} (${kind}) -->
</svg>
`;
}

fs.mkdirSync(path.join(root, 'program'), { recursive: true });
fs.writeFileSync(path.join(root, 'program', 'hero-bg.svg'), heroSvg());

let chapterCount = 0;
for (const theme of themes) {
  const dir = path.join(root, theme.code);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'card-bg.svg'), cardSvg({ ...theme, code: theme.code }));

  const chaptersDir = path.join(dir, 'chapters');
  fs.mkdirSync(chaptersDir, { recursive: true });
  const slugs = new Set(
    fs
      .readdirSync(chaptersDir)
      .filter((f) => f.endsWith('-bg.svg'))
      .map((f) => f.replace(/-bg\.svg$/, '')),
  );
  slugs.add('explore');
  for (const slug of slugs) {
    fs.writeFileSync(path.join(chaptersDir, `${slug}-bg.svg`), chapterSvg(theme, slug));
    chapterCount += 1;
  }
}

console.log(
  `Wrote program/hero-bg.svg + 15 card-bg.svg + ${chapterCount} chapter tiles (P3.1 enterprise art)`,
);
