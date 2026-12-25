/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-decor-feel-good-phase0.mjs
 * @see DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uiRoot = path.join(__dirname, '..');
const repoRoot = path.join(uiRoot, '..');
const lockPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'decor',
  'decorPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'home-decor.theme.ts',
);
const shellPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentExperienceShell.tsx',
);
const hubLayoutConfigPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hubLayoutConfig.ts',
);
const mosaicPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SubsectionMosaic.tsx',
);
const hubViewPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHubView.tsx',
);
const heroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hub-hero-variants',
  'GalleryHero.tsx',
);
const frameSpotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DecorFrameSpotlightDuo.tsx',
);
const browseCornersPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DecorBrowseCornersStrip.tsx',
);
const assetsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'departmentAssets.ts',
);
const tokensPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'department-experience-tokens.css',
);
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'home-decor');
const planPath = path.join(repoRoot, 'DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md');
const catalogPath = path.join(repoRoot, 'CATEGORIES-EXPERIENCE-CATALOG.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const frameSpotlightText = fs.readFileSync(frameSpotlightPath, 'utf8');
const browseCornersText = fs.readFileSync(browseCornersPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const errors = [];

const requiredExports = [
  'DECOR_L1_CODE',
  'DECOR_HUB_SECTION_STACK',
  'DECOR_HOME_ALIGNMENT',
  'DECOR_FRAME_SPOTLIGHT_DUO',
  'DECOR_STYLE_PROMISES',
  'DECOR_STYLE_CONFIDENCE_BAND',
  'DECOR_SIGNATURE_RAIL_LOCK',
  'DECOR_FRESH_STYLING_RAILS',
  'DECOR_CURATED_EDITORIAL_PAIR',
  'DECOR_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'browseCornersLinkLabel:',
  'browseCornersStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'browseCornersIconShape:',
  'decorFeelGoodHubEnabled',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`decorPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'style-shelf-hero',
  'frame-spotlight-duo',
  'browse-corners-strip',
  'fresh-styling-rails',
  'curated-editorial-pair',
  'signature-curated-rail',
  'style-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`DECOR_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('DECOR_HUB_SECTION_STACK expected 7 sections for décor feel-good v2');
}

if (
  lockText.includes('exhibit-mosaic') ||
  lockText.includes('the-exhibits-mosaic') ||
  lockText.includes('gallery-exhibit-grid')
) {
  errors.push('section stack must not include mosaic section id');
}

if (
  !lockText.includes('hero-spot-dress-the-wall.svg') ||
  !lockText.includes('hero-spot-style-the-surface.svg')
) {
  errors.push('frame spotlight duo art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('DECOR_STYLE_PROMISES expected 4 entries');
}

function DECOR_FRAME_SPOTLIGHT_DUO_COUNT(text) {
  const start = text.indexOf('DECOR_FRAME_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (DECOR_FRAME_SPOTLIGHT_DUO_COUNT(lockText) !== 2) {
  errors.push('DECOR_FRAME_SPOTLIGHT_DUO expected exactly 2 tiles');
}

const collectionSlugs = [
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

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`DECOR_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'home-decor--/g) ?? []).length !== 10) {
  errors.push('DECOR_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'decor'")) {
  errors.push('DECOR_SIGNATURE_RAIL_LOCK must keep ES q=decor');
}

if (!lockText.includes("label: 'Curated edit'")) {
  errors.push('DECOR_SIGNATURE_RAIL_LOCK must use Curated edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('DECOR_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("browseCornersIconShape: 'picture-frame'")) {
  errors.push('décor must lock picture-frame icons — not beds/living circles, kitchen squircles, or lighting lantern-arch');
}

if (!lockText.includes("slug: 'wall-decor'") || !lockText.includes("slug: 'vases-and-planters'")) {
  errors.push('DECOR_CURATED_EDITORIAL_PAIR must lock wall-decor + vases-and-planters');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'gallery'")) {
  errors.push('home-decor.theme.ts must remain premium gallery baseline');
}

if (
  lockText.includes('switch-on-hero') ||
  lockText.includes('ambient-beam-duo') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('spa-hero-grid') ||
  lockText.includes('rest-hero-grid')
) {
  errors.push('décor section stack must not reuse lighting/kitchen/beds/living hero section ids');
}

if (
  !shellText.includes('data-decor-feel-good-hub') ||
  !shellText.includes('DECOR_HUB_SECTION_STACK.join') ||
  !shellText.includes("'decor'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose décor feel-good hub + focus stack');
}

if (!hubViewText.includes('feelGoodDecor') || !hubViewText.includes('DECOR_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodDecor shell props');
}

if (!hubViewText.includes('!feelGoodBeds && !feelGoodLiving && !feelGoodKitchen && !feelGoodLighting && !feelGoodDecor')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good décor');
}

if (
  !hubViewText.includes('feelGoodDecor || playful') ||
  !hubViewText.includes('feelGoodLighting || feelGoodDecor')
) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump when feel-good décor');
}

const phase1HeroNeedles = [
  'data-decor-style-shelf-hero',
  'department-hub-hero__style-shelf-panorama',
  'StyleShelfPanoramaFeelGoodHero',
  'decorFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`GalleryHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-decor-feel-good-hub='feel-good-v2'",
  'department-hub-hero__panorama-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--gallery-feel-good',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

if (!assetsText.includes('decorHubHeroSpotUrl')) {
  errors.push('departmentAssets.ts missing decorHubHeroSpotUrl');
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing art asset hero-bg.svg — run pnpm catx:decor:art:generate');
} else if (!fs.readFileSync(heroBgPath, 'utf8').includes('decor-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing decor-feel-good-art-v2 — run pnpm catx:decor:art:generate');
}

if (!heroText.includes('data-decor-feel-good-section="style-shelf-hero"')) {
  errors.push('GalleryHero.tsx missing style-shelf-hero section marker');
}

if (!heroText.includes('department-hub-hero__gallery-plaque')) {
  errors.push('GalleryHero.tsx must retain legacy gallery hero for non-feel-good path');
}

const phase2Needles = [
  'DecorFrameSpotlightDuo',
  'DecorBrowseCornersStrip',
  'data-decor-frame-spotlight-duo',
  'data-decor-browse-corners-strip',
  'data-decor-browse-corners-link',
  'data-decor-browse-corners-chapter',
  'browseCornersLinkLabel',
  'collectionChapterIconUrl',
  'decorHubHeroSpotUrl',
  'DECOR_FRAME_SPOTLIGHT_DUO',
  'data-decor-frame-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'decorHubHeroSpotUrl'
      ? assetsText
      : needle === 'browseCornersLinkLabel' || needle === 'DECOR_FRAME_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'DecorFrameSpotlightDuo' ||
            needle === 'data-decor-frame-spotlight-duo' ||
            needle === 'data-decor-frame-spotlight'
          ? frameSpotlightText
          : needle === 'DecorBrowseCornersStrip' ||
              needle === 'data-decor-browse-corners-strip' ||
              needle === 'data-decor-browse-corners-link' ||
              needle === 'data-decor-browse-corners-chapter'
            ? browseCornersText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('frameSpotlightDuo') || !hubViewText.includes('browseCornersStrip')) {
  errors.push('DepartmentHubView.tsx missing décor Phase 2 frame duo + strip wiring');
}

const phase2CssNeedles = [
  'department-decor-frame-spotlight-duo__veil',
  'department-decor-browse-corners-strip__carousel',
  '.department-decor-browse-corners-strip',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-dress-the-wall.svg', 'hero-spot-style-the-surface.svg']) {
  const spotPath = path.join(artRoot, rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:decor:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('decor-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:decor:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('decor-feel-good-icon-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good icon v2 marker`);
  }
}

if (!frameSpotlightText.includes('data-decor-feel-good-section="frame-spotlight-duo"')) {
  errors.push('DecorFrameSpotlightDuo.tsx missing frame-spotlight-duo section marker');
}

if (!browseCornersText.includes('data-decor-feel-good-section="browse-corners-strip"')) {
  errors.push('DecorBrowseCornersStrip.tsx missing browse-corners-strip section marker');
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-decor-feel-good-mosaic-skip'],
  ['hubView', '!feelGoodBeds && !feelGoodLiving && !feelGoodKitchen && !feelGoodLighting && !feelGoodDecor'],
  ['lock', "mosaicHeading: 'The exhibits'"],
  ['hubLayout', 'department-postcard__exhibit-label'],
  ['hubLayout', 'department-collection-mosaic__gallery-wall'],
  ['mosaic', 'data-department-collection-mosaic'],
];

for (const [sourceKey, needle] of phase3Needles) {
  const source =
    sourceKey === 'lock'
      ? lockText
      : sourceKey === 'shell'
        ? shellText
        : sourceKey === 'hubLayout'
          ? hubLayoutConfigText
          : sourceKey === 'mosaic'
            ? mosaicText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 3 missing ${needle}`);
  }
}

if (lockText.includes('exhibit-mosaic') || lockText.includes('gallery-exhibit-grid')) {
  errors.push('DECOR_HUB_SECTION_STACK must not reference legacy mosaic section ids');
}

const phase4Files = {
  rails: fs.readFileSync(
    path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentHubProductRails.tsx'),
    'utf8',
  ),
  spotlight: fs.readFileSync(
    path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentHubSpotlightPair.tsx'),
    'utf8',
  ),
  signature: fs.readFileSync(
    path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentSignatureRail.tsx'),
    'utf8',
  ),
};

const phase4Needles = [
  ['rails', 'data-decor-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'DECOR_FRESH_STYLING_RAILS'],
  ['rails', 'feelGoodDecor'],
  ['spotlight', 'data-decor-feel-good-spotlight'],
  ['spotlight', 'DECOR_CURATED_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodDecorBanners'],
  ['signature', 'data-decor-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'DECOR_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--gallery-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "[data-decor-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "[data-decor-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--gallery-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodDecor={feelGoodDecor}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodDecor to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DecorStyleConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'DecorStyleConfidenceBand',
  'data-decor-feel-good-style-confidence',
  'data-decor-feel-good-section="style-confidence-band"',
  'DECOR_STYLE_CONFIDENCE_BAND',
  'DECOR_STYLE_PROMISES',
  'data-decor-style-promise',
  'Style with confidence',
  'Every corner deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('DECOR_') ||
    needle.includes('Style with') ||
    needle.includes('Every corner deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('DecorStyleConfidenceBand') || !hubViewText.includes('feelGoodDecor ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for style confidence on feel-good décor');
}

const phase5CssNeedles = ['department-decor-style-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/decor-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'DECOR_STYLE_CONFIDENCE_BAND',
    'DECOR_STYLE_PROMISES',
    'DECOR_FEEL_GOOD_PHASE5_MARKER',
    'curated corners',
    'decorPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`decor-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-decor-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-decor-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'decor-feel-good-art-v2',
  'decor-feel-good-tile-v2',
  'DEPRECATED_ORPHANS',
  'feelGoodArtFooter',
  'removeDeprecatedOrphans',
  'feelGoodHeroSvg',
  'feelGoodHubTileSvg',
];

for (const needle of phase6Needles) {
  const source =
    needle.includes('DEPRECATED') ||
    needle.includes('feelGood') ||
    needle.includes('removeDeprecated') ||
    needle.startsWith('feelGood')
      ? artGeneratorText
      : artValidatorText;
  if (!source.includes(needle)) {
    errors.push(`Phase 6 art scripts missing ${needle}`);
  }
}

const sampleArtFiles = [
  'hero-bg.svg',
  'collections/wall-decor-bg.svg',
  'collections/wall-decor-icon.svg',
  'collections/wall-decor-hero.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('decor-feel-good-art-v2')) {
    errors.push(`${rel} missing decor-feel-good-art-v2 — run pnpm catx:decor:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/wall-decor-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('decor-feel-good-tile-v2')) {
    errors.push('collections/wall-decor-bg.svg missing decor-feel-good-tile-v2 — run pnpm catx:decor:art:generate');
  }
}

const phase7Needles = [
  'data-decor-feel-good-focus-stack',
  'DECOR_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on décor v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-decor-browse-corners-strip',
  'department-decor-frame-spotlight-duo__card:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--gallery-feel-good',
  'department-decor-style-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('DECOR_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

if (!fs.existsSync(catalogPath)) {
  errors.push('CATEGORIES-EXPERIENCE-CATALOG.md missing at repo root');
}

const catalogText = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, 'utf8') : '';
const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, 'utf8') : '';

const phase8Needles = [
  ['plan', 'Phase 8 — Catalog sync & program sign-off'],
  ['plan', 'Phase 8 complete — program signed off'],
  ['catalog', 'feel-good v2 Phases 0–8 complete'],
  ['catalog', 'data-decor-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Browse your corners'],
  ['catalog', 'DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'decor-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'style shelf panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'decor-feel-good-phase0-8', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'decor-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      frameSpotlightDuo: true,
      browseCornersStrip: true,
      freshStylingRails: true,
      curatedEditorialPair: true,
      signatureCuratedRail: true,
      styleConfidenceBand: true,
      pictureFrameIcons: true,
      skipHubMosaic: true,
      mosaicSkipped: true,
      styleShelfPanoramaHero: true,
      qaA11yFocusOrder: true,
      catalogSynced: true,
      programSignedOff: true,
      lockFile: 'src/features/catalogue/department-experience/decor/decorPremiumLock.ts',
      planFile: 'DECOR-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
