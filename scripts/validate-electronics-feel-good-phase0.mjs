/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-electronics-feel-good-phase0.mjs
 * @see ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'electronics',
  'electronicsPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'electronics.theme.ts',
);
const shellPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentExperienceShell.tsx',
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
  'PulseHero.tsx',
);
const signalSpotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'ElectronicsSignalSpotlightDuo.tsx',
);
const browseSignalPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'ElectronicsBrowseSignalStrip.tsx',
);
const departmentHeroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHero.tsx',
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
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'electronics');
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
const planPath = path.join(repoRoot, 'ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md');
const catalogPath = path.join(repoRoot, 'CATEGORIES-EXPERIENCE-CATALOG.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const signalSpotlightText = fs.readFileSync(signalSpotlightPath, 'utf8');
const browseSignalText = fs.readFileSync(browseSignalPath, 'utf8');
const departmentHeroText = fs.readFileSync(departmentHeroPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const errors = [];

const requiredExports = [
  'ELECTRONICS_L1_CODE',
  'ELECTRONICS_HUB_SECTION_STACK',
  'ELECTRONICS_HOME_ALIGNMENT',
  'ELECTRONICS_SIGNAL_SPOTLIGHT_DUO',
  'ELECTRONICS_POWER_UP_PROMISES',
  'ELECTRONICS_POWER_UP_CONFIDENCE_BAND',
  'ELECTRONICS_SIGNATURE_RAIL_LOCK',
  'ELECTRONICS_FRESH_SIGNAL_RAILS',
  'ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR',
  'ELECTRONICS_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'browseSignalLinkLabel:',
  'browseSignalStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'browseSignalIconShape:',
  'electronicsFeelGoodHubEnabled',
  'electronicsSignalSpotlightTile',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`electronicsPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'connected-desk-hero',
  'signal-spotlight-duo',
  'browse-signal-strip',
  'fresh-from-signal-rails',
  'screen-moments-editorial-pair',
  'signature-screen-edit-rail',
  'power-up-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`ELECTRONICS_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('ELECTRONICS_HUB_SECTION_STACK expected 7 sections for electronics feel-good v2');
}

if (
  lockText.includes('system-modules-mosaic') ||
  lockText.includes('module-grid-mosaic') ||
  lockText.includes('pulse-module-mosaic')
) {
  errors.push('ELECTRONICS_HUB_SECTION_STACK must not reference legacy mosaic section ids');
}

if (
  !lockText.includes('hero-spot-movie-night.svg') ||
  !lockText.includes('hero-spot-pocket-everyday.svg')
) {
  errors.push('signal spotlight duo art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('ELECTRONICS_POWER_UP_PROMISES expected 4 entries');
}

function signalSpotlightCount(text) {
  const start = text.indexOf('ELECTRONICS_SIGNAL_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (signalSpotlightCount(lockText) !== 2) {
  errors.push('ELECTRONICS_SIGNAL_SPOTLIGHT_DUO expected exactly 2 tiles');
}

const collectionSlugs = [
  'televisions',
  'home-theatre',
  'monitors',
  'mobile-phones',
  'tablets',
  'headphones-and-earphones',
  'speakers',
  'cameras',
  'wearables',
  'computer-accessories',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`ELECTRONICS_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'electronics--/g) ?? []).length !== 10) {
  errors.push('ELECTRONICS_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'television'")) {
  errors.push('ELECTRONICS_SIGNATURE_RAIL_LOCK must keep ES q=television');
}

if (!lockText.includes("label: 'Living-room screen edit'")) {
  errors.push('ELECTRONICS_SIGNATURE_RAIL_LOCK must use Living-room screen edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('ELECTRONICS_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("browseSignalIconShape: 'signal-node'")) {
  errors.push(
    'electronics must lock signal-node icons — not beds/living circles, kitchen squircles, lighting arches, decor picture-frames, sports lane-capsules, appliances spec-chips, or spiritual toran-seals',
  );
}

if (
  !lockText.includes("slug: 'home-theatre'") ||
  !lockText.includes("slug: 'monitors'")
) {
  errors.push('ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR must lock home-theatre + monitors');
}

if (
  lockText.includes('morning-altar-hero') ||
  lockText.includes('power-spotlight-duo') ||
  lockText.includes('browse-the-floor-strip') ||
  lockText.includes('warm-up-track-hero') ||
  lockText.includes('play-spotlight-duo') ||
  lockText.includes('style-shelf-hero') ||
  lockText.includes('ambient-beam-duo') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('devotion-spotlight-duo')
) {
  errors.push('electronics section stack must not reuse other hub hero/spotlight section ids');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'pulse'")) {
  errors.push('electronics.theme.ts must remain premium pulse baseline');
}

if (!lockText.includes("eyebrow: 'Power up with confidence'")) {
  errors.push('ELECTRONICS_POWER_UP_CONFIDENCE_BAND must lock Power up with confidence eyebrow');
}

if (!lockText.includes("eyebrow: 'Fresh from the signal'")) {
  errors.push('ELECTRONICS_FRESH_SIGNAL_RAILS must lock Fresh from the signal eyebrow');
}

if (!lockText.includes("browseSignalLinkLabel: 'Browse the lineup'")) {
  errors.push('ELECTRONICS_PREMIUM_DESIGN must lock Browse the lineup link label');
}

if (!lockText.includes("browseSignalStripAnchor: 'electronics-signal-lineup'")) {
  errors.push('ELECTRONICS_PREMIUM_DESIGN must lock electronics-signal-lineup strip anchor');
}

if (
  !shellText.includes('data-electronics-feel-good-hub') ||
  !shellText.includes('ELECTRONICS_HUB_SECTION_STACK.join') ||
  !shellText.includes("'electronics'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose electronics feel-good hub + focus stack');
}

if (!shellText.includes('data-electronics-feel-good-mosaic-skip')) {
  errors.push('DepartmentExperienceShell.tsx must expose electronics feel-good mosaic skip marker');
}

if (!hubViewText.includes('feelGoodElectronics') || !hubViewText.includes('ELECTRONICS_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodElectronics shell props');
}

if (!hubViewText.includes('!feelGoodElectronics') || !hubViewText.includes('feelGoodElectronics ||')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump when feel-good electronics');
}

if (!hubViewText.includes('!feelGoodElectronics') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good electronics');
}

const phase1HeroNeedles = [
  'data-electronics-connected-desk-hero',
  'department-hub-hero__connected-desk-panorama',
  'ConnectedDeskPanoramaFeelGoodHero',
  'electronicsFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`PulseHero.tsx missing Phase 1 ${needle}`);
  }
}

if (!departmentHeroText.includes('department-hub-hero--pulse-feel-good')) {
  errors.push('DepartmentHero.tsx must expose department-hub-hero--pulse-feel-good shell class');
}

if (!departmentHeroText.includes('electronicsFeelGoodHubEnabled')) {
  errors.push('DepartmentHero.tsx must wire electronicsFeelGoodHubEnabled');
}

const phase1CssNeedles = [
  "data-electronics-feel-good-hub='feel-good-v2'",
  'department-hub-hero__desk-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--pulse-feel-good',
  'aspect-ratio: 4 / 3',
  'overflow-x: clip',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

if (!assetsText.includes('electronicsHubHeroSpotUrl')) {
  errors.push('departmentAssets.ts must expose electronicsHubHeroSpotUrl for Phase 2 hero spots');
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing hero-bg.svg under electronics art root — run pnpm catx:electronics:art:generate');
}

if (fs.existsSync(heroBgPath) && !fs.readFileSync(heroBgPath, 'utf8').includes('electronics-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing electronics-feel-good-art-v2 marker — run pnpm catx:electronics:art:generate');
}

const phase2Needles = [
  'ElectronicsSignalSpotlightDuo',
  'ElectronicsBrowseSignalStrip',
  'data-electronics-signal-spotlight-duo',
  'data-electronics-browse-signal-strip',
  'data-electronics-browse-signal-link',
  'data-electronics-browse-signal-chapter',
  'browseSignalLinkLabel',
  'collectionChapterIconUrl',
  'electronicsHubHeroSpotUrl',
  'ELECTRONICS_SIGNAL_SPOTLIGHT_DUO',
  'data-electronics-signal-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'electronicsHubHeroSpotUrl'
      ? assetsText
      : needle === 'browseSignalLinkLabel' || needle === 'ELECTRONICS_SIGNAL_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'ElectronicsSignalSpotlightDuo' ||
            needle === 'data-electronics-signal-spotlight-duo' ||
            needle === 'data-electronics-signal-spotlight'
          ? signalSpotlightText
          : needle === 'ElectronicsBrowseSignalStrip' ||
              needle === 'data-electronics-browse-signal-strip' ||
              needle === 'data-electronics-browse-signal-link' ||
              needle === 'data-electronics-browse-signal-chapter'
            ? browseSignalText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('signalSpotlightDuo') || !hubViewText.includes('browseSignalStrip')) {
  errors.push('DepartmentHubView.tsx missing electronics Phase 2 signal duo + strip wiring');
}

const phase2CssNeedles = [
  'department-electronics-signal-spotlight-duo__veil',
  'department-electronics-browse-signal-strip__carousel',
  '.department-electronics-browse-signal',
  'department-electronics-signal-spotlight-duo__glow-ring',
  'department-electronics-browse-signal-strip__led-dot',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-movie-night.svg', 'hero-spot-pocket-everyday.svg']) {
  const spotPath = path.join(artRoot, rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:electronics:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('electronics-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:electronics:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('electronics-feel-good-icon-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good icon v2 marker`);
  }
}

if (!signalSpotlightText.includes('data-electronics-feel-good-section="signal-spotlight-duo"')) {
  errors.push('ElectronicsSignalSpotlightDuo.tsx missing signal-spotlight-duo section marker');
}

if (!browseSignalText.includes('data-electronics-feel-good-section="browse-signal-strip"')) {
  errors.push('ElectronicsBrowseSignalStrip.tsx missing browse-signal-strip section marker');
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-electronics-feel-good-mosaic-skip'],
  ['lock', "mosaicHeading: 'System modules'"],
  ['hubLayout', 'department-postcard__module-label'],
  ['hubLayout', 'department-collection-mosaic__module-grid'],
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

const mosaicGuard = hubViewText.slice(
  hubViewText.indexOf('{!feelGoodBeds'),
  hubViewText.indexOf('<SubsectionMosaic'),
);
if (!mosaicGuard.includes('!feelGoodElectronics')) {
  errors.push('DepartmentHubView.tsx must guard SubsectionMosaic with !feelGoodElectronics');
}

if (
  lockText.includes('system-modules-mosaic') ||
  lockText.includes('module-grid-mosaic') ||
  lockText.includes('pulse-module-mosaic')
) {
  errors.push('ELECTRONICS_HUB_SECTION_STACK must not reference legacy mosaic section ids (Phase 3)');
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
  ['rails', 'data-electronics-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'ELECTRONICS_FRESH_SIGNAL_RAILS'],
  ['rails', 'feelGoodElectronics'],
  ['spotlight', 'data-electronics-feel-good-spotlight'],
  ['spotlight', 'ELECTRONICS_SCREEN_MOMENTS_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodElectronicsBanners'],
  ['signature', 'data-electronics-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'ELECTRONICS_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--pulse-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "[data-electronics-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "[data-electronics-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--pulse-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodElectronics={feelGoodElectronics}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodElectronics to product rails');
}

if (!phase4Files.signature.includes('!feelGoodElectronics')) {
  errors.push('DepartmentSignatureRail.tsx must suppress legacy pulse pill masthead when feelGoodElectronics');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'ElectronicsPowerUpConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'ElectronicsPowerUpConfidenceBand',
  'data-electronics-feel-good-power-up-confidence',
  'data-electronics-feel-good-section="power-up-confidence-band"',
  'ELECTRONICS_POWER_UP_CONFIDENCE_BAND',
  'ELECTRONICS_POWER_UP_PROMISES',
  'data-electronics-power-up-promise',
  'Power up with confidence',
  'Every device deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('ELECTRONICS_') ||
    needle.includes('Power up with') ||
    needle.includes('Every device deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('ElectronicsPowerUpConfidenceBand') || !hubViewText.includes('feelGoodElectronics ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for power-up confidence on feel-good electronics');
}

const phase5CssNeedles = ['department-electronics-power-up-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/electronics-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'ELECTRONICS_POWER_UP_CONFIDENCE_BAND',
    'ELECTRONICS_POWER_UP_PROMISES',
    'ELECTRONICS_FEEL_GOOD_PHASE5_MARKER',
    'Fresh from the signal',
    'electronicsPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`electronics-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-electronics-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-electronics-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'electronics-feel-good-art-v2',
  'electronics-feel-good-tile-v2',
  'electronics-feel-good-icon-v2',
  'DEPRECATED_ORPHANS',
  'feelGoodArtFooter',
  'removeDeprecatedOrphans',
  'feelGoodCollectionHeroSvg',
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
  'tile-bg.svg',
  'collections/televisions-bg.svg',
  'collections/televisions-icon.svg',
  'collections/televisions-hero.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('electronics-feel-good-art-v2')) {
    errors.push(`${rel} missing electronics-feel-good-art-v2 — run pnpm catx:electronics:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/televisions-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('electronics-feel-good-tile-v2')) {
    errors.push('collections/televisions-bg.svg missing electronics-feel-good-tile-v2 — run pnpm catx:electronics:art:generate');
  }
}

const phase7Needles = [
  'data-electronics-feel-good-focus-stack',
  'ELECTRONICS_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on electronics v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-electronics-browse-signal-strip',
  'department-electronics-signal-spotlight-duo__card:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--pulse-feel-good',
  'department-electronics-power-up-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('ELECTRONICS_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

const catalogText = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, 'utf8') : '';
const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, 'utf8') : '';

const phase8Needles = [
  ['plan', 'Phase 8 — Catalog sync & program sign-off'],
  ['plan', 'Phase 8 complete — program signed off'],
  ['catalog', 'feel-good v2 Phases 0–8 complete'],
  ['catalog', 'data-electronics-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Browse the lineup'],
  ['catalog', 'ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'electronics-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'connected desk panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length > 0) {
  console.error('validate-electronics-feel-good-phase0: FAILED');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'electronics-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      signalSpotlightDuo: true,
      browseSignalStrip: true,
      skipHubMosaic: true,
      phase1ConnectedDeskHero: true,
      phase2SignalDuoAndStrip: true,
      phase3MosaicSkip: true,
      phase4RailsEditorialSignature: true,
      phase5PowerUpConfidenceBand: true,
      phase6FeelGoodArtSweep: true,
      phase7A11yFocusOrder: true,
      programSignedOff: true,
      feelGoodArtMarker: 'electronics-feel-good-art-v2',
      feelGoodIconMarker: 'electronics-feel-good-icon-v2',
      lockFile: 'src/features/catalogue/department-experience/electronics/electronicsPremiumLock.ts',
      planFile: 'ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
      catalogFile: 'CATEGORIES-EXPERIENCE-CATALOG.md',
    },
    null,
    2,
  ),
);
