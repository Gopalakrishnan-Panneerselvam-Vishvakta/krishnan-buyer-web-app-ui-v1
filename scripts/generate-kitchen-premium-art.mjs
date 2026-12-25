/**
 * Kitchen & Dining premium SVG art pack — `market` fresh market menu.
 * Overwrites only `public/assets/categories-experience/kitchen-and-dining/**`.
 * Run: pnpm catx:kitchen:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'kitchen-and-dining');

const MARKER = 'kitchen-premium-market';
const FEEL_GOOD_ART_MARKER = 'kitchen-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'kitchen-feel-good-tile-v2';
const DEPRECATED_ORPHANS = [];

const P = {
  board: '#14351f',
  boardSoft: '#1b4227',
  green: '#15803d',
  greenBright: '#22c55e',
  mint: '#bbf7d0',
  cream: '#fefce8',
  chalk: '#f0fdf4',
  lemon: '#facc15',
  tomato: '#ef4444',
  carrot: '#fb923c',
};

const SLUGS = [
  'cookware',
  'dinnerware',
  'teaware-and-drinkware',
  'baking',
  'containers-and-carriers',
  'bar-glasses',
  'kitchen-cleaning',
  'kitchen-tools',
  'serveware',
  'kitchen-linen',
];

const LABELS = {
  cookware: 'Cookware',
  dinnerware: 'Dinnerware',
  'teaware-and-drinkware': 'Teaware & Drinkware',
  baking: 'Baking',
  'containers-and-carriers': 'Containers & Carriers',
  'bar-glasses': 'Bar Glasses',
  'kitchen-cleaning': 'Kitchen Cleaning',
  'kitchen-tools': 'Kitchen Tools',
  serveware: 'Serveware',
  'kitchen-linen': 'Kitchen Linen',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Market still-life vignettes — 320×200 local space, green-and-cream flat shapes. */
const VIGNETTES = {
  cookware: `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <path d="M84 112h100a50 26 0 0 1-100 0z" fill="${P.board}" stroke="${P.green}" stroke-width="2"/>
    <path d="M184 116h44" stroke="${P.board}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="134" cy="112" rx="50" ry="8" fill="${P.mint}"/>
    <path d="M104 88q4-12 0-20M134 84q4-12 0-20M164 88q4-12 0-20" stroke="${P.green}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.7"/>
    <circle cx="242" cy="142" r="18" fill="${P.tomato}" opacity="0.9"/>
    <path d="M242 124q4-8 10-8" stroke="${P.green}" stroke-width="2.4" fill="none"/>`,
  dinnerware: `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <circle cx="140" cy="118" r="46" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <circle cx="140" cy="118" r="30" fill="${P.chalk}" stroke="${P.mint}" stroke-width="3"/>
    <circle cx="140" cy="118" r="10" fill="${P.mint}"/>
    <rect x="206" y="86" width="10" height="64" rx="4" fill="${P.board}"/>
    <path d="M206 86q-8 12 0 24" fill="none" stroke="${P.board}" stroke-width="3"/>
    <rect x="230" y="86" width="8" height="64" rx="4" fill="${P.board}"/>
    <path d="M230 86v18h8V86" fill="${P.board}"/>
    <path d="M92 150h96" stroke="${P.green}" stroke-width="2" stroke-dasharray="3 6" opacity="0.7"/>`,
  'teaware-and-drinkware': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <path d="M92 110h64v34a20 20 0 0 1-20 20h-24a20 20 0 0 1-20-20z" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <path d="M156 118h14a12 12 0 0 1 0 24h-14" fill="none" stroke="${P.green}" stroke-width="2"/>
    <path d="M108 96q4-10 0-16M128 92q4-10 0-16" stroke="${P.green}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.7"/>
    <path d="M196 164v-44q0-24 24-24t24 24v10" fill="none" stroke="${P.board}" stroke-width="3"/>
    <path d="M196 120h56l-6 44h-44z" fill="${P.mint}" stroke="${P.green}" stroke-width="2"/>
    <circle cx="224" cy="96" r="5" fill="${P.lemon}"/>`,
  baking: `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <rect x="76" y="112" width="112" height="48" rx="10" fill="${P.cream}" stroke="${P.green}" stroke-width="2"/>
    <path d="M88 112v-14q22-16 44 0v14M132 112v-14q22-16 44 0v14" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <circle cx="110" cy="136" r="4" fill="${P.carrot}"/>
    <circle cx="146" cy="140" r="4" fill="${P.tomato}"/>
    <circle cx="168" cy="132" r="4" fill="${P.carrot}"/>
    <path d="M216 90v52M216 90q-16 4-16 20t16 12M216 90q16 4 16 20t-16 12" fill="none" stroke="${P.board}" stroke-width="3" stroke-linecap="round"/>
    <path d="M204 158h24" stroke="${P.board}" stroke-width="3" stroke-linecap="round"/>`,
  'containers-and-carriers': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <rect x="82" y="94" width="52" height="68" rx="8" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <rect x="82" y="86" width="52" height="14" rx="7" fill="${P.green}"/>
    <rect x="94" y="116" width="28" height="24" rx="4" fill="${P.mint}"/>
    <rect x="148" y="106" width="56" height="56" rx="8" fill="${P.chalk}" stroke="${P.green}" stroke-width="2"/>
    <rect x="148" y="98" width="56" height="14" rx="7" fill="${P.board}"/>
    <path d="M162 128h28M162 142h28" stroke="${P.green}" stroke-width="2" opacity="0.6"/>
    <rect x="216" y="86" width="36" height="76" rx="8" fill="${P.mint}" stroke="${P.green}" stroke-width="2"/>
    <path d="M224 86v-8h20v8" fill="none" stroke="${P.green}" stroke-width="2.4"/>
    <path d="M216 112h36M216 136h36" stroke="${P.green}" stroke-width="2"/>`,
  'bar-glasses': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <path d="M92 84l20 44v30M132 84l-20 44" fill="none" stroke="${P.board}" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 84h24" stroke="${P.board}" stroke-width="3" stroke-linecap="round"/>
    <path d="M104 162h16" stroke="${P.board}" stroke-width="3" stroke-linecap="round"/>
    <rect x="152" y="96" width="30" height="66" rx="6" fill="${P.mint}" stroke="${P.green}" stroke-width="2"/>
    <path d="M152 120h30" stroke="${P.green}" stroke-width="2"/>
    <circle cx="167" cy="110" r="4" fill="${P.lemon}"/>
    <rect x="200" y="70" width="26" height="92" rx="10" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <rect x="206" y="58" width="14" height="18" rx="4" fill="${P.green}"/>
    <rect x="204" y="96" width="18" height="26" rx="3" fill="${P.mint}"/>
    <path d="M238 130q10-8 18 0q-8 10-18 0z" fill="${P.lemon}" stroke="${P.carrot}" stroke-width="1.6"/>`,
  'kitchen-cleaning': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <path d="M84 96h72v66H84z" fill="none" stroke="${P.board}" stroke-width="3"/>
    <path d="M92 96v66M104 96v66M116 96v66M128 96v66M140 96v66" stroke="${P.board}" stroke-width="2" opacity="0.6"/>
    <circle cx="112" cy="82" r="20" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <path d="M100 82h24M112 70v24" stroke="${P.mint}" stroke-width="3"/>
    <rect x="180" y="96" width="26" height="66" rx="6" fill="${P.mint}" stroke="${P.green}" stroke-width="2"/>
    <path d="M186 96v-12l14-6v18" fill="${P.green}"/>
    <path d="M172 84l10 8" stroke="${P.greenBright}" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="218" y="118" width="38" height="44" rx="8" fill="${P.cream}" stroke="${P.green}" stroke-width="2"/>
    <path d="M226 130q10 8 22 0M226 144q10 8 22 0" stroke="${P.green}" stroke-width="2" fill="none" opacity="0.7"/>`,
  'kitchen-tools': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <rect x="78" y="92" width="104" height="70" rx="10" fill="${P.cream}" stroke="${P.green}" stroke-width="2"/>
    <circle cx="102" cy="112" r="7" fill="none" stroke="${P.green}" stroke-width="2"/>
    <path d="M92 150q30-16 78-8" stroke="${P.green}" stroke-width="2" stroke-dasharray="3 5" fill="none" opacity="0.7"/>
    <path d="M204 66l14 58q2 12-8 14t-14-10z" fill="#fff" stroke="${P.board}" stroke-width="2.4"/>
    <rect x="212" y="132" width="12" height="30" rx="5" fill="${P.board}"/>
    <path d="M244 84v50M244 84q-10 2-10 14t10 10M244 84q10 2 10 14t-10 10" fill="none" stroke="${P.board}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M238 152h12" stroke="${P.board}" stroke-width="2.6" stroke-linecap="round"/>`,
  serveware: `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <path d="M76 140h168" stroke="${P.board}" stroke-width="3" stroke-linecap="round"/>
    <path d="M96 140a64 34 0 0 1 128 0" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <circle cx="160" cy="104" r="7" fill="${P.green}"/>
    <ellipse cx="160" cy="146" rx="92" ry="7" fill="${P.mint}" stroke="${P.green}" stroke-width="1.6"/>
    <path d="M118 160q42 12 84 0" stroke="${P.green}" stroke-width="2" stroke-dasharray="3 6" fill="none" opacity="0.7"/>`,
  'kitchen-linen': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.mint}" opacity="0.5"/>
    <path d="M108 76h60l8 20v66h-76V96z" fill="${P.chalk}" stroke="${P.green}" stroke-width="2"/>
    <path d="M108 76q30-18 60 0" fill="none" stroke="${P.green}" stroke-width="2"/>
    <rect x="122" y="118" width="32" height="24" rx="4" fill="${P.mint}" stroke="${P.green}" stroke-width="1.6"/>
    <path d="M138 76v-12" stroke="${P.green}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M196 92q26-10 44 8q-6 26-30 24q-18-2-14-32z" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <path d="M204 100q16-6 28 6" stroke="${P.mint}" stroke-width="3" fill="none"/>
    <rect x="196" y="130" width="52" height="32" rx="6" fill="${P.cream}" stroke="${P.green}" stroke-width="2"/>
    <path d="M204 138h36M204 148h36" stroke="${P.green}" stroke-width="1.8" stroke-dasharray="2 5" opacity="0.7"/>`,
};

function defs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-board" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1b4227"/>
      <stop offset="60%" stop-color="${P.board}"/>
      <stop offset="100%" stop-color="#0f2917"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-fresh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f0fdf4"/>
      <stop offset="55%" stop-color="${P.cream}"/>
      <stop offset="100%" stop-color="#ecfccb"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-chalkwash" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${P.mint}" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="${P.mint}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

/** Produce band — leaves, lemons, tomatoes strung along the bottom. */
function produceBand(w, h) {
  const items = [];
  const n = Math.round(w / 130);
  for (let i = 0; i < n; i += 1) {
    const x = 60 + i * 130;
    const kind = i % 3;
    if (kind === 0) {
      items.push(`<path d="M${x} ${h - 34}q-14 2-16 16q12 2 16-16z" fill="${P.green}" opacity="0.75"/>`);
    } else if (kind === 1) {
      items.push(`<circle cx="${x}" cy="${h - 26}" r="9" fill="${P.tomato}" opacity="0.8"/><path d="M${x} ${h - 35}q3-5 7-5" stroke="${P.green}" stroke-width="2" fill="none"/>`);
    } else {
      items.push(`<ellipse cx="${x}" cy="${h - 26}" rx="11" ry="7" fill="${P.lemon}" opacity="0.85"/>`);
    }
  }
  return `
  <path d="M0 ${h - 56}q${w * 0.25} -18 ${w * 0.5} 0t${w * 0.5} -4V${h}H0z" fill="${P.mint}" opacity="0.4"/>
  ${items.join('\n  ')}`;
}

/** Bright gather-table still-life — counter, stacked plates, herb jar. 460×230 local space. */
function gatherTableScene() {
  return `
    <ellipse cx="230" cy="222" rx="220" ry="11" fill="${P.mint}" opacity="0.55"/>
    <rect x="28" y="148" width="404" height="18" rx="6" fill="#d6c4a8" opacity="0.95"/>
    <rect x="36" y="132" width="388" height="18" rx="6" fill="#e8dcc8"/>
    <circle cx="118" cy="118" r="44" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <circle cx="118" cy="118" r="28" fill="${P.chalk}" stroke="${P.mint}" stroke-width="3"/>
    <circle cx="118" cy="118" r="9" fill="${P.mint}"/>
    <rect x="176" y="96" width="88" height="52" rx="8" fill="${P.cream}" stroke="${P.green}" stroke-width="2"/>
    <path d="M176 118h88M176 132h88" stroke="${P.mint}" stroke-width="5"/>
    <path d="M284 88h52v62H284z" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <path d="M284 104h52M284 120h52" stroke="${P.mint}" stroke-width="4"/>
    <path d="M352 92q26-10 44 8q-6 26-30 24q-18-2-14-32z" fill="#fff" stroke="${P.green}" stroke-width="2"/>
    <path d="M360 100q16-6 28 6" stroke="${P.mint}" stroke-width="3" fill="none"/>
    <circle cx="392" cy="156" r="16" fill="${P.lemon}" stroke="${P.carrot}" stroke-width="1.6"/>
    <path d="M392 140q4-8 10-8" stroke="${P.green}" stroke-width="2" fill="none"/>`;
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function vignetteGroup(slug, inner, scale, tx, ty) {
  return `
  <g id="${MARKER}" data-kitchen-premium-art="v1" data-collection="${slug}">
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      ${inner}
    </g>
  </g>`;
}

function heroSvg(label, slug, inner, options = {}) {
  const { hubBanner = false } = options;
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  if (hubBanner) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-fresh)"/>
  <circle cx="${W - 260}" cy="90" r="210" fill="url(#hero-chalkwash)"/>
  <circle cx="${W - 260}" cy="90" r="44" fill="${P.lemon}" opacity="0.75"/>
  ${produceBand(W, H)}
  <g id="${MARKER}" data-kitchen-premium-art="v1" data-collection="${slug}">
    <g transform="translate(520 250) scale(1.08)" opacity="0.98">${gatherTableScene()}</g>
    <g transform="translate(980 290) scale(0.82)" opacity="0.88">${gatherTableScene()}</g>
  </g>${feelGoodArtFooter()}
</svg>`;
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-fresh)"/>
  ${produceBand(W, H)}
  ${vignetteGroup(slug, inner, 1.35, 780, 130)}${feelGoodArtFooter()}
</svg>`;
}

/** Compact spotlight card for feel-good course trio (Phase 1 art; wired Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 640;
  const H = 360;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(`spot-${slug}`)}
  <rect width="${W}" height="${H}" fill="url(#spot-${slug}-fresh)"/>
  <circle cx="${W - 120}" cy="72" r="120" fill="url(#spot-${slug}-chalkwash)"/>
  <circle cx="${W - 120}" cy="72" r="28" fill="${P.lemon}" opacity="0.85"/>
  ${produceBand(W, H)}
  ${vignetteGroup(slug, inner, 1.05, 130, 72)}${feelGoodArtFooter()}
</svg>`;
}

/** Compact chapter icon for feel-good pick-a-course strip (Phase 2) — squircle plate frame. */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 240;
  const H = 240;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(`icon-${slug}`)}
  <rect width="${W}" height="${H}" fill="url(#icon-${slug}-fresh)" rx="52"/>
  <circle cx="196" cy="44" r="56" fill="url(#icon-${slug}-chalkwash)"/>
  <circle cx="196" cy="44" r="12" fill="${P.lemon}" opacity="0.75"/>
  ${vignetteGroup(slug, inner, 0.58, 20, 32)}${feelGoodArtFooter()}
</svg>`;
}

function tileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('tile')}
  <rect width="${W}" height="${H}" fill="url(#tile-fresh)"/>
  ${produceBand(W, H)}
  ${vignetteGroup(slug, inner, 1.1, 190, 120)}
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${P.green}" opacity="0.8"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

function write(rel, content) {
  const filePath = path.join(outRoot, rel);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function removeDeprecatedOrphans() {
  const removed = [];
  for (const rel of DEPRECATED_ORPHANS) {
    const filePath = path.join(outRoot, rel);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      removed.push(rel);
    }
  }
  return removed;
}

const orphansRemoved = removeDeprecatedOrphans();

let files = 0;
write('hero-bg.svg', heroSvg('Kitchen & Dining', 'hub', '', { hubBanner: true }));
write('tile-bg.svg', tileSvg('Market menu collections', 'hub-tile', gatherTableScene()));
write(
  'hero-spot-cookware.svg',
  heroSpotSvg('cookware', 'Cookware', VIGNETTES.cookware),
);
write(
  'hero-spot-dinnerware.svg',
  heroSpotSvg('dinnerware', 'Dinnerware', VIGNETTES.dinnerware),
);
write(
  'hero-spot-serveware.svg',
  heroSpotSvg('serveware', 'Serveware', VIGNETTES.serveware),
);
files += 5;

for (const slug of SLUGS) {
  const label = LABELS[slug];
  const inner = VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, heroSvg(label, slug, inner));
  write(`collections/${slug}-bg.svg`, tileSvg(label, slug, inner));
  write(`collections/${slug}-icon.svg`, chapterIconSvg(slug, label, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'kitchen-premium-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      slugs: SLUGS,
    },
    null,
    2,
  ),
);
