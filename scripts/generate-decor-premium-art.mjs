/**
 * Home Décor premium SVG art pack — `gallery` curated gallery wall.
 * Warm paper walls hung with walnut-framed still lifes.
 * Overwrites only `public/assets/categories-experience/home-decor/**`.
 * Run: pnpm catx:decor:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'home-decor');

const P = {
  paper: '#faf6f1',
  paperDeep: '#f2eadf',
  rose: '#be123c',
  roseSoft: '#fda4af',
  blush: '#fdf1f2',
  walnut: '#7c4a3a',
  walnutDeep: '#5d372b',
  gold: '#d4a373',
  green: '#4d7c0f',
  ink: '#431407',
};

const SLUGS = [
  'wall-decor',
  'clocks-and-mirrors',
  'candles-and-fragrance',
  'artificial-plants-and-flowers',
  'vases-and-planters',
  'tabletop-decor',
  'festive-decor',
  'soft-decor-accents',
  'decorative-storage',
  'garden-decor',
];

const LABELS = {
  'wall-decor': 'Wall Decor',
  'clocks-and-mirrors': 'Clocks & Mirrors',
  'candles-and-fragrance': 'Candles & Fragrance',
  'artificial-plants-and-flowers': 'Artificial Plants & Flowers',
  'vases-and-planters': 'Vases & Planters',
  'tabletop-decor': 'Tabletop Decor',
  'festive-decor': 'Festive Decor',
  'soft-decor-accents': 'Soft Decor Accents',
  'decorative-storage': 'Decorative Storage',
  'garden-decor': 'Garden Decor',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Curated still-life vignettes — 320×220 local space, rose/walnut objects. */
const VIGNETTES = {
  'wall-decor': `
    <rect x="70" y="46" width="80" height="104" fill="${P.blush}" stroke="${P.walnut}" stroke-width="8"/>
    <path d="M86 122l22-30l18 22l14-16l20 24z" fill="${P.rose}" opacity="0.75"/>
    <circle cx="102" cy="78" r="9" fill="${P.gold}"/>
    <rect x="176" y="60" width="66" height="66" fill="#fff" stroke="${P.gold}" stroke-width="6"/>
    <circle cx="209" cy="93" r="20" fill="${P.roseSoft}" opacity="0.8"/>
    <rect x="176" y="142" width="66" height="40" fill="${P.blush}" stroke="${P.walnut}" stroke-width="5"/>
    <path d="M186 168q22-18 46 0" stroke="${P.rose}" stroke-width="3" fill="none"/>`,
  'clocks-and-mirrors': `
    <circle cx="120" cy="100" r="52" fill="#fff" stroke="${P.walnut}" stroke-width="8"/>
    <circle cx="120" cy="100" r="42" fill="${P.blush}"/>
    <path d="M120 100V70M120 100l20 14" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="100" r="4" fill="${P.rose}"/>
    <ellipse cx="226" cy="104" rx="34" ry="52" fill="#e8f1f2" stroke="${P.gold}" stroke-width="7"/>
    <path d="M212 74q-10 24 0 52" stroke="#fff" stroke-width="5" fill="none" opacity="0.8"/>`,
  'candles-and-fragrance': `
    <rect x="92" y="112" width="30" height="64" rx="4" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.6"/>
    <path d="M107 112v-12" stroke="${P.walnut}" stroke-width="3"/>
    <path d="M107 92q-7 6 0 12q7-6 0-12z" fill="${P.gold}"/>
    <rect x="140" y="96" width="38" height="80" rx="6" fill="#fff" stroke="${P.gold}" stroke-width="2.6"/>
    <path d="M159 96v-14" stroke="${P.walnut}" stroke-width="3"/>
    <path d="M159 74q-8 7 0 14q8-7 0-14z" fill="${P.rose}"/>
    <path d="M204 176v-58q0-14 14-14t14 14v10" fill="none" stroke="${P.walnut}" stroke-width="3"/>
    <rect x="196" y="128" width="44" height="48" rx="8" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.6"/>
    <path d="M206 118q6-18 24-22M214 122q4-12 16-16" stroke="${P.gold}" stroke-width="2.4" fill="none" opacity="0.8"/>`,
  'artificial-plants-and-flowers': `
    <path d="M120 176v-52M120 130q-22-8-26-32q26 2 26 32zM120 118q22-10 24-36q-26 4-24 36z" fill="none" stroke="${P.green}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="94" cy="96" r="7" fill="${P.rose}"/><circle cx="146" cy="80" r="7" fill="${P.roseSoft}"/>
    <path d="M100 176h40l-6 20h-28z" fill="${P.walnut}"/>
    <path d="M196 176v-40M196 144q-16-6-18-24q18 2 18 24zM196 138q16-8 18-26q-18 2-18 26z" fill="none" stroke="${P.green}" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="212" cy="110" r="6" fill="${P.gold}"/>
    <path d="M180 176h32l-5 16h-22z" fill="${P.gold}"/>`,
  'vases-and-planters': `
    <path d="M104 88q-18 34 0 56q10 12 26 0q18-22 0-56q-12-10-26 0z" fill="${P.rose}" opacity="0.85"/>
    <path d="M117 88v-18M107 74q10-6 20 0" stroke="${P.green}" stroke-width="3" fill="none"/>
    <circle cx="117" cy="64" r="6" fill="${P.roseSoft}"/>
    <path d="M170 108h52l-8 68h-36z" fill="${P.blush}" stroke="${P.walnut}" stroke-width="3"/>
    <path d="M196 108v-22M186 94q10-8 20 0" stroke="${P.green}" stroke-width="3.4" fill="none"/>
    <path d="M162 100h68" stroke="${P.walnut}" stroke-width="4" stroke-linecap="round"/>`,
  'tabletop-decor': `
    <path d="M76 168h168" stroke="${P.walnut}" stroke-width="5" stroke-linecap="round"/>
    <path d="M104 168v-44q0-10 10-10t10 10v44" fill="${P.gold}"/>
    <circle cx="114" cy="102" r="11" fill="${P.gold}"/>
    <rect x="148" y="128" width="52" height="40" rx="4" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.6"/>
    <circle cx="174" cy="148" r="10" fill="${P.rose}" opacity="0.7"/>
    <path d="M216 168l14-46l14 46" fill="none" stroke="${P.walnut}" stroke-width="3.4"/>
    <circle cx="230" cy="112" r="8" fill="${P.roseSoft}"/>`,
  'festive-decor': `
    <path d="M64 64q96 44 192 0" fill="none" stroke="${P.gold}" stroke-width="3"/>
    <path d="M96 76l8 18l-16 0zM144 90l8 18l-16 0zM192 90l8 18l-16 0zM232 76l8 18l-16 0z" fill="${P.rose}" opacity="0.85"/>
    <circle cx="120" cy="84" r="5" fill="${P.gold}"/><circle cx="168" cy="94" r="5" fill="${P.gold}"/><circle cx="214" cy="86" r="5" fill="${P.gold}"/>
    <path d="M128 176v-36q0-16 32-16t32 16v36" fill="none" stroke="${P.walnut}" stroke-width="3.4"/>
    <path d="M136 150q24 12 48 0" stroke="${P.rose}" stroke-width="3" fill="none"/>
    <circle cx="160" cy="166" r="9" fill="${P.gold}"/>`,
  'soft-decor-accents': `
    <path d="M80 120q0-24 40-24t40 24v44H80z" fill="${P.roseSoft}" opacity="0.8"/>
    <path d="M92 112q28-14 56 0" stroke="#fff" stroke-width="3" fill="none" opacity="0.7"/>
    <path d="M80 164h80" stroke="${P.rose}" stroke-width="3"/>
    <rect x="180" y="96" width="64" height="68" rx="10" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.6"/>
    <path d="M188 112h48M188 128h48M188 144h48" stroke="${P.roseSoft}" stroke-width="4" opacity="0.8"/>
    <path d="M244 96l14-10M244 164l14 10" stroke="${P.gold}" stroke-width="3" stroke-linecap="round"/>`,
  'decorative-storage': `
    <path d="M84 108h72v66H84z" fill="${P.gold}" opacity="0.85"/>
    <path d="M84 120h72M84 136h72M84 152h72" stroke="${P.walnut}" stroke-width="3" opacity="0.6"/>
    <path d="M100 108q20-16 40 0" fill="none" stroke="${P.walnut}" stroke-width="3.6"/>
    <rect x="176" y="96" width="60" height="42" rx="6" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.6"/>
    <rect x="176" y="144" width="60" height="34" rx="6" fill="#fff" stroke="${P.walnut}" stroke-width="2.6"/>
    <circle cx="206" cy="117" r="4" fill="${P.rose}"/><circle cx="206" cy="161" r="4" fill="${P.walnut}"/>`,
  'garden-decor': `
    <path d="M60 180h200" stroke="${P.green}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    <path d="M96 180v-56M96 136q-18-6-20-28q20 2 20 28zM96 130q18-8 20-30q-20 4-20 30z" fill="none" stroke="${P.green}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M82 180h28l-4 14h-20z" fill="${P.walnut}"/>
    <circle cx="170" cy="132" r="22" fill="${P.paperDeep}" stroke="${P.walnut}" stroke-width="3"/>
    <path d="M160 126q10-10 20 0M164 140h12" stroke="${P.walnut}" stroke-width="2.6" fill="none"/>
    <path d="M158 154h24l-4 26h-16z" fill="${P.paperDeep}" stroke="${P.walnut}" stroke-width="2.6"/>
    <path d="M222 180v-34" stroke="${P.walnut}" stroke-width="4"/>
    <path d="M210 146h24l-4-12h-16z" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.4"/>
    <circle cx="222" cy="140" r="5" fill="${P.gold}"/>`,
};

function defs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-paper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffdf9"/>
      <stop offset="55%" stop-color="${P.paper}"/>
      <stop offset="100%" stop-color="${P.paperDeep}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-mat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fffdf9"/>
      <stop offset="100%" stop-color="${P.blush}"/>
    </linearGradient>
  </defs>`;
}

const MARKER = 'decor-premium-gallery';
const FEEL_GOOD_ART_MARKER = 'decor-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'decor-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'decor-feel-good-icon-v2';
const DEPRECATED_ORPHANS = [];

function feelGoodArtFooter(marker = FEEL_GOOD_ART_MARKER) {
  return `\n  <!-- ${marker} -->`;
}

/** Styled console shelf — vases, frames, candles on warm cream (560×320 local). */
function styledShelfVignette(idPrefix) {
  return `
    <path d="M0 296h520" stroke="${P.walnut}" stroke-width="4" opacity="0.35"/>
    <path d="M40 296h440" stroke="${P.walnutDeep}" stroke-width="6" stroke-linecap="round"/>
    <path d="M48 296v-8h404v8" fill="${P.paperDeep}" stroke="${P.walnut}" stroke-width="2"/>
    ${framed(36, 48, 92, 78, `<circle cx="46" cy="39" r="14" fill="${P.roseSoft}"/><path d="M20 62l24-28l18 20l14-16l16 18z" fill="${P.rose}" opacity="0.72"/>`, 7)}
    <path d="M168 128h36v-52q0-10 18-10t18 10v52" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.6"/>
    <path d="M186 76v-12" stroke="${P.walnut}" stroke-width="3"/>
    <path d="M186 58q-7 6 0 12q7-6 0-12z" fill="${P.gold}"/>
    <rect x="228" y="108" width="44" height="56" rx="4" fill="${P.blush}" stroke="${P.rose}" stroke-width="2.4"/>
    <path d="M250 108v-10" stroke="${P.walnut}" stroke-width="2.6"/>
    <path d="M250 92q-6 5 0 10q6-5 0-10z" fill="${P.gold}"/>
    ${framed(312, 56, 88, 72, `<path d="M14 58l22-30l18 22l14-16l20 24z" fill="${P.rose}" opacity="0.75"/>`, 7)}
    <path d="M428 128h44l-8 68h-28z" fill="${P.gold}" opacity="0.85"/>
    <circle cx="450" cy="96" r="10" fill="${P.rose}"/>
    <path d="M444 88q6-14 12 0" stroke="${P.green}" stroke-width="2.4" fill="none"/>`;
}

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Home Decor">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-paper)"/>
  <ellipse cx="320" cy="480" rx="360" ry="64" fill="${P.blush}" opacity="0.45"/>
  <ellipse cx="1120" cy="460" rx="300" ry="58" fill="${P.roseSoft}" opacity="0.35"/>
  <g id="${MARKER}" data-decor-premium-art="v1" data-decor-feel-good-art-v2="style-shelf-panorama" data-collection="hub">
    <g transform="translate(48 120) scale(1.08)">${styledShelfVignette('hero').replaceAll('url(#GRAD-mat)', 'url(#hero-mat)')}</g>
    <g transform="translate(720 150) scale(0.98)" opacity="0.96">${styledShelfVignette('hero').replaceAll('url(#GRAD-mat)', 'url(#hero-mat)')}</g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

function framed(x, y, w, h, inner, frameW = 10) {
  return `
    <g transform="translate(${x} ${y})">
      <rect x="${-frameW}" y="${-frameW}" width="${w + frameW * 2}" height="${h + frameW * 2}" fill="${P.walnut}" stroke="${P.walnutDeep}" stroke-width="2"/>
      <rect width="${w}" height="${h}" fill="url(#GRAD-mat)"/>
      ${inner}
    </g>`;
}

/** Asymmetric gallery wall — mixed frames + pedestal. 560×320 local. */
function galleryWall() {
  return `
    <path d="M0 296h560" stroke="${P.walnut}" stroke-width="4" opacity="0.4"/>
    ${framed(30, 34, 150, 110, `<path d="M14 88l38-46l30 34l22-24l32 36z" fill="${P.rose}" opacity="0.72"/><circle cx="40" cy="34" r="12" fill="${P.gold}"/>`)}
    ${framed(226, 20, 104, 138, `<path d="M52 22q-30 44 0 74q14 16 30 0q22-30 0-74q-16-12-30 0z" fill="${P.rose}" opacity="0.8" transform="translate(0 14)"/>`, 8)}
    ${framed(376, 44, 150, 96, `<circle cx="46" cy="48" r="28" fill="${P.roseSoft}" opacity="0.85"/><path d="M92 76q22-40 44-8" stroke="${P.green}" stroke-width="4" fill="none"/>`)}
    ${framed(70, 186, 108, 76, `<path d="M20 56q34-30 68 0" stroke="${P.gold}" stroke-width="5" fill="none"/><circle cx="54" cy="30" r="10" fill="${P.rose}"/>`, 8)}
    ${framed(236, 196, 88, 66, `<circle cx="44" cy="33" r="20" fill="#fff" stroke="${P.walnut}" stroke-width="4"/><path d="M44 33V19M44 33l10 8" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>`, 7)}
    <path d="M400 296v-70h84v70" fill="${P.paperDeep}" stroke="${P.walnut}" stroke-width="3"/>
    <path d="M418 226q-14 26 0 40q8 8 20 0q14-14 0-40q-10-8-20 0z" fill="${P.rose}" opacity="0.85" transform="translate(12 -18)"/>
    <path d="M452 208v-14M444 200q8-6 16 0" stroke="${P.green}" stroke-width="3" fill="none"/>`;
}

function feelGoodVignetteGroup(idPrefix, slug, inner, scale, tx, ty) {
  const scoped = inner.replaceAll('url(#GRAD-mat)', `url(#${idPrefix}-mat)`);
  return `
  <g id="${MARKER}" data-decor-premium-art="v1" data-decor-feel-good-art-v2="collection-vignette" data-collection="${slug}">
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      ${scoped}
    </g>
  </g>`;
}

/** Chapter hero — matted vignette on warm paper, no baked text (feel-good v2). */
function feelGoodHeroSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  const id = `hero-${slug}`;
  const scoped = inner.replaceAll('url(#GRAD-mat)', `url(#${id}-mat)`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-paper)"/>
  <ellipse cx="320" cy="480" rx="360" ry="64" fill="${P.blush}" opacity="0.4"/>
  <ellipse cx="1120" cy="460" rx="300" ry="58" fill="${P.roseSoft}" opacity="0.3"/>
  <g id="${MARKER}" data-decor-premium-art="v1" data-decor-feel-good-art-v2="collection-vignette" data-collection="${slug}">
    <g transform="translate(760 120)">
      <rect x="-12" y="-12" width="524" height="404" fill="${P.walnut}" stroke="${P.walnutDeep}" stroke-width="2"/>
      <rect width="500" height="380" fill="url(#${id}-mat)"/>
      <g transform="translate(8 8) scale(1.45)">
        ${scoped}
      </g>
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Hub mosaic tile backdrop — gallery wall vignette (feel-good v2). */
function feelGoodHubTileSvg() {
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Curated gallery collections">
  ${defs('tile')}
  <rect width="${W}" height="${H}" fill="url(#tile-paper)"/>
  <rect x="150" y="50" width="500" height="380" fill="${P.walnut}"/>
  <rect x="166" y="66" width="468" height="348" fill="url(#tile-mat)"/>
  <g id="${MARKER}" data-decor-premium-art="v1" data-decor-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(190 110) scale(1.3)">${galleryWall().replaceAll('url(#GRAD-mat)', 'url(#tile-mat)')}</g>
  </g>
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${P.walnut}" opacity="0.85"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Collection tile bg — walnut mat frame, no baked text (feel-good v2). */
function feelGoodTileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  const id = `tile-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-paper)"/>
  <rect x="150" y="50" width="500" height="380" fill="${P.walnut}"/>
  <rect x="166" y="66" width="468" height="348" fill="url(#${id}-mat)"/>
  ${feelGoodVignetteGroup(id, slug, inner, 1.3, 190, 110)}
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${P.walnut}" opacity="0.85"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Portrait mat-frame spotlight card for feel-good frame duo (Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 480;
  const H = 560;
  const id = `spot-${slug}`;
  const scoped = inner.replaceAll('url(#GRAD-mat)', `url(#${id}-mat)`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-paper)"/>
  <ellipse cx="240" cy="520" rx="200" ry="28" fill="${P.blush}" opacity="0.55"/>
  <g id="${MARKER}" data-decor-premium-art="v1" data-decor-feel-good-art-v2="frame-spotlight" data-collection="${slug}">
    <g transform="translate(72 72)">
      <rect x="-14" y="-14" width="364" height="404" fill="${P.walnut}" stroke="${P.walnutDeep}" stroke-width="2"/>
      <rect width="336" height="376" fill="url(#${id}-mat)"/>
      <g transform="translate(8 8) scale(1.05)">
        ${scoped}
      </g>
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Picture-frame portrait icon for browse-corners strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 240;
  const H = 280;
  const id = `icon-${slug}`;
  const scoped = inner.replaceAll('url(#GRAD-mat)', `url(#${id}-mat)`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-paper)"/>
  <g id="${MARKER}" data-decor-premium-art="v1" data-decor-feel-good-art-v2="picture-frame-icon" data-collection="${slug}">
    <g transform="translate(28 24)">
      <rect x="-10" y="-10" width="204" height="252" fill="${P.walnut}" stroke="${P.walnutDeep}" stroke-width="2"/>
      <rect width="184" height="232" fill="url(#${id}-mat)"/>
      <g transform="translate(12 12) scale(0.52)">
        ${scoped}
      </g>
    </g>
  </g>${feelGoodArtFooter(FEEL_GOOD_ICON_MARKER)}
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
write('hero-bg.svg', feelGoodHubBannerSvg());
write('tile-bg.svg', feelGoodHubTileSvg());
write(
  'hero-spot-dress-the-wall.svg',
  heroSpotSvg('dress-the-wall', 'Dress the wall', VIGNETTES['wall-decor']),
);
write(
  'hero-spot-style-the-surface.svg',
  heroSpotSvg('style-the-surface', 'Style the surface', VIGNETTES['tabletop-decor']),
);
files += 4;

for (const slug of SLUGS) {
  const label = LABELS[slug];
  const inner = VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, feelGoodHeroSvg(label, slug, inner));
  write(`collections/${slug}-bg.svg`, feelGoodTileSvg(label, slug, inner));
  write(`collections/${slug}-icon.svg`, chapterIconSvg(slug, label, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'decor-premium-art-v2-feel-good',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      feelGoodHeroSpots: ['hero-spot-dress-the-wall.svg', 'hero-spot-style-the-surface.svg'],
      feelGoodChapterIcons: SLUGS.map((s) => `collections/${s}-icon.svg`),
      slugs: SLUGS,
    },
    null,
    2,
  ),
);
