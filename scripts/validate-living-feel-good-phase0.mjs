/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-living-feel-good-phase0.mjs
 * @see LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'living',
  'livingPremiumLock.ts',
);
const heroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hub-hero-variants',
  'LinenHero.tsx',
);
const shellPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentExperienceShell.tsx',
);
const tokensPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'department-experience-tokens.css',
);
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'home-and-living-furnishings');
const planPath = path.join(repoRoot, 'LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md');

const stripPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'LivingQuickLayerStrip.tsx',
);
const hubViewPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHubView.tsx',
);

const lockText = fs.readFileSync(lockPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const stripText = fs.readFileSync(stripPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const errors = [];

const requiredExports = [
  'LIVING_L1_CODE',
  'LIVING_HUB_SECTION_STACK',
  'LIVING_HOME_ALIGNMENT',
  'LIVING_SPA_HERO_SIDE_TILES',
  'LIVING_REST_PROMISES',
  'LIVING_LAYER_CONFIDENCE_BAND',
  'LIVING_SIGNATURE_RAIL_LOCK',
  'LIVING_EVERYDAY_PICKS_RAILS',
  'LIVING_LAYER_EDITORIAL_PAIR',
  'LIVING_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'chooseLayersLinkLabel:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'livingFeelGoodHubEnabled',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`livingPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'spa-hero-grid',
  'quick-layer-strip',
  'everyday-picks-rails',
  'layer-editorial-pair',
  'signature-spa-rail',
  'layer-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`LIVING_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (lockText.includes('choose-your-ritual-mosaic') || lockText.includes('choose-your-layer-mosaic')) {
  errors.push('section stack must not include mosaic section id');
}

if (!lockText.includes('hero-side-bath-linen.svg') || !lockText.includes('hero-side-bedding.svg')) {
  errors.push('hero side tile art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('LIVING_REST_PROMISES expected 4 entries');
}

const collectionSlugs = [
  'bedding',
  'bath-linen',
  'curtains-and-window',
  'cushions-and-covers',
  'rugs-and-carpets',
  'bathroom-accessories',
  'storage-and-organization',
  'hardware-and-fittings',
  'table-linen',
  'laundry-and-utility',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`LIVING_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'home-and-living-furnishings--/g) ?? []).length !== 10) {
  errors.push('LIVING_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'bath'")) {
  errors.push('LIVING_SIGNATURE_RAIL_LOCK must keep ES q=bath');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('LIVING_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

const phase1HeroNeedles = [
  'data-living-spa-hero-grid',
  'department-hub-hero__spa-grid',
  'LinenFeelGoodHero',
  'livingHubHeroSideUrl',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`LinenHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-living-feel-good-hub='feel-good-v2'",
  'department-hub-hero__spa-main-veil',
  'background: #eaeded',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

for (const rel of ['hero-bg.svg', 'hero-side-bath-linen.svg', 'hero-side-bedding.svg']) {
  if (!fs.existsSync(path.join(artRoot, rel))) {
    errors.push(`missing art asset ${rel}`);
  }
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (fs.existsSync(heroBgPath) && !fs.readFileSync(heroBgPath, 'utf8').includes('living-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing feel-good art v2 marker — run pnpm catx:living:art:generate');
}

if (
  !shellText.includes('data-living-feel-good-hub') ||
  !shellText.includes('LIVING_HUB_SECTION_STACK.join')
) {
  errors.push('DepartmentExperienceShell.tsx missing living feel-good shell markers');
}

const phase2Needles = [
  'LivingQuickLayerStrip',
  'data-living-quick-layer-strip',
  'data-living-choose-layers-link',
  'data-living-quick-layer-chapter',
  'chooseLayersLinkLabel',
  'collectionChapterIconUrl',
  'living-quick-layer-strip',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl'
      ? fs.readFileSync(path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'departmentAssets.ts'), 'utf8')
      : needle === 'chooseLayersLinkLabel'
        ? lockText
        : stripText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('LivingQuickLayerStrip') || !hubViewText.includes('quickLayerStrip')) {
  errors.push('DepartmentHubView.tsx missing LivingQuickLayerStrip wiring');
}

if (!hubViewText.includes('feelGoodLiving || playful')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump on feel-good living');
}

if (!hubViewText.includes('!feelGoodBeds && !feelGoodLiving')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good living');
}

const phase2CssNeedles = [
  'department-living-quick-layer-strip__carousel',
  '.department-living-quick-layer-strip',
  'department-living-choose-layers',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:living:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('living-feel-good-art-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good art v2 marker`);
  }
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
  ['rails', 'data-living-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'LIVING_EVERYDAY_PICKS_RAILS'],
  ['rails', 'feelGoodLiving'],
  ['spotlight', 'data-living-feel-good-spotlight'],
  ['spotlight', 'LIVING_LAYER_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodLivingBanners'],
  ['signature', 'data-living-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'LIVING_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--linen-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  'department-hub-rail--feel-good',
  'department-hub-spotlight--feel-good',
  'department-signature-rail--linen-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodLiving={feelGoodLiving}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodLiving to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'LivingLayerConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'LivingLayerConfidenceBand',
  'data-living-feel-good-layer-confidence',
  'data-living-feel-good-section="layer-confidence-band"',
  'LIVING_LAYER_CONFIDENCE_BAND',
  'LIVING_REST_PROMISES',
  'data-living-layer-promise',
  'Layer with confidence',
  'Everyday spa at home',
];

for (const needle of phase5Needles) {
  const source = needle.startsWith('LIVING_') || needle.includes('Layer with') || needle.includes('Everyday spa')
    ? lockText
    : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('LivingLayerConfidenceBand') || !hubViewText.includes('feelGoodLiving ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for layer confidence on feel-good living');
}

const phase5CssNeedles = ['department-living-layer-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/living-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'LIVING_LAYER_CONFIDENCE_BAND',
    'LIVING_REST_PROMISES',
    'LIVING_FEEL_GOOD_PHASE5_MARKER',
    'breathable comfort',
    'livingPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`living-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-living-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-living-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'living-feel-good-art-v2',
  'living-feel-good-tile-v2',
  'DEPRECATED_ORPHANS',
  'feelGoodArtFooter',
  'removeDeprecatedOrphans',
];

for (const needle of phase6Needles) {
  const source = needle.includes('DEPRECATED') || needle.includes('feelGood') || needle.includes('removeDeprecated')
    ? artGeneratorText
    : artValidatorText;
  if (!source.includes(needle)) {
    errors.push(`Phase 6 art scripts missing ${needle}`);
  }
}

const sampleArtFiles = ['hero-bg.svg', 'collections/bath-linen-bg.svg', 'collections/bedding-icon.svg'];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('living-feel-good-art-v2')) {
    errors.push(`${rel} missing living-feel-good-art-v2 — run catx:living:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/bath-linen-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('living-feel-good-tile-v2')) {
    errors.push('collections/bath-linen-bg.svg missing living-feel-good-tile-v2 — run catx:living:art:generate');
  }
}

const phase7Needles = [
  'data-living-feel-good-focus-stack',
  'LIVING_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on living v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-living-quick-layer-strip',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--linen-feel-good',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('LIVING_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'living-feel-good-phase0', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'living-feel-good-phase0-7',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      heroGrid: true,
      quickLayerStrip: true,
      mosaicSkipped: true,
      railsEditorialSignature: true,
      layerConfidenceBand: true,
      feelGoodArtSweep: true,
      qaA11yFocusOrder: true,
      lockFile: 'src/features/catalogue/department-experience/living/livingPremiumLock.ts',
      planFile: 'LIVING-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
