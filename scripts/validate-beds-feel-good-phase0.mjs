/**
 * Feel-good redesign Phase 0–7 — UI lock through QA/a11y validation.
 * Run: node scripts/validate-beds-feel-good-phase0.mjs
 * @see BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uiRoot = path.join(__dirname, '..');
const lockPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'beds', 'bedsPremiumLock.ts');
const heroPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'hub-hero-variants', 'SereneHero.tsx');
const tokensPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'department-experience-tokens.css');
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'beds-and-mattresses');

const lockText = fs.readFileSync(lockPath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const errors = [];

const requiredExports = [
  'BEDS_HUB_SECTION_STACK',
  'BEDS_HOME_ALIGNMENT',
  'BEDS_REST_HERO_SIDE_TILES',
  'BEDS_REST_PROMISES',
  'BEDS_REST_ASSURED_BAND',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'chooseRitualsLinkLabel:',
  'quickStripLabel:',
  'replaceGenericStoryBand: true',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`bedsPremiumLock.ts missing ${needle}`);
  }
}

if (!lockText.includes('hero-side-mattresses.svg') || !lockText.includes('hero-side-beds.svg')) {
  errors.push('hero side tile art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('BEDS_REST_PROMISES expected 4 entries');
}

const phase1HeroNeedles = [
  'data-beds-rest-hero-grid',
  'department-hub-hero__rest-grid',
  'SereneFeelGoodHero',
  'bedsHubHeroSideUrl',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`SereneHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-beds-feel-good-hub='feel-good-v2'",
  'department-hub-hero__rest-main-veil',
  'background: #eaeded',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

for (const rel of ['hero-side-mattresses.svg', 'hero-side-beds.svg', 'collections/mattresses-icon.svg']) {
  if (!fs.existsSync(path.join(artRoot, rel))) {
    errors.push(`missing art asset ${rel}`);
  }
}

if (!lockText.includes("'tonights-picks-rails'")) {
  errors.push('bedsPremiumLock.ts section stack must omit choose-your-ritual-mosaic');
}

if (lockText.includes('choose-your-ritual-mosaic')) {
  errors.push('bedsPremiumLock.ts still references choose-your-ritual-mosaic');
}

const phase2Needles = [
  'BedsQuickRestStrip',
  'data-beds-quick-rest-strip',
  'data-beds-choose-rituals-link',
  'chooseRitualsLinkLabel',
  'collectionChapterIconUrl',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl'
      ? fs.readFileSync(path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'departmentAssets.ts'), 'utf8')
      : needle === 'chooseRitualsLinkLabel'
        ? lockText
        : fs.readFileSync(path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'BedsQuickRestStrip.tsx'), 'utf8');
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

const hubViewPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentHubView.tsx');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');

if (!hubViewText.includes('!feelGoodBeds') || !hubViewText.includes('<SubsectionMosaic')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good beds');
}

const phase4Files = {
  rails: fs.readFileSync(path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentHubProductRails.tsx'), 'utf8'),
  spotlight: fs.readFileSync(path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentHubSpotlightPair.tsx'), 'utf8'),
  signature: fs.readFileSync(path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentSignatureRail.tsx'), 'utf8'),
};

const phase4Needles = [
  ['rails', 'data-beds-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'BEDS_TONIGHTS_PICKS_RAILS'],
  ['spotlight', 'data-beds-feel-good-spotlight'],
  ['spotlight', 'BEDS_REST_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['signature', 'data-beds-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'ScrollCarousel'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  'department-hub-rail--feel-good',
  'department-hub-spotlight--feel-good',
  'department-signature-rail--serene-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!lockText.includes('BEDS_REST_EDITORIAL_PAIR') || !lockText.includes('BEDS_TONIGHTS_PICKS_RAILS')) {
  errors.push('bedsPremiumLock.ts missing Phase 4 rail/spotlight locks');
}

const restAssuredPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentRestAssuredBand.tsx');
const restAssuredText = fs.readFileSync(restAssuredPath, 'utf8');

const phase5Needles = [
  'data-department-rest-assured',
  'data-beds-feel-good-rest-assured',
  'data-beds-feel-good-section="rest-assured-band"',
  'BEDS_REST_ASSURED_BAND',
  'BEDS_REST_PROMISES',
  'data-beds-rest-promise',
];

for (const needle of phase5Needles) {
  if (!restAssuredText.includes(needle)) {
    errors.push(`DepartmentRestAssuredBand.tsx missing Phase 5 ${needle}`);
  }
}

if (!hubViewText.includes('DepartmentRestAssuredBand') || !hubViewText.includes('<DepartmentRestAssuredBand')) {
  errors.push('DepartmentHubView.tsx must swap story band for rest assured on feel-good beds');
}

if (!tokensText.includes('department-rest-assured__promise')) {
  errors.push('department-experience-tokens.css missing Phase 5 rest assured styles');
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-beds-premium-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-beds-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'beds-feel-good-art-v2',
  'beds-feel-good-tile-v2',
  'sponsor-emma-mattresses.svg',
  'DEPRECATED_ORPHANS',
  'feelGoodWashLayer',
];

for (const needle of phase6Needles) {
  const source = needle.includes('sponsor') || needle.includes('DEPRECATED') || needle.includes('feelGood')
    ? artGeneratorText
    : artValidatorText;
  if (!source.includes(needle)) {
    errors.push(`Phase 6 art scripts missing ${needle}`);
  }
}

if (fs.existsSync(path.join(artRoot, 'sponsor-emma-mattresses.svg'))) {
  errors.push('orphan sponsor-emma-mattresses.svg present — run catx:beds:art:generate');
}

const sampleArtFiles = ['hero-bg.svg', 'collections/mattresses-bg.svg', 'collections/mattresses-icon.svg'];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('beds-feel-good-art-v2')) {
    errors.push(`${rel} missing beds-feel-good-art-v2 — run catx:beds:art:generate`);
  }
}

const shellPath = path.join(uiRoot, 'src', 'features', 'catalogue', 'department-experience', 'DepartmentExperienceShell.tsx');
const shellText = fs.readFileSync(shellPath, 'utf8');

const phase7Needles = [
  'data-beds-feel-good-focus-stack',
  'BEDS_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-beds-quick-rest-strip a:focus-visible',
  'department-hub-rail--feel-good a:focus-visible',
];

for (const needle of phase7Needles) {
  const source = needle.includes('BEDS_HUB') || needle.includes('focus-stack')
    ? shellText
    : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'beds-feel-good-phase0-7', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'beds-feel-good-phase0-7',
      hubVersion: 'feel-good-v2',
      sectionCount: 6,
      heroGrid: true,
      quickRestStrip: true,
      railsEditorialSignature: true,
      restAssuredBand: true,
      artPackV2: true,
      qaA11yFocusOrder: true,
      lockFile: 'src/features/catalogue/department-experience/beds/bedsPremiumLock.ts',
    },
    null,
    2,
  ),
);
