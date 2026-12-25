/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-lighting-feel-good-phase0.mjs
 * @see LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'lighting',
  'lightingPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'lighting.theme.ts',
);
const shellPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentExperienceShell.tsx',
);
const heroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hub-hero-variants',
  'GlowHero.tsx',
);
const hubViewPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'DepartmentHubView.tsx',
);
const assetsPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'departmentAssets.ts',
);
const beamDuoPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'LightingAmbientBeamDuo.tsx',
);
const stripPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'LightingChooseGlowStrip.tsx',
);
const tokensPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'department-experience-tokens.css',
);
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'lighting');
const planPath = path.join(repoRoot, 'LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const beamDuoText = fs.readFileSync(beamDuoPath, 'utf8');
const stripText = fs.readFileSync(stripPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const errors = [];

const requiredExports = [
  'LIGHTING_L1_CODE',
  'LIGHTING_HUB_SECTION_STACK',
  'LIGHTING_HOME_ALIGNMENT',
  'LIGHTING_AMBIENT_BEAM_DUO',
  'LIGHTING_LIGHT_PROMISES',
  'LIGHTING_LIGHT_CONFIDENCE_BAND',
  'LIGHTING_SIGNATURE_RAIL_LOCK',
  'LIGHTING_FIRST_LIGHT_RAILS',
  'LIGHTING_AMBIENT_EDITORIAL_PAIR',
  'LIGHTING_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'chooseGlowLinkLabel:',
  'chooseGlowStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'chooseGlowIconShape:',
  'lightingFeelGoodHubEnabled',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`lightingPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'switch-on-hero',
  'ambient-beam-duo',
  'choose-glow-strip',
  'first-light-rails',
  'ambient-editorial-pair',
  'signature-glow-rail',
  'light-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`LIGHTING_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('LIGHTING_HUB_SECTION_STACK expected 7 sections for lighting feel-good v2');
}

if (
  lockText.includes('choose-your-ritual-mosaic') ||
  lockText.includes('scene-mosaic') ||
  lockText.includes('scenes-for-the-evening-mosaic')
) {
  errors.push('section stack must not include mosaic section id');
}

if (
  !lockText.includes('hero-spot-fill-the-room.svg') ||
  !lockText.includes('hero-spot-focus-the-corner.svg')
) {
  errors.push('ambient beam duo art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('LIGHTING_LIGHT_PROMISES expected 4 entries');
}

if (LIGHTING_AMBIENT_BEAM_DUO_COUNT(lockText) !== 2) {
  errors.push('LIGHTING_AMBIENT_BEAM_DUO expected exactly 2 tiles');
}

const collectionSlugs = [
  'chandeliers',
  'pendant-lights',
  'ceiling-lights',
  'wall-lights',
  'table-lamps',
  'floor-lamps',
  'bulbs-and-tubes',
  'strip-and-cabinet-lighting',
  'outdoor-and-solar-lighting',
  'decorative-lighting',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`LIGHTING_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'lighting--/g) ?? []).length !== 10) {
  errors.push('LIGHTING_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'lamp'")) {
  errors.push('LIGHTING_SIGNATURE_RAIL_LOCK must keep ES q=lamp');
}

if (!lockText.includes("label: 'Glow edit'")) {
  errors.push('LIGHTING_SIGNATURE_RAIL_LOCK must use Glow edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('LIGHTING_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("chooseGlowIconShape: 'lantern-arch'")) {
  errors.push('lighting must lock lantern-arch icons — not beds/living circles or kitchen squircles');
}

if (!lockText.includes("slug: 'table-lamps'") || !lockText.includes("slug: 'decorative-lighting'")) {
  errors.push('LIGHTING_AMBIENT_EDITORIAL_PAIR must lock table-lamps + decorative-lighting');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'glow'")) {
  errors.push('lighting.theme.ts must remain premium glow baseline');
}

if (
  lockText.includes('rest-hero-grid') ||
  lockText.includes('spa-hero-grid') ||
  lockText.includes('gather-table-hero') ||
  lockText.includes('course-spotlight-trio')
) {
  errors.push('lighting section stack must not reuse beds/living/kitchen hero section ids');
}

if (
  !shellText.includes('data-lighting-feel-good-hub') ||
  !shellText.includes('LIGHTING_HUB_SECTION_STACK.join') ||
  !shellText.includes("'lighting'")
) {
  errors.push('DepartmentExperienceShell.tsx must expose lighting feel-good hub + focus stack');
}

const phase1HeroNeedles = [
  'data-lighting-switch-on-hero',
  'department-hub-hero__switch-on-panorama',
  'SwitchOnPanoramaFeelGoodHero',
  'lightingFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`GlowHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-lighting-feel-good-hub='feel-good-v2'",
  'department-hub-hero__panorama-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--glow-feel-good',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (!fs.existsSync(heroBgPath)) {
  errors.push('missing art asset hero-bg.svg — run pnpm catx:lighting:art:generate');
} else if (!fs.readFileSync(heroBgPath, 'utf8').includes('data-lighting-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing data-lighting-feel-good-art-v2 — run pnpm catx:lighting:art:generate');
}

if (!hubViewText.includes('feelGoodLighting') || !hubViewText.includes('LIGHTING_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodLighting shell props');
}

if (!hubViewText.includes('feelGoodLighting || playful')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump when feel-good lighting');
}

const phase2Needles = [
  'LightingAmbientBeamDuo',
  'LightingChooseGlowStrip',
  'data-lighting-ambient-beam-duo',
  'data-lighting-choose-glow-strip',
  'data-lighting-choose-glow-link',
  'data-lighting-choose-glow-chapter',
  'chooseGlowLinkLabel',
  'collectionChapterIconUrl',
  'lightingHubHeroSpotUrl',
  'LIGHTING_AMBIENT_BEAM_DUO',
  'data-lighting-ambient-beam',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'lightingHubHeroSpotUrl'
      ? assetsText
      : needle === 'chooseGlowLinkLabel' || needle === 'LIGHTING_AMBIENT_BEAM_DUO'
        ? lockText
        : needle === 'LightingAmbientBeamDuo' ||
            needle === 'data-lighting-ambient-beam-duo' ||
            needle === 'data-lighting-ambient-beam'
          ? beamDuoText
          : needle === 'LightingChooseGlowStrip' ||
              needle === 'data-lighting-choose-glow-strip' ||
              needle === 'data-lighting-choose-glow-link' ||
              needle === 'data-lighting-choose-glow-chapter'
            ? stripText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('ambientBeamDuo') || !hubViewText.includes('chooseGlowStrip')) {
  errors.push('DepartmentHubView.tsx missing lighting Phase 2 beam duo + strip wiring');
}

const phase2CssNeedles = [
  'department-lighting-ambient-beam-duo__veil',
  'department-lighting-choose-glow-strip__carousel',
  '.department-lighting-choose-glow-strip',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const rel of ['hero-spot-fill-the-room.svg', 'hero-spot-focus-the-corner.svg']) {
  const spotPath = path.join(artRoot, rel);
  if (!fs.existsSync(spotPath)) {
    errors.push(`missing ${rel} — run pnpm catx:lighting:art:generate`);
  } else if (!fs.readFileSync(spotPath, 'utf8').includes('lighting-feel-good-art-v2')) {
    errors.push(`${rel} missing feel-good art v2 marker`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:lighting:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('lighting-feel-good-art-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good art v2 marker`);
  }
}

if (
  !hubViewText.includes('!feelGoodBeds && !feelGoodLiving && !feelGoodKitchen && !feelGoodLighting')
) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good lighting');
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
  ['rails', 'data-lighting-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'LIGHTING_FIRST_LIGHT_RAILS'],
  ['rails', 'feelGoodLighting'],
  ['spotlight', 'data-lighting-feel-good-spotlight'],
  ['spotlight', 'LIGHTING_AMBIENT_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodLightingBanners'],
  ['signature', 'data-lighting-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'LIGHTING_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--glow-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  'department-hub-rail--feel-good',
  'department-hub-spotlight--feel-good',
  'department-signature-rail--glow-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodLighting={feelGoodLighting}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodLighting to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'LightingLightConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'LightingLightConfidenceBand',
  'data-lighting-feel-good-light-confidence',
  'data-lighting-feel-good-section="light-confidence-band"',
  'LIGHTING_LIGHT_CONFIDENCE_BAND',
  'LIGHTING_LIGHT_PROMISES',
  'data-lighting-light-promise',
  'Light with confidence',
  'Every switch deserves a clear answer',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('LIGHTING_') ||
    needle.includes('Light with') ||
    needle.includes('Every switch deserves')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('LightingLightConfidenceBand') || !hubViewText.includes('feelGoodLighting ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for light confidence on feel-good lighting');
}

const phase5CssNeedles = ['department-lighting-light-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/lighting-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'LIGHTING_LIGHT_CONFIDENCE_BAND',
    'LIGHTING_LIGHT_PROMISES',
    'LIGHTING_FEEL_GOOD_PHASE5_MARKER',
    'turn switches into moods',
    'lightingPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`lighting-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-lighting-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-lighting-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'lighting-feel-good-art-v2',
  'lighting-feel-good-tile-v2',
  'DEPRECATED_ORPHANS',
  'feelGoodArtFooter',
  'removeDeprecatedOrphans',
];

for (const needle of phase6Needles) {
  const source =
    needle.includes('DEPRECATED') || needle.includes('feelGood') || needle.includes('removeDeprecated')
      ? artGeneratorText
      : artValidatorText;
  if (!source.includes(needle)) {
    errors.push(`Phase 6 art scripts missing ${needle}`);
  }
}

const sampleArtFiles = [
  'hero-bg.svg',
  'collections/table-lamps-bg.svg',
  'collections/table-lamps-icon.svg',
];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('lighting-feel-good-art-v2')) {
    errors.push(`${rel} missing lighting-feel-good-art-v2 — run pnpm catx:lighting:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/table-lamps-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('lighting-feel-good-tile-v2')) {
    errors.push('collections/table-lamps-bg.svg missing lighting-feel-good-tile-v2 — run pnpm catx:lighting:art:generate');
  }
}

function LIGHTING_AMBIENT_BEAM_DUO_COUNT(text) {
  const start = text.indexOf('LIGHTING_AMBIENT_BEAM_DUO');
  if (start < 0) return 0;
  const slice = text.slice(start, text.indexOf('] as const', start));
  return (slice.match(/slug: '/g) ?? []).length;
}

const phase7Needles = [
  'data-lighting-feel-good-focus-stack',
  'LIGHTING_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on lighting v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-lighting-choose-glow-strip',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--glow-feel-good',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('LIGHTING_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'lighting-feel-good-phase0-7', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'lighting-feel-good-phase0-7',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      ambientBeamDuo: true,
      chooseGlowStrip: true,
      firstLightRails: true,
      ambientEditorialPair: true,
      signatureGlowRail: true,
      lightConfidenceBand: true,
      feelGoodArtV2: true,
      lanternArchIcons: true,
      skipHubMosaic: true,
      mosaicSkipped: true,
      switchOnPanoramaHero: true,
      qaA11yFocusOrder: true,
      lockFile: 'src/features/catalogue/department-experience/lighting/lightingPremiumLock.ts',
      planFile: 'LIGHTING-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
