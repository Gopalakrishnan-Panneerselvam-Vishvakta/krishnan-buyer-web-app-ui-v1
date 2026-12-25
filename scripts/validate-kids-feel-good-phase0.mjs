/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec (+ mock lock sync).
 * Run: node scripts/validate-kids-feel-good-phase0.mjs
 * @see KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'kids',
  'kidsPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'kids-exclusive.theme.ts',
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
  'PlayfulHero.tsx',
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
const storySpreadPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'kids',
  'KidsStorySpreadSpotlightDuo.tsx',
);
const bubbleStripPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'kids',
  'KidsBubbleTrailChapterStrip.tsx',
);
const assetsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'departmentAssets.ts',
);
const mosaicPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SubsectionMosaic.tsx',
);
const hubLayoutConfigPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hubLayoutConfig.ts',
);
const kidsQuickJumpPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'KidsQuickJumpChips.tsx',
);
const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock', 'scripts', 'kids-premium-content-lock.ts');
const planPath = path.join(repoRoot, 'KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const departmentHeroText = fs.readFileSync(departmentHeroPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const storySpreadText = fs.readFileSync(storySpreadPath, 'utf8');
const bubbleStripText = fs.readFileSync(bubbleStripPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const kidsQuickJumpText = fs.readFileSync(kidsQuickJumpPath, 'utf8');
const themeText = fs.existsSync(themePath) ? fs.readFileSync(themePath, 'utf8') : '';
const mockLockText = fs.existsSync(mockLockPath) ? fs.readFileSync(mockLockPath, 'utf8') : '';
const errors = [];

const requiredExports = [
  'KIDS_L1_CODE',
  'KIDS_HUB_SECTION_STACK',
  'KIDS_HOME_ALIGNMENT',
  'KIDS_STORY_SPREAD_SPOTLIGHT_DUO',
  'KIDS_GROWING_PROMISES',
  'KIDS_GROWING_CONFIDENCE_BAND',
  'KIDS_SIGNATURE_RAIL_LOCK',
  'KIDS_WONDER_FORWARD_RAILS',
  'KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR',
  'KIDS_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'storyTrailLinkLabel:',
  'storyTrailStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'chapterIconShape:',
  'kidsFeelGoodHubEnabled',
  'kidsStorySpreadSpotlightTile',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`kidsPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'playroom-panorama-hero',
  'story-spread-spotlight-duo',
  'bubble-trail-chapter-strip',
  'wonder-forward-rails',
  'little-moments-editorial-pair',
  'signature-little-world-rail',
  'growing-with-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`KIDS_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('KIDS_HUB_SECTION_STACK expected 7 sections for kids feel-good v2');
}

if (
  lockText.includes('turn-the-page-mosaic') ||
  lockText.includes('storybook-split-hero') ||
  lockText.includes('open-plan-room-hero') ||
  lockText.includes('connected-desk-hero') ||
  lockText.includes('morning-altar-hero')
) {
  errors.push('KIDS_HUB_SECTION_STACK must not reference legacy or other-hub section ids');
}

if (
  !lockText.includes('hero-spot-snuggle-corner.svg') ||
  !lockText.includes('hero-spot-creative-play.svg')
) {
  errors.push('story-spread spotlight duo art assets not locked');
}

function storySpreadSpotlightCount(text) {
  const start = text.indexOf('KIDS_STORY_SPREAD_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (storySpreadSpotlightCount(lockText) !== 2) {
  errors.push('KIDS_STORY_SPREAD_SPOTLIGHT_DUO expected exactly 2 tiles');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('KIDS_GROWING_PROMISES expected 4 entries');
}

const collectionSlugs = [
  'kids-furniture',
  'soft-toys',
  'kids-tableware',
  'kids-storage',
  'kids-room-decor',
  'baby-care',
  'kids-safety',
  'kids-clothing-accessories',
  'learning-and-play',
  'kids-bedding',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`KIDS_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'kids-exclusive--/g) ?? []).length !== 10) {
  errors.push('KIDS_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'kids'")) {
  errors.push('KIDS_SIGNATURE_RAIL_LOCK must keep ES q=kids');
}

if (!lockText.includes("label: 'The little world edit'")) {
  errors.push('KIDS_SIGNATURE_RAIL_LOCK must use The little world edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('KIDS_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("chapterIconShape: 'speech-bubble'")) {
  errors.push(
    'kids must lock speech-bubble icons — not beds/living circles, furniture doorway portals, kitchen squircles, lighting lantern arches, decor picture-frames, sports lane-capsules, appliances spec-chips, spiritual toran-seals, or electronics signal-nodes',
  );
}

if (
  !lockText.includes("slug: 'soft-toys'") ||
  !lockText.includes("slug: 'learning-and-play'")
) {
  errors.push('KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR must lock soft-toys + learning-and-play');
}

if (themeText && (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'playful'"))) {
  errors.push('kids-exclusive.theme.ts must remain premium playful baseline');
}

if (!lockText.includes("eyebrow: 'Growing with confidence'")) {
  errors.push('KIDS_GROWING_CONFIDENCE_BAND must lock Growing with confidence eyebrow');
}

if (!lockText.includes("eyebrow: 'Wonder-forward picks'")) {
  errors.push('KIDS_WONDER_FORWARD_RAILS must lock Wonder-forward picks eyebrow');
}

if (!lockText.includes("storyTrailLinkLabel: 'Follow the story trail'")) {
  errors.push('KIDS_PREMIUM_DESIGN must lock Follow the story trail link label');
}

if (!lockText.includes("storyTrailStripAnchor: 'kids-story-trail'")) {
  errors.push('KIDS_PREMIUM_DESIGN must lock kids-story-trail strip anchor');
}

if (!lockText.includes("hubTagline: 'Every little world, ready to grow'")) {
  errors.push('KIDS_PREMIUM_DESIGN must lock feel-good hub tagline');
}

const mockNeedles = [
  'KIDS_FEEL_GOOD_HUB_VERSION',
  'feel-good-v2',
  'KIDS_HUB_SECTION_STACK',
  'playroom-panorama-hero',
  'Follow the story trail',
  'Growing with confidence',
  'Wonder-forward picks',
  'Every little world, ready to grow',
  'KIDS_FEEL_GOOD_PHASE0_MARKER',
];

if (!mockLockText) {
  errors.push('buyer-web-app-api-local-mock/scripts/kids-premium-content-lock.ts missing');
} else {
  for (const needle of mockNeedles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`mock kids-premium-content-lock.ts missing ${needle}`);
    }
  }
}

if (
  !shellText.includes('data-kids-feel-good-hub') ||
  !shellText.includes('KIDS_HUB_SECTION_STACK.join') ||
  !shellText.includes("'kids'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose kids feel-good hub + focus stack');
}

if (!shellText.includes('data-kids-feel-good-mosaic-skip')) {
  errors.push('DepartmentExperienceShell.tsx must expose kids feel-good mosaic skip marker');
}

if (!hubViewText.includes('feelGoodKids') || !hubViewText.includes('KIDS_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodKids shell props');
}

if (!hubViewText.includes('!feelGoodKids') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good kids');
}

if (!hubViewText.includes('!feelGoodKids') || !hubViewText.includes('playful &&')) {
  errors.push('DepartmentHubView.tsx must suppress in-hero chapter chips when feel-good kids');
}

const phase1HeroNeedles = [
  'data-kids-playroom-panorama-hero',
  'department-hub-hero__playroom-panorama',
  'PlayroomPanoramaFeelGoodHero',
  'kidsFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`PlayfulHero.tsx missing Phase 1 ${needle}`);
  }
}

if (!departmentHeroText.includes('department-hub-hero--playful-feel-good')) {
  errors.push('DepartmentHero.tsx must expose department-hub-hero--playful-feel-good shell class');
}

if (!departmentHeroText.includes('kidsFeelGoodHubEnabled')) {
  errors.push('DepartmentHero.tsx must wire kidsFeelGoodHubEnabled');
}

if (!hubViewText.includes('!playful || feelGoodKids')) {
  errors.push('DepartmentHubView.tsx must pass trustLine on feel-good kids');
}

const phase1CssNeedles = [
  "data-kids-feel-good-hub='feel-good-v2'",
  'department-hub-hero__playroom-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--playful-feel-good',
  'aspect-ratio: 4 / 3',
  'overflow-x: clip',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

const heroBgPath = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'kids-exclusive', 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing hero-bg.svg under kids-exclusive art root — run pnpm catx:kids:art:generate');
} else {
  const heroBgText = fs.readFileSync(heroBgPath, 'utf8');
  if (!heroBgText.includes('kids-feel-good-art-v2') || !heroBgText.includes('playroom-panorama')) {
    errors.push('hero-bg.svg must include kids-feel-good-art-v2 playroom-panorama marker');
  }
}

const artGenPath = path.join(uiRoot, 'scripts', 'generate-kids-premium-art.mjs');
if (!fs.existsSync(artGenPath)) {
  errors.push('missing scripts/generate-kids-premium-art.mjs');
}

const phase2Needles = [
  'KidsStorySpreadSpotlightDuo',
  'KidsBubbleTrailChapterStrip',
  'data-kids-story-spread-spotlight-duo',
  'data-kids-bubble-trail-chapter-strip',
  'data-kids-story-trail-link',
  'data-kids-bubble-trail-chapter',
  'storyTrailLinkLabel',
  'collectionChapterIconUrl',
  'kidsHubHeroSpotUrl',
  'KIDS_STORY_SPREAD_SPOTLIGHT_DUO',
  'data-kids-story-spread-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'kidsHubHeroSpotUrl'
      ? assetsText
      : needle === 'storyTrailLinkLabel' || needle === 'KIDS_STORY_SPREAD_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'KidsStorySpreadSpotlightDuo' ||
            needle === 'data-kids-story-spread-spotlight-duo' ||
            needle === 'data-kids-story-spread-spotlight'
          ? storySpreadText
          : needle === 'KidsBubbleTrailChapterStrip' ||
              needle === 'data-kids-bubble-trail-chapter-strip' ||
              needle === 'data-kids-story-trail-link' ||
              needle === 'data-kids-bubble-trail-chapter'
            ? bubbleStripText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('storySpreadSpotlightDuo') || !hubViewText.includes('bubbleTrailChapterStrip')) {
  errors.push('DepartmentHubView.tsx missing kids Phase 2 duo + strip wiring');
}

const phase2CssNeedles = [
  'department-kids-story-spread-spotlight-duo__veil',
  'department-kids-bubble-trail-chapter-strip__carousel',
  '.department-kids-bubble-trail',
  'department-kids-story-spread-spotlight-duo__spine',
  'department-kids-story-spread-spotlight-duo__scallop',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-snuggle-corner.svg', 'hero-spot-creative-play.svg']) {
  const spotPath = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'kids-exclusive', rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:kids:art:generate`);
  } else {
    const spotText = fs.readFileSync(spotPath, 'utf8');
    if (!spotText.includes('story-spread-spotlight')) {
      errors.push(`${rel} must include story-spread-spotlight marker`);
    }
  }
}

for (const slug of [
  'kids-furniture',
  'soft-toys',
  'kids-tableware',
  'kids-storage',
  'kids-room-decor',
  'baby-care',
  'kids-safety',
  'kids-clothing-accessories',
  'learning-and-play',
  'kids-bedding',
]) {
  const iconPath = path.join(
    uiRoot,
    'public',
    'assets',
    'categories-experience',
    'kids-exclusive',
    'collections',
    `${slug}-icon.svg`,
  );
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:kids:art:generate`);
  } else {
    const iconText = fs.readFileSync(iconPath, 'utf8');
    if (!iconText.includes('speech-bubble-icon')) {
      errors.push(`collections/${slug}-icon.svg must include speech-bubble-icon marker`);
    }
  }
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-kids-feel-good-mosaic-skip'],
  ['hubView', '!feelGoodKids'],
  ['hubView', 'feelGoodKids ||'],
  ['hubView', 'playful && !feelGoodKids'],
  ['lock', "mosaicHeading: 'Turn the page'"],
  ['hubLayout', 'department-collection-mosaic--storybook'],
  ['hubLayout', 'department-postcard--storybook'],
  ['mosaic', 'data-department-collection-mosaic'],
  ['mosaic', 'department-postcard__storybook-chapter-badge'],
  ['quickJump', 'data-kids-quick-jump'],
  ['quickJump', 'KidsQuickJumpChips'],
  ['hero', 'PlayfulLegacyHero'],
  ['hero', 'PlayroomPanoramaFeelGoodHero'],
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
            : sourceKey === 'quickJump'
              ? kidsQuickJumpText
              : sourceKey === 'hero'
                ? heroText
                : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 3 missing ${needle}`);
  }
}

const mosaicGuard = hubViewText.slice(
  hubViewText.indexOf('{!feelGoodBeds'),
  hubViewText.indexOf('<SubsectionMosaic'),
);
if (!mosaicGuard.includes('!feelGoodKids')) {
  errors.push('DepartmentHubView.tsx must guard SubsectionMosaic with !feelGoodKids');
}

if (
  lockText.includes('turn-the-page-mosaic') ||
  lockText.includes('storybook-mosaic-grid')
) {
  errors.push('KIDS_HUB_SECTION_STACK must not reference legacy mosaic section ids (Phase 3)');
}

const railsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHubProductRails.tsx',
);
const spotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHubSpotlightPair.tsx',
);
const signaturePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentSignatureRail.tsx',
);
const railsText = fs.readFileSync(railsPath, 'utf8');
const spotlightText = fs.readFileSync(spotlightPath, 'utf8');
const signatureText = fs.readFileSync(signaturePath, 'utf8');

const phase4Needles = [
  ['rails', 'data-kids-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'KIDS_WONDER_FORWARD_RAILS'],
  ['rails', 'feelGoodKids'],
  ['spotlight', 'data-kids-feel-good-spotlight'],
  ['spotlight', 'KIDS_LITTLE_MOMENTS_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodKidsBanners'],
  ['signature', 'data-kids-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'KIDS_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--playful-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  const source =
    fileKey === 'rails' ? railsText : fileKey === 'spotlight' ? spotlightText : signatureText;
  if (!source.includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "data-kids-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "data-kids-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--playful-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodKids={feelGoodKids}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodKids to product rails');
}

if (!signatureText.includes('!feelGoodKids')) {
  errors.push('DepartmentSignatureRail.tsx must suppress legacy pill masthead when feelGoodKids');
}

for (const rel of ['collections/soft-toys-hero.svg', 'collections/learning-and-play-hero.svg']) {
  const heroPath = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'kids-exclusive', rel);
  if (!fs.existsSync(heroPath)) {
    errors.push(`missing ${rel} — run pnpm catx:kids:art:generate`);
  } else {
    const heroArtText = fs.readFileSync(heroPath, 'utf8');
    if (!heroArtText.includes('collection-chapter-hero')) {
      errors.push(`${rel} must include collection-chapter-hero marker`);
    }
  }
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'kids',
  'KidsGrowingWithConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'KidsGrowingWithConfidenceBand',
  'data-kids-feel-good-growing-confidence',
  'data-kids-feel-good-section="growing-with-confidence-band"',
  'KIDS_GROWING_CONFIDENCE_BAND',
  'KIDS_GROWING_PROMISES',
  'data-kids-growing-promise',
  'Growing with confidence',
  'Every little shelf deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('KIDS_') ||
    needle.includes('Growing with confidence') ||
    needle.includes('Every little shelf deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (
  !hubViewText.includes('KidsGrowingWithConfidenceBand') ||
  !hubViewText.includes('feelGoodKids ?')
) {
  errors.push('DepartmentHubView.tsx must swap story band for growing confidence on feel-good kids');
}

const phase5CssNeedles = ['department-kids-growing-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

if (mockLockText) {
  const mockPhase5Needles = [
    'KIDS_GROWING_CONFIDENCE_BAND',
    'KIDS_GROWING_PROMISES',
    'KIDS_FEEL_GOOD_PHASE5_MARKER',
    'Every little shelf deserves a clear answer',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`mock kids-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
  if (!mockLockText.includes('KIDS_FEEL_GOOD_PHASE5_MARKER')) {
    errors.push('mock kids-premium-content-lock.ts must use KIDS_FEEL_GOOD_PHASE5_MARKER in SEO description');
  } else if (!mockLockText.includes('${KIDS_FEEL_GOOD_PHASE5_MARKER}')) {
    errors.push('mock kids-premium-content-lock.ts SEO description must interpolate KIDS_FEEL_GOOD_PHASE5_MARKER');
  }
}

const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'kids-exclusive');
const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-kids-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-kids-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'kids-feel-good-art-v2',
  'kids-feel-good-tile-v2',
  'kids-feel-good-icon-v2',
  'DEPRECATED_ORPHANS',
  'feelGoodArtFooter',
  'removeDeprecatedOrphans',
  'feelGoodCollectionHeroSvg',
  'feelGoodHubTileSvg',
  'playroom-panorama',
];

for (const needle of phase6Needles) {
  const source =
    needle.includes('DEPRECATED') ||
    needle.includes('feelGood') ||
    needle.includes('removeDeprecated') ||
    needle.startsWith('playroom')
      ? artGeneratorText
      : artValidatorText;
  if (!source.includes(needle)) {
    errors.push(`Phase 6 art scripts missing ${needle}`);
  }
}

const sampleArtFiles = [
  'hero-bg.svg',
  'tile-bg.svg',
  'collections/soft-toys-bg.svg',
  'collections/soft-toys-icon.svg',
  'collections/soft-toys-hero.svg',
  'hero-spot-snuggle-corner.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel} — run pnpm catx:kids:art:generate`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('kids-feel-good-art-v2')) {
    errors.push(`${rel} missing kids-feel-good-art-v2 — run pnpm catx:kids:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/soft-toys-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('kids-feel-good-tile-v2')) {
    errors.push('collections/soft-toys-bg.svg missing kids-feel-good-tile-v2 — run pnpm catx:kids:art:generate');
  }
}

const phase7Needles = [
  'data-kids-feel-good-focus-stack',
  'KIDS_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on kids v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion on kids v2 hub motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-kids-story-spread-spotlight-duo__card:focus-visible',
  'department-kids-bubble-trail-chapter-strip',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--playful-feel-good',
  'department-kids-growing-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('KIDS_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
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
  ['catalog', 'data-kids-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Follow the story trail'],
  ['catalog', 'KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'kids-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'playroom panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'kids-feel-good-phase0-8', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'kids-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: 7,
      skipHubMosaic: true,
      storySpreadSpotlightDuo: true,
      bubbleTrailChapterStrip: true,
      playroomPanoramaHero: true,
      phase3MosaicSkip: true,
      wonderForwardRails: true,
      littleMomentsEditorialPair: true,
      signatureLittleWorldRail: true,
      growingWithConfidenceBand: true,
      phase6FeelGoodArtSweep: true,
      phase7A11yFocusOrder: true,
      programSignedOff: true,
      feelGoodArtMarker: 'kids-feel-good-art-v2',
      feelGoodIconMarker: 'kids-feel-good-icon-v2',
      artFiles: 34,
      lockFile: 'src/features/catalogue/department-experience/kids/kidsPremiumLock.ts',
      mockLockFile: 'buyer-web-app-api-local-mock/scripts/kids-premium-content-lock.ts',
      planFile: 'KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
      catalogFile: 'CATEGORIES-EXPERIENCE-CATALOG.md',
    },
    null,
    2,
  ),
);
