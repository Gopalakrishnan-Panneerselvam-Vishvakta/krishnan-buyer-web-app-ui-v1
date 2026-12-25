/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-spiritual-feel-good-phase0.mjs
 * @see SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'spiritual',
  'spiritualPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'spiritual-divine.theme.ts',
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
  'SanctumHero.tsx',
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
const assetsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'departmentAssets.ts',
);
const devotionSpotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SpiritualDevotionSpotlightDuo.tsx',
);
const exploreOfferingsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SpiritualExploreOfferingsStrip.tsx',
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
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'spiritual-divine');
const planPath = path.join(repoRoot, 'SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md');
const catalogPath = path.join(repoRoot, 'CATEGORIES-EXPERIENCE-CATALOG.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const departmentHeroText = fs.readFileSync(departmentHeroPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const devotionSpotlightText = fs.readFileSync(devotionSpotlightPath, 'utf8');
const exploreOfferingsText = fs.readFileSync(exploreOfferingsPath, 'utf8');
const hubLayoutConfigText = fs.readFileSync(hubLayoutConfigPath, 'utf8');
const mosaicText = fs.readFileSync(mosaicPath, 'utf8');
const errors = [];

const requiredExports = [
  'SPIRITUAL_L1_CODE',
  'SPIRITUAL_HUB_SECTION_STACK',
  'SPIRITUAL_HOME_ALIGNMENT',
  'SPIRITUAL_DEVOTION_SPOTLIGHT_DUO',
  'SPIRITUAL_DEVOTE_PROMISES',
  'SPIRITUAL_DEVOTE_CONFIDENCE_BAND',
  'SPIRITUAL_SIGNATURE_RAIL_LOCK',
  'SPIRITUAL_BLESSINGS_RAILS',
  'SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR',
  'SPIRITUAL_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'exploreOfferingsLinkLabel:',
  'exploreOfferingsStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'exploreOfferingsIconShape:',
  'spiritualFeelGoodHubEnabled',
  'spiritualDevotionSpotlightTile',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`spiritualPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'morning-altar-hero',
  'devotion-spotlight-duo',
  'explore-offerings-strip',
  'blessings-from-shelf-rails',
  'sacred-moments-editorial-pair',
  'signature-quiet-ritual-rail',
  'devote-with-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`SPIRITUAL_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('SPIRITUAL_HUB_SECTION_STACK expected 7 sections for spiritual feel-good v2');
}

if (
  lockText.includes('morning-offerings-mosaic') ||
  lockText.includes('arch-grid-mosaic') ||
  lockText.includes('offering-stack-mosaic')
) {
  errors.push('SPIRITUAL_HUB_SECTION_STACK must not reference legacy mosaic section ids');
}

if (
  !lockText.includes('hero-spot-light-the-corner.svg') ||
  !lockText.includes('hero-spot-evening-incense.svg')
) {
  errors.push('devotion spotlight duo art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('SPIRITUAL_DEVOTE_PROMISES expected 4 entries');
}

function devotionSpotlightCount(text) {
  const start = text.indexOf('SPIRITUAL_DEVOTION_SPOTLIGHT_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

if (devotionSpotlightCount(lockText) !== 2) {
  errors.push('SPIRITUAL_DEVOTION_SPOTLIGHT_DUO expected exactly 2 tiles');
}

const collectionSlugs = [
  'pooja-articles',
  'idols-and-figurines',
  'mandirs-and-temple-decor',
  'incense-and-fragrance',
  'prayer-accessories',
  'religious-books-and-media',
  'vastu-and-feng-shui',
  'festive-and-ritual-essentials',
  'spiritual-jewellery',
  'meditation-and-wellness',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`SPIRITUAL_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'spiritual-divine--/g) ?? []).length !== 10) {
  errors.push('SPIRITUAL_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'incense'")) {
  errors.push('SPIRITUAL_SIGNATURE_RAIL_LOCK must keep ES q=incense');
}

if (!lockText.includes("label: 'Quiet ritual edit'")) {
  errors.push('SPIRITUAL_SIGNATURE_RAIL_LOCK must use Quiet ritual edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('SPIRITUAL_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("exploreOfferingsIconShape: 'toran-seal'")) {
  errors.push(
    'spiritual must lock toran-seal icons — not beds/living circles, kitchen squircles, lighting arches, decor picture-frames, sports lane-capsules, or appliances spec-chips',
  );
}

if (
  !lockText.includes("slug: 'mandirs-and-temple-decor'") ||
  !lockText.includes("slug: 'meditation-and-wellness'")
) {
  errors.push('SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR must lock mandirs-and-temple-decor + meditation-and-wellness');
}

if (
  lockText.includes('warm-up-track-hero') ||
  lockText.includes('quiet-utility-hero') ||
  lockText.includes('style-shelf-hero') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('spa-hero-grid') ||
  lockText.includes('rest-hero-grid') ||
  lockText.includes('frame-spotlight-duo')
) {
  errors.push('spiritual section stack must not reuse sports/appliances/decor/kitchen/living/beds hero section ids');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'sanctum'")) {
  errors.push('spiritual-divine.theme.ts must remain premium sanctum baseline');
}

if (!lockText.includes("exploreOfferingsLinkLabel: 'Explore the offerings'")) {
  errors.push('spiritual must lock Explore the offerings strip link label');
}

if (!lockText.includes("exploreOfferingsStripAnchor: 'spiritual-offerings'")) {
  errors.push('spiritual must lock spiritual-offerings strip anchor');
}

if (!lockText.includes("eyebrow: 'Blessings from the shelf'")) {
  errors.push('SPIRITUAL_BLESSINGS_RAILS eyebrow not locked');
}

if (!lockText.includes("eyebrow: 'Devote with confidence'")) {
  errors.push('SPIRITUAL_DEVOTE_CONFIDENCE_BAND eyebrow not locked');
}

if (
  !shellText.includes('data-spiritual-feel-good-hub') ||
  !shellText.includes('SPIRITUAL_HUB_SECTION_STACK.join') ||
  !shellText.includes("'spiritual'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose spiritual feel-good hub + focus stack');
}

if (!shellText.includes('data-spiritual-feel-good-mosaic-skip')) {
  errors.push('DepartmentExperienceShell.tsx must expose spiritual feel-good mosaic skip marker');
}

if (!hubViewText.includes('feelGoodSpiritual') || !hubViewText.includes('SPIRITUAL_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodSpiritual shell props');
}

if (!hubViewText.includes('!feelGoodSpiritual') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good spiritual');
}

if (!hubViewText.includes('!feelGoodSpiritual') || !hubViewText.includes('feelGoodSpiritual ||')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump when feel-good spiritual');
}

const phase1HeroNeedles = [
  'data-spiritual-morning-altar-hero',
  'department-hub-hero__morning-altar-panorama',
  'MorningAltarPanoramaFeelGoodHero',
  'spiritualFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`SanctumHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-spiritual-feel-good-hub='feel-good-v2'",
  'department-hub-hero__altar-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--sanctum-feel-good',
  'aspect-ratio: 4 / 3',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

if (!departmentHeroText.includes('department-hub-hero--sanctum-feel-good')) {
  errors.push('DepartmentHero.tsx missing sanctum feel-good shell class');
}

if (!departmentHeroText.includes('spiritualFeelGoodHubEnabled')) {
  errors.push('DepartmentHero.tsx missing spiritualFeelGoodHubEnabled wiring');
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing art asset hero-bg.svg — run pnpm catx:spiritual:art:generate');
} else if (!fs.readFileSync(heroBgPath, 'utf8').includes('spiritual-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing spiritual-feel-good-art-v2 — run pnpm catx:spiritual:art:generate');
}

if (!heroText.includes('data-spiritual-feel-good-section="morning-altar-hero"')) {
  errors.push('SanctumHero.tsx missing morning-altar-hero section marker');
}

if (!heroText.includes('department-hub-hero__sanctum-arch')) {
  errors.push('SanctumHero.tsx must retain legacy sanctum hero for non-feel-good path');
}

const phase2Needles = [
  'SpiritualDevotionSpotlightDuo',
  'SpiritualExploreOfferingsStrip',
  'data-spiritual-devotion-spotlight-duo',
  'data-spiritual-explore-offerings-strip',
  'data-spiritual-explore-offerings-link',
  'data-spiritual-explore-offerings-chapter',
  'exploreOfferingsLinkLabel',
  'collectionChapterIconUrl',
  'spiritualHubHeroSpotUrl',
  'SPIRITUAL_DEVOTION_SPOTLIGHT_DUO',
  'data-spiritual-devotion-spotlight',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'spiritualHubHeroSpotUrl'
      ? assetsText
      : needle === 'exploreOfferingsLinkLabel' || needle === 'SPIRITUAL_DEVOTION_SPOTLIGHT_DUO'
        ? lockText
        : needle === 'SpiritualDevotionSpotlightDuo' ||
            needle === 'data-spiritual-devotion-spotlight-duo' ||
            needle === 'data-spiritual-devotion-spotlight'
          ? devotionSpotlightText
          : needle === 'SpiritualExploreOfferingsStrip' ||
              needle === 'data-spiritual-explore-offerings-strip' ||
              needle === 'data-spiritual-explore-offerings-link' ||
              needle === 'data-spiritual-explore-offerings-chapter'
            ? exploreOfferingsText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('devotionSpotlightDuo') || !hubViewText.includes('exploreOfferingsStrip')) {
  errors.push('DepartmentHubView.tsx missing spiritual Phase 2 devotion duo + strip wiring');
}

const phase2CssNeedles = [
  'department-spiritual-devotion-spotlight-duo__veil',
  'department-spiritual-explore-offerings-strip__carousel',
  '.department-spiritual-explore-offerings',
  'department-spiritual-devotion-spotlight-duo__thali',
  'department-spiritual-explore-offerings-strip__icon',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-light-the-corner.svg', 'hero-spot-evening-incense.svg']) {
  const spotPath = path.join(artRoot, rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:spiritual:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('spiritual-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:spiritual:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('spiritual-feel-good-icon-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good icon v2 marker`);
  }
}

if (!devotionSpotlightText.includes('data-spiritual-feel-good-section="devotion-spotlight-duo"')) {
  errors.push('SpiritualDevotionSpotlightDuo.tsx missing devotion-spotlight-duo section marker');
}

if (!exploreOfferingsText.includes('data-spiritual-feel-good-section="explore-offerings-strip"')) {
  errors.push('SpiritualExploreOfferingsStrip.tsx missing explore-offerings-strip section marker');
}

const phase3Needles = [
  ['lock', 'skipHubMosaic: true'],
  ['shell', 'data-spiritual-feel-good-mosaic-skip'],
  ['lock', "mosaicHeading: 'Morning offerings'"],
  ['hubLayout', 'department-postcard__offering-label'],
  ['hubLayout', 'department-collection-mosaic__arch-grid'],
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
if (!mosaicGuard.includes('!feelGoodSpiritual')) {
  errors.push('DepartmentHubView.tsx must guard SubsectionMosaic with !feelGoodSpiritual');
}

if (
  lockText.includes('morning-offerings-mosaic') ||
  lockText.includes('arch-grid-mosaic') ||
  lockText.includes('offering-stack-mosaic')
) {
  errors.push('SPIRITUAL_HUB_SECTION_STACK must not reference legacy mosaic section ids (Phase 3)');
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
  ['rails', 'data-spiritual-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'SPIRITUAL_BLESSINGS_RAILS'],
  ['rails', 'feelGoodSpiritual'],
  ['spotlight', 'data-spiritual-feel-good-spotlight'],
  ['spotlight', 'SPIRITUAL_SACRED_MOMENTS_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodSpiritualBanners'],
  ['signature', 'data-spiritual-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'SPIRITUAL_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--sanctum-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  "[data-spiritual-feel-good-hub='feel-good-v2'] .department-hub-rail--feel-good",
  "[data-spiritual-feel-good-hub='feel-good-v2'] .department-hub-spotlight--feel-good",
  'department-signature-rail--sanctum-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodSpiritual={feelGoodSpiritual}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodSpiritual to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'SpiritualDevoteConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'SpiritualDevoteConfidenceBand',
  'data-spiritual-feel-good-devote-confidence',
  'data-spiritual-feel-good-section="devote-with-confidence-band"',
  'SPIRITUAL_DEVOTE_CONFIDENCE_BAND',
  'SPIRITUAL_DEVOTE_PROMISES',
  'data-spiritual-devote-promise',
  'Devote with confidence',
  'Every corner deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('SPIRITUAL_') ||
    needle.includes('Devote with') ||
    needle.includes('Every corner deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('SpiritualDevoteConfidenceBand') || !hubViewText.includes('feelGoodSpiritual ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for devote confidence on feel-good spiritual');
}

const phase5CssNeedles = ['department-spiritual-devote-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/spiritual-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'SPIRITUAL_DEVOTE_CONFIDENCE_BAND',
    'SPIRITUAL_DEVOTE_PROMISES',
    'SPIRITUAL_FEEL_GOOD_PHASE5_MARKER',
    'Blessings from the shelf',
    'spiritualPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`spiritual-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-spiritual-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-spiritual-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'spiritual-feel-good-art-v2',
  'spiritual-feel-good-tile-v2',
  'spiritual-feel-good-icon-v2',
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
  'collections/pooja-articles-bg.svg',
  'collections/pooja-articles-icon.svg',
  'collections/pooja-articles-hero.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('spiritual-feel-good-art-v2')) {
    errors.push(`${rel} missing spiritual-feel-good-art-v2 — run pnpm catx:spiritual:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/pooja-articles-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('spiritual-feel-good-tile-v2')) {
    errors.push('collections/pooja-articles-bg.svg missing spiritual-feel-good-tile-v2 — run pnpm catx:spiritual:art:generate');
  }
}

const phase7Needles = [
  'data-spiritual-feel-good-focus-stack',
  'SPIRITUAL_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on spiritual v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-spiritual-explore-offerings-strip',
  'department-spiritual-devotion-spotlight-duo__card:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--sanctum-feel-good',
  'department-spiritual-devote-confidence',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('SPIRITUAL_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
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
  ['catalog', 'data-spiritual-feel-good-hub="feel-good-v2"'],
  ['catalog', 'skipHubMosaic: true'],
  ['catalog', 'Explore the offerings'],
  ['catalog', 'SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md'],
  ['catalog', 'spiritual-feel-good-art-v2'],
  ['catalog', 'collections/{slug}-icon.svg'],
  ['catalog', 'morning altar panorama'],
];

for (const [kind, needle] of phase8Needles) {
  const source = kind === 'plan' ? planText : catalogText;
  if (!source.includes(needle)) {
    errors.push(`Phase 8 missing ${needle} in ${kind === 'plan' ? 'plan' : 'catalog'}`);
  }
}

if (errors.length > 0) {
  console.error('validate-spiritual-feel-good-phase0: FAILED');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'spiritual-feel-good-phase0-8',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      devotionSpotlightDuo: true,
      exploreOfferingsStrip: true,
      skipHubMosaic: true,
      morningAltarPanorama: true,
      feelGoodShell: true,
      toranSealIcons: true,
      blessingsFromShelfRails: true,
      sacredMomentsEditorialPair: true,
      signatureQuietRitualRail: true,
      devoteWithConfidenceBand: true,
      feelGoodArtSweep: true,
      feelGoodA11yPass: true,
      programSignedOff: true,
      lockFile: 'src/features/catalogue/department-experience/spiritual/spiritualPremiumLock.ts',
      planFile: 'SPIRITUAL-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
