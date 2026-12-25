/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec (+ mock lock sync).
 * Run: node scripts/validate-furniture-feel-good-phase0.mjs
 * @see FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'furniture',
  'furniturePremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'furniture-home-and-office.theme.ts',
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
const heroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hub-hero-variants',
  'EditorialHero.tsx',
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
const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock', 'scripts', 'furniture-premium-content-lock.ts');
const planPath = path.join(repoRoot, 'FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const departmentHeroText = fs.readFileSync(departmentHeroPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const mockLockText = fs.existsSync(mockLockPath) ? fs.readFileSync(mockLockPath, 'utf8') : '';
const errors = [];

const requiredExports = [
  'FURNITURE_L1_CODE',
  'FURNITURE_HUB_SECTION_STACK',
  'FURNITURE_HOME_ALIGNMENT',
  'FURNITURE_ROOM_BAND_SPOTLIGHT_DUO',
  'FURNITURE_SETTLE_PROMISES',
  'FURNITURE_SETTLE_CONFIDENCE_BAND',
  'FURNITURE_SIGNATURE_RAIL_LOCK',
  'FURNITURE_COMFORT_FORWARD_RAILS',
  'FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR',
  'FURNITURE_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'walkThroughRoomsLinkLabel:',
  'walkThroughRoomsStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'walkThroughRoomsIconShape:',
  'furnitureFeelGoodHubEnabled',
  'furnitureRoomBandSpotlightTile',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`furniturePremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'open-plan-room-hero',
  'room-band-spotlight-duo',
  'walk-through-rooms-strip',
  'comfort-forward-rails',
  'room-moments-editorial-pair',
  'signature-comfort-rail',
  'settle-in-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`FURNITURE_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('FURNITURE_HUB_SECTION_STACK expected 7 sections for furniture feel-good v2');
}

if (
  lockText.includes('choose-your-room-mosaic') ||
  lockText.includes('editorial-split-hero') ||
  lockText.includes('connected-desk-hero') ||
  lockText.includes('signal-spotlight-duo')
) {
  errors.push('FURNITURE_HUB_SECTION_STACK must not reference legacy or other-hub section ids');
}

if (
  !lockText.includes('hero-spot-living-zone.svg') ||
  !lockText.includes('hero-spot-work-zone.svg')
) {
  errors.push('room-band spotlight duo art assets not locked');
}

function roomBandSpotlightCount(text) {
  const start = text.indexOf('FURNITURE_ROOM_BAND_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (roomBandSpotlightCount(lockText) !== 2) {
  errors.push('FURNITURE_ROOM_BAND_SPOTLIGHT_DUO expected exactly 2 tiles');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('FURNITURE_SETTLE_PROMISES expected 4 entries');
}

const collectionSlugs = [
  'sofas',
  'seating',
  'tables',
  'tv-units',
  'wardrobes',
  'cabinets-and-storage',
  'office-furniture',
  'outdoor-furniture',
  'entryway-furniture',
  'furniture-accessories',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`FURNITURE_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'furniture-home-and-office--/g) ?? []).length !== 10) {
  errors.push('FURNITURE_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'sofa'")) {
  errors.push('FURNITURE_SIGNATURE_RAIL_LOCK must keep ES q=sofa');
}

if (!lockText.includes("label: 'The comfort edit'")) {
  errors.push('FURNITURE_SIGNATURE_RAIL_LOCK must use The comfort edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('FURNITURE_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("walkThroughRoomsIconShape: 'doorway-portal'")) {
  errors.push(
    'furniture must lock doorway-portal icons — not beds/living circles, kitchen squircles, lighting lantern arches, decor picture-frames, sports lane-capsules, appliances spec-chips, spiritual toran-seals, or electronics signal-nodes',
  );
}

if (!lockText.includes("slug: 'tables'") || !lockText.includes("slug: 'wardrobes'")) {
  errors.push('FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR must lock tables + wardrobes');
}

if (
  lockText.includes('morning-altar-hero') ||
  lockText.includes('connected-desk-hero') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('style-shelf-hero') ||
  lockText.includes('warm-up-track-hero') ||
  lockText.includes('quiet-utility-hero') ||
  lockText.includes('rest-hero-grid') ||
  lockText.includes('spa-hero-grid')
) {
  errors.push('furniture section stack must not reuse other hub hero/spotlight section ids');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'editorial'")) {
  errors.push('furniture-home-and-office.theme.ts must remain premium editorial baseline');
}

if (!lockText.includes("eyebrow: 'Settle in with confidence'")) {
  errors.push('FURNITURE_SETTLE_CONFIDENCE_BAND must lock Settle in with confidence eyebrow');
}

if (!lockText.includes("eyebrow: 'Comfort-forward picks'")) {
  errors.push('FURNITURE_COMFORT_FORWARD_RAILS must lock Comfort-forward picks eyebrow');
}

if (!lockText.includes("walkThroughRoomsLinkLabel: 'Walk through the rooms'")) {
  errors.push('FURNITURE_PREMIUM_DESIGN must lock Walk through the rooms link label');
}

if (!lockText.includes("walkThroughRoomsStripAnchor: 'furniture-walk-rooms'")) {
  errors.push('FURNITURE_PREMIUM_DESIGN must lock furniture-walk-rooms strip anchor');
}

if (!lockText.includes("hubTagline: 'Every room, ready for real life'")) {
  errors.push('FURNITURE_PREMIUM_DESIGN must lock feel-good hub tagline');
}

const mockNeedles = [
  'FURNITURE_FEEL_GOOD_HUB_VERSION',
  "feel-good-v2",
  'FURNITURE_HUB_SECTION_STACK',
  'open-plan-room-hero',
  'Walk through the rooms',
  'Settle in with confidence',
  'Comfort-forward picks',
  'Every room, ready for real life',
];

if (!mockLockText) {
  errors.push('buyer-web-app-api-local-mock/scripts/furniture-premium-content-lock.ts missing');
} else {
  for (const needle of mockNeedles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`mock furniture-premium-content-lock.ts missing ${needle}`);
    }
  }
}

if (
  !shellText.includes('data-furniture-feel-good-hub') ||
  !shellText.includes('FURNITURE_HUB_SECTION_STACK.join') ||
  !shellText.includes("'furniture'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose furniture feel-good hub + focus stack');
}

if (!shellText.includes('data-furniture-feel-good-mosaic-skip')) {
  errors.push('DepartmentExperienceShell.tsx must expose furniture feel-good mosaic skip marker');
}

if (!hubViewText.includes('feelGoodFurniture') || !hubViewText.includes('FURNITURE_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodFurniture shell props');
}

if (!hubViewText.includes('!feelGoodFurniture') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good furniture');
}

const phase1HeroNeedles = [
  'data-furniture-open-plan-room-hero',
  'department-hub-hero__open-plan-panorama',
  'OpenPlanRoomPanoramaFeelGoodHero',
  'furnitureFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`EditorialHero.tsx missing Phase 1 ${needle}`);
  }
}

if (!departmentHeroText.includes('department-hub-hero--editorial-feel-good')) {
  errors.push('DepartmentHero.tsx must expose department-hub-hero--editorial-feel-good shell class');
}

if (!departmentHeroText.includes('furnitureFeelGoodHubEnabled')) {
  errors.push('DepartmentHero.tsx must wire furnitureFeelGoodHubEnabled');
}

const phase1CssNeedles = [
  "data-furniture-feel-good-hub='feel-good-v2'",
  'department-hub-hero__room-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--editorial-feel-good',
  'aspect-ratio: 4 / 3',
  'overflow-x: clip',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

const heroBgPath = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'furniture-home-and-office', 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing hero-bg.svg under furniture-home-and-office art root');
}

const roomBandSpotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'furniture',
  'FurnitureRoomBandSpotlightDuo.tsx',
);
const walkThroughRoomsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'furniture',
  'FurnitureWalkThroughRoomsStrip.tsx',
);
const assetsText = fs.readFileSync(
  path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'departmentAssets.ts'),
  'utf8',
);
const roomBandSpotlightText = fs.readFileSync(roomBandSpotlightPath, 'utf8');
const walkThroughRoomsText = fs.readFileSync(walkThroughRoomsPath, 'utf8');

const phase2Needles = [
  'FurnitureRoomBandSpotlightDuo',
  'FurnitureWalkThroughRoomsStrip',
  'data-furniture-room-band-spotlight-duo',
  'data-furniture-walk-through-rooms-strip',
  'data-furniture-walk-through-rooms-link',
  'data-furniture-walk-through-rooms-chapter',
  'walkThroughRoomsLinkLabel',
  'collectionChapterIconUrl',
  'furnitureHubHeroSpotUrl',
  'FURNITURE_ROOM_BAND_SPOTLIGHT_DUO',
  'data-furniture-room-band-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'furnitureHubHeroSpotUrl'
      ? assetsText
      : needle === 'walkThroughRoomsLinkLabel' || needle === 'FURNITURE_ROOM_BAND_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'FurnitureRoomBandSpotlightDuo' ||
            needle === 'data-furniture-room-band-spotlight-duo' ||
            needle === 'data-furniture-room-band-spotlight'
          ? roomBandSpotlightText
          : needle === 'FurnitureWalkThroughRoomsStrip' ||
              needle === 'data-furniture-walk-through-rooms-strip' ||
              needle === 'data-furniture-walk-through-rooms-link' ||
              needle === 'data-furniture-walk-through-rooms-chapter'
            ? walkThroughRoomsText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('roomBandSpotlightDuo') || !hubViewText.includes('walkThroughRoomsStrip')) {
  errors.push('DepartmentHubView.tsx missing furniture Phase 2 room duo + strip wiring');
}

const phase2CssNeedles = [
  'department-furniture-room-band-spotlight-duo__veil',
  'department-furniture-walk-through-rooms-strip__carousel',
  '.department-furniture-walk-through-rooms',
  'department-furniture-room-band-spotlight-duo__baseboard',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-living-zone.svg', 'hero-spot-work-zone.svg']) {
  const spotPath = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'furniture-home-and-office', rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:furniture:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('furniture-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(
    uiRoot,
    'public',
    'assets',
    'categories-experience',
    'furniture-home-and-office',
    'collections',
    `${slug}-icon.svg`,
  );
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:furniture:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('furniture-feel-good-icon-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good icon v2 marker`);
  }
}

if (!roomBandSpotlightText.includes('data-furniture-feel-good-section="room-band-spotlight-duo"')) {
  errors.push('FurnitureRoomBandSpotlightDuo.tsx missing room-band-spotlight-duo section marker');
}

if (!walkThroughRoomsText.includes('data-furniture-feel-good-section="walk-through-rooms-strip"')) {
  errors.push('FurnitureWalkThroughRoomsStrip.tsx missing walk-through-rooms-strip section marker');
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-furniture-feel-good-mosaic-skip'],
  ['hubView', '&& !feelGoodFurniture'],
  ['hubView', 'feelGoodFurniture ||'],
  ['lock', "mosaicHeading: 'Choose your room'"],
  ['hubLayout', 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'],
  ['hubLayout', 'featuredFirstTile: true'],
  ['mosaic', 'data-department-collection-mosaic'],
  ['mosaic', 'department-postcard__index'],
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
if (!mosaicGuard.includes('!feelGoodFurniture')) {
  errors.push('DepartmentHubView.tsx must guard SubsectionMosaic with !feelGoodFurniture');
}

if (lockText.includes('choose-your-room-mosaic') || lockText.includes('editorial-mosaic-grid')) {
  errors.push('FURNITURE_HUB_SECTION_STACK must not reference legacy mosaic section ids (Phase 3)');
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
  ['rails', 'data-furniture-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'FURNITURE_COMFORT_FORWARD_RAILS'],
  ['rails', 'feelGoodFurniture'],
  ['spotlight', 'data-furniture-feel-good-spotlight'],
  ['spotlight', 'FURNITURE_ROOM_MOMENTS_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodFurnitureBanners'],
  ['signature', 'data-furniture-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'FURNITURE_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--comfort-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "[data-furniture-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "[data-furniture-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--comfort-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodFurniture={feelGoodFurniture}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodFurniture to product rails');
}

if (!phase4Files.signature.includes('!feelGoodFurniture')) {
  errors.push('DepartmentSignatureRail.tsx must suppress legacy pill masthead when feelGoodFurniture');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'furniture',
  'FurnitureSettleInConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'FurnitureSettleInConfidenceBand',
  'data-furniture-feel-good-settle-in-confidence',
  'data-furniture-feel-good-section="settle-in-confidence-band"',
  'FURNITURE_SETTLE_CONFIDENCE_BAND',
  'FURNITURE_SETTLE_PROMISES',
  'data-furniture-settle-promise',
  'Settle in with confidence',
  'Every room deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('FURNITURE_') ||
    needle.includes('Settle in with') ||
    needle.includes('Every room deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('FurnitureSettleInConfidenceBand') || !hubViewText.includes('feelGoodFurniture ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for settle-in confidence on feel-good furniture');
}

const phase5CssNeedles = ['department-furniture-settle-in-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

if (mockLockText) {
  const mockPhase5Needles = [
    'FURNITURE_SETTLE_CONFIDENCE_BAND',
    'FURNITURE_SETTLE_PROMISES',
    'FURNITURE_FEEL_GOOD_PHASE5_MARKER',
    'Comfort-forward picks',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`mock furniture-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'furniture-home-and-office');
const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-furniture-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-furniture-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'furniture-feel-good-art-v2',
  'furniture-feel-good-tile-v2',
  'furniture-feel-good-icon-v2',
  'DEPRECATED_ORPHANS',
  'feelGoodArtFooter',
  'removeDeprecatedOrphans',
  'feelGoodCollectionHeroSvg',
  'feelGoodHubTileSvg',
  'open-plan-room-panorama',
];

for (const needle of phase6Needles) {
  const source =
    needle.includes('DEPRECATED') ||
    needle.includes('feelGood') ||
    needle.includes('removeDeprecated') ||
    needle.startsWith('open-plan')
      ? artGeneratorText
      : artValidatorText;
  if (!source.includes(needle)) {
    errors.push(`Phase 6 art scripts missing ${needle}`);
  }
}

const sampleArtFiles = [
  'hero-bg.svg',
  'tile-bg.svg',
  'collections/sofas-bg.svg',
  'collections/sofas-icon.svg',
  'collections/sofas-hero.svg',
  'hero-spot-living-zone.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('furniture-feel-good-art-v2')) {
    errors.push(`${rel} missing furniture-feel-good-art-v2 — run pnpm catx:furniture:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/sofas-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('furniture-feel-good-tile-v2')) {
    errors.push('collections/sofas-bg.svg missing furniture-feel-good-tile-v2 — run pnpm catx:furniture:art:generate');
  }
}

const phase7Needles = [
  'data-furniture-feel-good-focus-stack',
  'FURNITURE_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on furniture v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-furniture-walk-through-rooms-strip',
  'department-furniture-room-band-spotlight-duo__card:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--comfort-feel-good',
  'department-furniture-settle-in-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('FURNITURE_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

const catalogPath = path.join(repoRoot, 'CATEGORIES-EXPERIENCE-CATALOG.md');
const catalogText = fs.existsSync(catalogPath) ? fs.readFileSync(catalogPath, 'utf8') : '';
const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, 'utf8') : '';

const phase8Needles = [
  ['plan', 'Phase 8 — Catalog sync & program sign-off'],
  ['plan', 'Phase 8 complete — program signed off'],
  ['catalog', 'feel-good v2 Phases 0–8 complete'],
  ['catalog', 'data-furniture-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Walk through the rooms'],
  ['catalog', 'FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'furniture-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'open-plan room panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'furniture-feel-good-phase0-8', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'furniture-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: 7,
      openPlanRoomHero: true,
      roomBandSpotlightDuo: true,
      walkThroughRoomsStrip: true,
      skipHubMosaic: true,
      phase3MosaicSkip: true,
      comfortForwardRails: true,
      roomMomentsEditorialPair: true,
      signatureComfortRail: true,
      settleInConfidenceBand: true,
      phase6FeelGoodArtSweep: true,
      phase7A11yFocusOrder: true,
      programSignedOff: true,
      feelGoodArtMarker: 'furniture-feel-good-art-v2',
      feelGoodIconMarker: 'furniture-feel-good-icon-v2',
      lockFile: 'src/features/catalogue/department-experience/furniture/furniturePremiumLock.ts',
      mockLockFile: 'buyer-web-app-api-local-mock/scripts/furniture-premium-content-lock.ts',
      planFile: 'FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
      catalogFile: 'CATEGORIES-EXPERIENCE-CATALOG.md',
    },
    null,
    2,
  ),
);
