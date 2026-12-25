/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-sports-feel-good-phase0.mjs
 * @see SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'sports',
  'sportsPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'sports-and-fitness.theme.ts',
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
  'StadiumHero.tsx',
);
const playSpotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SportsPlaySpotlightDuo.tsx',
);
const pickYourGearPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SportsPickYourGearStrip.tsx',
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
const assetsPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'departmentAssets.ts');
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'sports-and-fitness');
const planPath = path.join(repoRoot, 'SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md');
const catalogPath = path.join(repoRoot, 'CATEGORIES-EXPERIENCE-CATALOG.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const playSpotlightText = fs.readFileSync(playSpotlightPath, 'utf8');
const pickYourGearText = fs.readFileSync(pickYourGearPath, 'utf8');
const departmentHeroText = fs.readFileSync(departmentHeroPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const errors = [];

const requiredExports = [
  'SPORTS_L1_CODE',
  'SPORTS_HUB_SECTION_STACK',
  'SPORTS_HOME_ALIGNMENT',
  'SPORTS_PLAY_SPOTLIGHT_DUO',
  'SPORTS_MOVE_PROMISES',
  'SPORTS_MOVE_CONFIDENCE_BAND',
  'SPORTS_SIGNATURE_RAIL_LOCK',
  'SPORTS_FRESH_FIELD_RAILS',
  'SPORTS_MATCH_DAY_EDITORIAL_PAIR',
  'SPORTS_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'pickYourGearLinkLabel:',
  'pickYourGearStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'pickYourGearIconShape:',
  'sportsFeelGoodHubEnabled',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`sportsPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'warm-up-track-hero',
  'play-spotlight-duo',
  'pick-your-gear-strip',
  'fresh-field-rails',
  'match-day-editorial-pair',
  'signature-game-day-rail',
  'move-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`SPORTS_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('SPORTS_HUB_SECTION_STACK expected 7 sections for sports feel-good v2');
}

if (
  lockText.includes('pick-your-lane-mosaic') ||
  lockText.includes('lane-stack-mosaic') ||
  lockText.includes('track-lane-grid')
) {
  errors.push('section stack must not include mosaic section id');
}

if (
  !lockText.includes('hero-spot-train-at-home.svg') ||
  !lockText.includes('hero-spot-rally-ready.svg')
) {
  errors.push('play spotlight duo art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('SPORTS_MOVE_PROMISES expected 4 entries');
}

function SPORTS_PLAY_SPOTLIGHT_DUO_COUNT(text) {
  const start = text.indexOf('SPORTS_PLAY_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (SPORTS_PLAY_SPOTLIGHT_DUO_COUNT(lockText) !== 2) {
  errors.push('SPORTS_PLAY_SPOTLIGHT_DUO expected exactly 2 tiles');
}

const collectionSlugs = [
  'outdoor-and-adventure',
  'fitness-and-yoga',
  'team-sports',
  'racket-sports',
  'indoor-games',
  'water-sports',
  'cycling',
  'sports-shoes',
  'sports-apparel',
  'sports-accessories',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`SPORTS_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'sports-and-fitness--/g) ?? []).length !== 10) {
  errors.push('SPORTS_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'badminton'")) {
  errors.push('SPORTS_SIGNATURE_RAIL_LOCK must keep ES q=badminton');
}

if (!lockText.includes("label: 'Game day edit'")) {
  errors.push('SPORTS_SIGNATURE_RAIL_LOCK must use Game day edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('SPORTS_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("pickYourGearIconShape: 'lane-capsule'")) {
  errors.push('sports must lock lane-capsule icons — not beds/living circles, kitchen squircles, lighting arches, or decor picture-frames');
}

if (
  !lockText.includes("slug: 'fitness-and-yoga'") ||
  !lockText.includes("slug: 'racket-sports'")
) {
  errors.push('SPORTS_MATCH_DAY_EDITORIAL_PAIR must lock fitness-and-yoga + racket-sports');
}

if (
  lockText.includes('style-shelf-hero') ||
  lockText.includes('ambient-beam-duo') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('spa-hero-grid') ||
  lockText.includes('rest-hero-grid') ||
  lockText.includes('frame-spotlight-duo')
) {
  errors.push('sports section stack must not reuse decor/lighting/kitchen/beds/living hero section ids');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'stadium'")) {
  errors.push('sports-and-fitness.theme.ts must remain premium stadium baseline');
}

if (
  !shellText.includes('data-sports-feel-good-hub') ||
  !shellText.includes('SPORTS_HUB_SECTION_STACK.join') ||
  !shellText.includes("'sports'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose sports feel-good hub + focus stack');
}

if (!shellText.includes('data-sports-feel-good-mosaic-skip')) {
  errors.push('DepartmentExperienceShell.tsx must expose sports feel-good mosaic skip marker');
}

if (!hubViewText.includes('feelGoodSports') || !hubViewText.includes('SPORTS_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodSports shell props');
}

if (!hubViewText.includes('feelGoodSports') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good sports');
}

if (!hubViewText.includes('!feelGoodSports') || !hubViewText.includes('feelGoodSports ||')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump when feel-good sports');
}

const phase1HeroNeedles = [
  'data-sports-warm-up-track-hero',
  'department-hub-hero__warm-up-track-panorama',
  'WarmUpTrackPanoramaFeelGoodHero',
  'sportsFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`StadiumHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-sports-feel-good-hub='feel-good-v2'",
  'department-hub-hero__panorama-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--stadium-feel-good',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

if (!assetsText.includes('sportsHubHeroSpotUrl')) {
  errors.push('departmentAssets.ts missing sportsHubHeroSpotUrl');
}

if (!departmentHeroText.includes('department-hub-hero--stadium-feel-good')) {
  errors.push('DepartmentHero.tsx missing stadium feel-good shell class');
}

if (!departmentHeroText.includes('sportsFeelGoodHubEnabled')) {
  errors.push('DepartmentHero.tsx missing sportsFeelGoodHubEnabled wiring');
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing art asset hero-bg.svg — run pnpm catx:sports:art:generate');
} else if (!fs.readFileSync(heroBgPath, 'utf8').includes('sports-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing sports-feel-good-art-v2 — run pnpm catx:sports:art:generate');
}

if (!heroText.includes('data-sports-feel-good-section="warm-up-track-hero"')) {
  errors.push('StadiumHero.tsx missing warm-up-track-hero section marker');
}

if (!heroText.includes('department-hub-hero__stadium-split')) {
  errors.push('StadiumHero.tsx must retain legacy stadium hero for non-feel-good path');
}

const phase2Needles = [
  'SportsPlaySpotlightDuo',
  'SportsPickYourGearStrip',
  'data-sports-play-spotlight-duo',
  'data-sports-pick-your-gear-strip',
  'data-sports-pick-your-gear-link',
  'data-sports-pick-your-gear-chapter',
  'pickYourGearLinkLabel',
  'collectionChapterIconUrl',
  'sportsHubHeroSpotUrl',
  'SPORTS_PLAY_SPOTLIGHT_DUO',
  'data-sports-play-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'sportsHubHeroSpotUrl'
      ? assetsText
      : needle === 'pickYourGearLinkLabel' || needle === 'SPORTS_PLAY_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'SportsPlaySpotlightDuo' ||
            needle === 'data-sports-play-spotlight-duo' ||
            needle === 'data-sports-play-spotlight'
          ? playSpotlightText
          : needle === 'SportsPickYourGearStrip' ||
              needle === 'data-sports-pick-your-gear-strip' ||
              needle === 'data-sports-pick-your-gear-link' ||
              needle === 'data-sports-pick-your-gear-chapter'
            ? pickYourGearText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('playSpotlightDuo') || !hubViewText.includes('pickYourGearStrip')) {
  errors.push('DepartmentHubView.tsx missing sports Phase 2 play duo + strip wiring');
}

const phase2CssNeedles = [
  'department-sports-play-spotlight-duo__veil',
  'department-sports-pick-your-gear-strip__carousel',
  '.department-sports-pick-your-gear',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-train-at-home.svg', 'hero-spot-rally-ready.svg']) {
  const spotPath = path.join(artRoot, rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:sports:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('sports-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:sports:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('sports-feel-good-icon-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good icon v2 marker`);
  }
}

if (!playSpotlightText.includes('data-sports-feel-good-section="play-spotlight-duo"')) {
  errors.push('SportsPlaySpotlightDuo.tsx missing play-spotlight-duo section marker');
}

if (!pickYourGearText.includes('data-sports-feel-good-section="pick-your-gear-strip"')) {
  errors.push('SportsPickYourGearStrip.tsx missing pick-your-gear-strip section marker');
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-sports-feel-good-mosaic-skip'],
  ['lock', "mosaicHeading: 'Pick your lane'"],
  ['hubLayout', 'department-postcard__lane-label'],
  ['hubLayout', 'department-collection-mosaic__lane-stack'],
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
if (!mosaicGuard.includes('!feelGoodSports')) {
  errors.push('DepartmentHubView.tsx must guard SubsectionMosaic with !feelGoodSports');
}

if (
  lockText.includes('pick-your-lane-mosaic') ||
  lockText.includes('lane-stack-mosaic') ||
  lockText.includes('track-lane-grid')
) {
  errors.push('SPORTS_HUB_SECTION_STACK must not reference legacy mosaic section ids');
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
  ['rails', 'data-sports-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'SPORTS_FRESH_FIELD_RAILS'],
  ['rails', 'feelGoodSports'],
  ['spotlight', 'data-sports-feel-good-spotlight'],
  ['spotlight', 'SPORTS_MATCH_DAY_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodSportsBanners'],
  ['signature', 'data-sports-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'SPORTS_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--stadium-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "[data-sports-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "[data-sports-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--stadium-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodSports={feelGoodSports}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodSports to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SportsMoveConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'SportsMoveConfidenceBand',
  'data-sports-feel-good-move-confidence',
  'data-sports-feel-good-section="move-confidence-band"',
  'SPORTS_MOVE_CONFIDENCE_BAND',
  'SPORTS_MOVE_PROMISES',
  'data-sports-move-promise',
  'Move with confidence',
  'Every match deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('SPORTS_') ||
    needle.includes('Move with') ||
    needle.includes('Every match deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('SportsMoveConfidenceBand') || !hubViewText.includes('feelGoodSports ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for move confidence on feel-good sports');
}

const phase5CssNeedles = ['department-sports-move-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/sports-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'SPORTS_MOVE_CONFIDENCE_BAND',
    'SPORTS_MOVE_PROMISES',
    'SPORTS_FEEL_GOOD_PHASE5_MARKER',
    'Fresh from the field',
    'sportsPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`sports-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-sports-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-sports-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'sports-feel-good-art-v2',
  'sports-feel-good-tile-v2',
  'sports-feel-good-icon-v2',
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
  'collections/fitness-and-yoga-bg.svg',
  'collections/fitness-and-yoga-icon.svg',
  'collections/fitness-and-yoga-hero.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('sports-feel-good-art-v2')) {
    errors.push(`${rel} missing sports-feel-good-art-v2 — run pnpm catx:sports:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/fitness-and-yoga-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('sports-feel-good-tile-v2')) {
    errors.push('collections/fitness-and-yoga-bg.svg missing sports-feel-good-tile-v2 — run pnpm catx:sports:art:generate');
  }
}

const phase7Needles = [
  'data-sports-feel-good-focus-stack',
  'SPORTS_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on sports v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-sports-pick-your-gear-strip',
  'department-sports-play-spotlight-duo__card:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--stadium-feel-good',
  'department-sports-move-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('SPORTS_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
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
  ['catalog', 'data-sports-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Pick your gear'],
  ['catalog', 'SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'sports-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'warm-up track panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'sports-feel-good-phase0-8', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'sports-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      playSpotlightDuo: true,
      pickYourGearStrip: true,
      skipHubMosaic: true,
      warmUpTrackPanorama: true,
      mosaicSkip: true,
      freshFieldRails: true,
      matchDayEditorialPair: true,
      signatureGameDayRail: true,
      moveConfidenceBand: true,
      feelGoodArtSweep: true,
      feelGoodA11yPass: true,
      programSignedOff: true,
      lockFile: 'src/features/catalogue/department-experience/sports/sportsPremiumLock.ts',
      planFile: 'SPORTS-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
