/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-appliances-feel-good-phase0.mjs
 * @see APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'appliances',
  'appliancesPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'home-appliances.theme.ts',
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
  'ShowroomHero.tsx',
);
const powerSpotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'AppliancesPowerSpotlightDuo.tsx',
);
const browseFloorPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'AppliancesBrowseTheFloorStrip.tsx',
);
const assetsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'departmentAssets.ts',
);
const departmentHeroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHero.tsx',
);
const tokensPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'department-experience-tokens.css',
);
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'home-appliances');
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
const planPath = path.join(repoRoot, 'APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md');
const catalogPath = path.join(repoRoot, 'CATEGORIES-EXPERIENCE-CATALOG.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const powerSpotlightText = fs.readFileSync(powerSpotlightPath, 'utf8');
const browseFloorText = fs.readFileSync(browseFloorPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const departmentHeroText = fs.readFileSync(departmentHeroPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const errors = [];

const requiredExports = [
  'APPLIANCES_L1_CODE',
  'APPLIANCES_HUB_SECTION_STACK',
  'APPLIANCES_HOME_ALIGNMENT',
  'APPLIANCES_POWER_SPOTLIGHT_DUO',
  'APPLIANCES_RUN_PROMISES',
  'APPLIANCES_RUN_CONFIDENCE_BAND',
  'APPLIANCES_SIGNATURE_RAIL_LOCK',
  'APPLIANCES_QUIET_PICKS_RAILS',
  'APPLIANCES_UTILITY_EDITORIAL_PAIR',
  'APPLIANCES_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'browseTheFloorLinkLabel:',
  'browseTheFloorStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'browseTheFloorIconShape:',
  'appliancesFeelGoodHubEnabled',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`appliancesPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'quiet-utility-hero',
  'power-spotlight-duo',
  'browse-the-floor-strip',
  'quiet-picks-rails',
  'utility-editorial-pair',
  'signature-smart-utility-rail',
  'run-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`APPLIANCES_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('APPLIANCES_HUB_SECTION_STACK expected 7 sections for appliances feel-good v2');
}

if (
  lockText.includes('the-floor-units-mosaic') ||
  lockText.includes('spec-grid-mosaic') ||
  lockText.includes('showroom-unit-mosaic')
) {
  errors.push('section stack must not include mosaic section id');
}

if (
  !lockText.includes('hero-spot-cool-the-room.svg') ||
  !lockText.includes('hero-spot-morning-counter.svg')
) {
  errors.push('power spotlight duo art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('APPLIANCES_RUN_PROMISES expected 4 entries');
}

function APPLIANCES_POWER_SPOTLIGHT_DUO_COUNT(text) {
  const start = text.indexOf('APPLIANCES_POWER_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (APPLIANCES_POWER_SPOTLIGHT_DUO_COUNT(lockText) !== 2) {
  errors.push('APPLIANCES_POWER_SPOTLIGHT_DUO expected exactly 2 tiles');
}

const collectionSlugs = [
  'large-appliances',
  'kitchen-appliances',
  'small-appliances',
  'home-care',
  'cooling-and-air-treatment',
  'laundry-and-garment-care',
  'water-solutions',
  'dishwashers',
  'personal-care-appliances',
  'appliance-accessories',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`APPLIANCES_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'home-appliances--/g) ?? []).length !== 10) {
  errors.push('APPLIANCES_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'stabilizer'")) {
  errors.push('APPLIANCES_SIGNATURE_RAIL_LOCK must keep ES q=stabilizer');
}

if (!lockText.includes("label: 'Smart utility edit'")) {
  errors.push('APPLIANCES_SIGNATURE_RAIL_LOCK must use Smart utility edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('APPLIANCES_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("browseTheFloorIconShape: 'spec-chip'")) {
  errors.push(
    'appliances must lock spec-chip icons — not beds/living circles, kitchen squircles, lighting arches, decor picture-frames, or sports lane-capsules',
  );
}

if (
  !lockText.includes("slug: 'large-appliances'") ||
  !lockText.includes("slug: 'water-solutions'")
) {
  errors.push('APPLIANCES_UTILITY_EDITORIAL_PAIR must lock large-appliances + water-solutions');
}

if (
  lockText.includes('warm-up-track-hero') ||
  lockText.includes('play-spotlight-duo') ||
  lockText.includes('style-shelf-hero') ||
  lockText.includes('ambient-beam-duo') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('spa-hero-grid') ||
  lockText.includes('rest-hero-grid') ||
  lockText.includes('frame-spotlight-duo')
) {
  errors.push('appliances section stack must not reuse other hub hero/spotlight section ids');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'showroom'")) {
  errors.push('home-appliances.theme.ts must remain premium showroom baseline');
}

if (!lockText.includes("eyebrow: 'Run with confidence'")) {
  errors.push('APPLIANCES_RUN_CONFIDENCE_BAND must lock Run with confidence eyebrow');
}

if (!lockText.includes("eyebrow: 'Quiet picks from the floor'")) {
  errors.push('APPLIANCES_QUIET_PICKS_RAILS must lock Quiet picks from the floor eyebrow');
}

if (
  !shellText.includes('data-appliances-feel-good-hub') ||
  !shellText.includes('APPLIANCES_HUB_SECTION_STACK.join') ||
  !shellText.includes("'appliances'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose appliances feel-good hub + focus stack');
}

if (!hubViewText.includes('feelGoodAppliances') || !hubViewText.includes('APPLIANCES_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodAppliances shell props');
}

if (!hubViewText.includes('!feelGoodAppliances') || !hubViewText.includes('feelGoodAppliances ||')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump when feel-good appliances');
}

if (!hubViewText.includes('!feelGoodAppliances') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good appliances');
}

const phase1HeroNeedles = [
  'data-appliances-quiet-utility-hero',
  'department-hub-hero__quiet-utility-panorama',
  'QuietUtilityPanoramaFeelGoodHero',
  'appliancesFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`ShowroomHero.tsx missing Phase 1 ${needle}`);
  }
}

if (!departmentHeroText.includes('department-hub-hero--showroom-feel-good')) {
  errors.push('DepartmentHero.tsx must expose department-hub-hero--showroom-feel-good shell class');
}

const phase1CssNeedles = [
  "data-appliances-feel-good-hub='feel-good-v2'",
  'department-hub-hero__utility-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--showroom-feel-good',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing hero-bg.svg under home-appliances art root');
}

if (fs.existsSync(heroBgPath) && !fs.readFileSync(heroBgPath, 'utf8').includes('appliances-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing appliances-feel-good-art-v2 marker');
}

const phase2Needles = [
  'AppliancesPowerSpotlightDuo',
  'AppliancesBrowseTheFloorStrip',
  'data-appliances-power-spotlight-duo',
  'data-appliances-browse-the-floor-strip',
  'data-appliances-browse-the-floor-link',
  'data-appliances-browse-the-floor-chapter',
  'browseTheFloorLinkLabel',
  'collectionChapterIconUrl',
  'appliancesHubHeroSpotUrl',
  'APPLIANCES_POWER_SPOTLIGHT_DUO',
  'data-appliances-power-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'appliancesHubHeroSpotUrl'
      ? assetsText
      : needle === 'browseTheFloorLinkLabel' || needle === 'APPLIANCES_POWER_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'AppliancesPowerSpotlightDuo' ||
            needle === 'data-appliances-power-spotlight-duo' ||
            needle === 'data-appliances-power-spotlight'
          ? powerSpotlightText
          : needle === 'AppliancesBrowseTheFloorStrip' ||
              needle === 'data-appliances-browse-the-floor-strip' ||
              needle === 'data-appliances-browse-the-floor-link' ||
              needle === 'data-appliances-browse-the-floor-chapter'
            ? browseFloorText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('powerSpotlightDuo') || !hubViewText.includes('browseTheFloorStrip')) {
  errors.push('DepartmentHubView.tsx missing appliances Phase 2 power duo + strip wiring');
}

const phase2CssNeedles = [
  'department-appliances-power-spotlight-duo__veil',
  'department-appliances-browse-the-floor-strip__carousel',
  '.department-appliances-browse-the-floor',
  'department-appliances-power-spotlight-duo__spec-stripe',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-cool-the-room.svg', 'hero-spot-morning-counter.svg']) {
  const spotPath = path.join(artRoot, rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:appliances:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('appliances-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:appliances:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('appliances-feel-good-icon-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good icon v2 marker`);
  }
}

if (!powerSpotlightText.includes('data-appliances-feel-good-section="power-spotlight-duo"')) {
  errors.push('AppliancesPowerSpotlightDuo.tsx missing power-spotlight-duo section marker');
}

if (!browseFloorText.includes('data-appliances-feel-good-section="browse-the-floor-strip"')) {
  errors.push('AppliancesBrowseTheFloorStrip.tsx missing browse-the-floor-strip section marker');
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-appliances-feel-good-mosaic-skip'],
  ['lock', "mosaicHeading: 'The floor units'"],
  ['hubLayout', 'department-postcard__unit-label'],
  ['hubLayout', 'department-collection-mosaic__spec-grid'],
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
if (!mosaicGuard.includes('!feelGoodAppliances')) {
  errors.push('DepartmentHubView.tsx must guard SubsectionMosaic with !feelGoodAppliances');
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
  ['rails', 'data-appliances-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'APPLIANCES_QUIET_PICKS_RAILS'],
  ['rails', 'feelGoodAppliances'],
  ['spotlight', 'data-appliances-feel-good-spotlight'],
  ['spotlight', 'APPLIANCES_UTILITY_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodAppliancesBanners'],
  ['signature', 'data-appliances-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'APPLIANCES_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--showroom-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "[data-appliances-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "[data-appliances-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--showroom-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodAppliances={feelGoodAppliances}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodAppliances to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'AppliancesRunConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'AppliancesRunConfidenceBand',
  'data-appliances-feel-good-run-confidence',
  'data-appliances-feel-good-section="run-confidence-band"',
  'APPLIANCES_RUN_CONFIDENCE_BAND',
  'APPLIANCES_RUN_PROMISES',
  'data-appliances-run-promise',
  'Run with confidence',
  'Every plug deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('APPLIANCES_') ||
    needle.includes('Run with') ||
    needle.includes('Every plug deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('AppliancesRunConfidenceBand') || !hubViewText.includes('feelGoodAppliances ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for run confidence on feel-good appliances');
}

const phase5CssNeedles = ['department-appliances-run-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/appliances-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'APPLIANCES_RUN_CONFIDENCE_BAND',
    'APPLIANCES_RUN_PROMISES',
    'APPLIANCES_FEEL_GOOD_PHASE5_MARKER',
    'Quiet picks from the floor',
    'appliancesPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`appliances-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-appliances-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-appliances-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'appliances-feel-good-art-v2',
  'appliances-feel-good-tile-v2',
  'appliances-feel-good-icon-v2',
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
  'collections/kitchen-appliances-bg.svg',
  'collections/kitchen-appliances-icon.svg',
  'collections/kitchen-appliances-hero.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('appliances-feel-good-art-v2')) {
    errors.push(`${rel} missing appliances-feel-good-art-v2 — run pnpm catx:appliances:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/kitchen-appliances-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('appliances-feel-good-tile-v2')) {
    errors.push('collections/kitchen-appliances-bg.svg missing appliances-feel-good-tile-v2 — run pnpm catx:appliances:art:generate');
  }
}

const phase7Needles = [
  'data-appliances-feel-good-focus-stack',
  'APPLIANCES_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on appliances v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-appliances-browse-the-floor-strip',
  'department-appliances-power-spotlight-duo__card:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--showroom-feel-good',
  'department-appliances-run-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('APPLIANCES_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

if (
  lockText.includes('the-floor-units-mosaic') ||
  lockText.includes('spec-grid-mosaic') ||
  lockText.includes('showroom-unit-mosaic')
) {
  errors.push('APPLIANCES_HUB_SECTION_STACK must not reference legacy mosaic section ids');
}

const catalogText = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, 'utf8') : '';
const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, 'utf8') : '';

const phase8Needles = [
  ['plan', 'Phase 8 — Catalog sync & program sign-off'],
  ['plan', 'Phase 8 complete — program signed off'],
  ['catalog', 'feel-good v2 Phases 0–8 complete'],
  ['catalog', 'data-appliances-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Browse the floor'],
  ['catalog', 'APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'appliances-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'quiet utility panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length > 0) {
  console.error('validate-appliances-feel-good-phase0: FAILED');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'appliances-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      powerSpotlightDuo: true,
      browseTheFloorStrip: true,
      skipHubMosaic: true,
      quietUtilityPanorama: true,
      mosaicSkip: true,
      quietPicksRails: true,
      utilityEditorialPair: true,
      signatureSmartUtilityRail: true,
      runConfidenceBand: true,
      feelGoodArtSweep: true,
      feelGoodA11yPass: true,
      programSignedOff: true,
      lockFile: 'src/features/catalogue/department-experience/appliances/appliancesPremiumLock.ts',
      planFile: 'APPLIANCES-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
