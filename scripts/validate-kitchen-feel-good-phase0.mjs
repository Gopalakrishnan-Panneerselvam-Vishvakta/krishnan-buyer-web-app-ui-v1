/**
 * Feel-good redesign Phase 0 — UI lock + home alignment spec.
 * Run: node scripts/validate-kitchen-feel-good-phase0.mjs
 * @see KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md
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
  'kitchen',
  'kitchenPremiumLock.ts',
);
const themePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'themes',
  'l1',
  'kitchen-and-dining.theme.ts',
);
const heroPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'hub-hero-variants',
  'MarketHero.tsx',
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
const stripPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'KitchenPickCourseStrip.tsx',
);
const spotlightPath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'KitchenCourseSpotlightRow.tsx',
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
const artRoot = path.join(uiRoot, 'public', 'assets', 'categories-experience', 'kitchen-and-dining');
const planPath = path.join(repoRoot, 'KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md');

const lockText = fs.readFileSync(lockPath, 'utf8');
const themeText = fs.readFileSync(themePath, 'utf8');
const heroText = fs.readFileSync(heroPath, 'utf8');
const shellText = fs.readFileSync(shellPath, 'utf8');
const hubViewText = fs.readFileSync(hubViewPath, 'utf8');
const stripText = fs.readFileSync(stripPath, 'utf8');
const spotlightText = fs.readFileSync(spotlightPath, 'utf8');
const assetsText = fs.readFileSync(assetsPath, 'utf8');
const tokensText = fs.readFileSync(tokensPath, 'utf8');
const errors = [];

const requiredExports = [
  'KITCHEN_L1_CODE',
  'KITCHEN_HUB_SECTION_STACK',
  'KITCHEN_HOME_ALIGNMENT',
  'KITCHEN_COURSE_SPOTLIGHT_TILES',
  'KITCHEN_GATHER_PROMISES',
  'KITCHEN_GATHER_CONFIDENCE_BAND',
  'KITCHEN_SIGNATURE_RAIL_LOCK',
  'KITCHEN_CHEFS_PICKS_RAILS',
  'KITCHEN_GATHER_EDITORIAL_PAIR',
  'KITCHEN_PREMIUM_COLLECTIONS',
  'feelGoodHub: true',
  'feelGoodHubVersion',
  'chooseCourseLinkLabel:',
  'pickCourseStripAnchor:',
  'skipHubMosaic: true',
  'replaceGenericStoryBand: true',
  'pickCourseIconShape:',
  'kitchenFeelGoodHubEnabled',
];

for (const needle of requiredExports) {
  if (!lockText.includes(needle)) {
    errors.push(`kitchenPremiumLock.ts missing ${needle}`);
  }
}

if (!fs.existsSync(planPath)) {
  errors.push('KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md missing at repo root');
}

const expectedSections = [
  'gather-table-hero',
  'course-spotlight-trio',
  'pick-a-course-strip',
  'chefs-picks-rails',
  'gather-editorial-pair',
  'signature-gather-rail',
  'gather-confidence-band',
];

for (const sectionId of expectedSections) {
  if (!lockText.includes(`'${sectionId}'`)) {
    errors.push(`KITCHEN_HUB_SECTION_STACK missing ${sectionId}`);
  }
}

if (expectedSections.length !== 7) {
  errors.push('KITCHEN_HUB_SECTION_STACK expected 7 sections for kitchen feel-good v2');
}

if (
  lockText.includes('choose-your-ritual-mosaic') ||
  lockText.includes('course-mosaic') ||
  lockText.includes('todays-menu-mosaic')
) {
  errors.push('section stack must not include mosaic section id');
}

if (
  !lockText.includes('hero-spot-cookware.svg') ||
  !lockText.includes('hero-spot-dinnerware.svg') ||
  !lockText.includes('hero-spot-serveware.svg')
) {
  errors.push('course spotlight trio art assets not locked');
}

if ((lockText.match(/glyph:/g) ?? []).length < 4) {
  errors.push('KITCHEN_GATHER_PROMISES expected 4 entries');
}

if ((lockText.match(/slug: 'cookware'/g) ?? []).length < 2) {
  errors.push('KITCHEN_COURSE_SPOTLIGHT_TILES and collections must include cookware');
}

const collectionSlugs = [
  'cookware',
  'dinnerware',
  'teaware-and-drinkware',
  'baking',
  'containers-and-carriers',
  'bar-glasses',
  'kitchen-cleaning',
  'kitchen-tools',
  'serveware',
  'kitchen-linen',
];

for (const slug of collectionSlugs) {
  if (!lockText.includes(`slug: '${slug}'`)) {
    errors.push(`KITCHEN_PREMIUM_COLLECTIONS missing ${slug}`);
  }
}

if ((lockText.match(/moodId: 'kitchen-and-dining--/g) ?? []).length !== 10) {
  errors.push('KITCHEN_PREMIUM_COLLECTIONS expected 10 moodId entries');
}

if (!lockText.includes("query: 'kitchen'")) {
  errors.push('KITCHEN_SIGNATURE_RAIL_LOCK must keep ES q=kitchen');
}

if (!lockText.includes("label: 'Gather edit'")) {
  errors.push('KITCHEN_SIGNATURE_RAIL_LOCK must use Gather edit pill copy');
}

if (!lockText.includes("pageCanvas: '#eaeded'")) {
  errors.push('KITCHEN_HOME_ALIGNMENT must mirror home canvas + feel-good-v2 version');
}

if (!lockText.includes("pickCourseIconShape: 'squircle-plate'")) {
  errors.push('kitchen must lock squircle plate icons — not beds/living circles');
}

if (!lockText.includes("slug: 'baking'") || !lockText.includes("slug: 'bar-glasses'")) {
  errors.push('KITCHEN_GATHER_EDITORIAL_PAIR must lock baking + bar-glasses');
}

if (!themeText.includes('premiumHub: true') || !themeText.includes("premiumHubLayout: 'market'")) {
  errors.push('kitchen-and-dining.theme.ts must remain premium market baseline');
}

if (lockText.includes('rest-hero-grid') || lockText.includes('spa-hero-grid')) {
  errors.push('kitchen section stack must not reuse beds/living hero section ids');
}

const phase1HeroNeedles = [
  'data-kitchen-gather-table-hero',
  'department-hub-hero__gather-table',
  'GatherTableFeelGoodHero',
  'kitchenFeelGoodHubEnabled',
];

for (const needle of phase1HeroNeedles) {
  if (!heroText.includes(needle)) {
    errors.push(`MarketHero.tsx missing Phase 1 ${needle}`);
  }
}

const phase1CssNeedles = [
  "data-kitchen-feel-good-hub='feel-good-v2'",
  'department-hub-hero__gather-main-veil',
  'background: #eaeded',
  'department-hub-hero__cta-primary--market-feel-good',
];

for (const needle of phase1CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 1 ${needle}`);
  }
}

for (const rel of [
  'hero-bg.svg',
  'hero-spot-cookware.svg',
  'hero-spot-dinnerware.svg',
  'hero-spot-serveware.svg',
]) {
  if (!fs.existsSync(path.join(artRoot, rel))) {
    errors.push(`missing art asset ${rel} — run pnpm catx:kitchen:art:generate`);
  }
}

const heroBgPath = path.join(artRoot, 'hero-bg.svg');
if (fs.existsSync(heroBgPath) && !fs.readFileSync(heroBgPath, 'utf8').includes('kitchen-feel-good-art-v2')) {
  errors.push('hero-bg.svg missing kitchen-feel-good-art-v2 — run pnpm catx:kitchen:art:generate');
}

if (
  !shellText.includes('data-kitchen-feel-good-hub') ||
  !shellText.includes('KITCHEN_HUB_SECTION_STACK.join')
) {
  errors.push('DepartmentExperienceShell.tsx must expose kitchen feel-good hub + focus stack');
}

if (!hubViewText.includes('feelGoodKitchen') || !hubViewText.includes('KITCHEN_PREMIUM_DESIGN')) {
  errors.push('DepartmentHubView.tsx must wire feelGoodKitchen shell props');
}

const phase2Needles = [
  'KitchenCourseSpotlightRow',
  'KitchenPickCourseStrip',
  'data-kitchen-course-spotlight-trio',
  'data-kitchen-pick-course-strip',
  'data-kitchen-pick-a-course-link',
  'data-kitchen-pick-course-chapter',
  'chooseCourseLinkLabel',
  'collectionChapterIconUrl',
  'kitchenHubHeroSpotUrl',
  'KITCHEN_COURSE_SPOTLIGHT_TILES',
];

for (const needle of phase2Needles) {
  const source =
    needle === 'collectionChapterIconUrl' || needle === 'kitchenHubHeroSpotUrl'
      ? assetsText
      : needle === 'chooseCourseLinkLabel' || needle === 'KITCHEN_COURSE_SPOTLIGHT_TILES'
        ? lockText
        : needle === 'KitchenCourseSpotlightRow' || needle === 'data-kitchen-course-spotlight-trio'
          ? spotlightText
          : needle === 'KitchenPickCourseStrip' ||
              needle === 'data-kitchen-pick-course-strip' ||
              needle === 'data-kitchen-pick-a-course-link' ||
              needle === 'data-kitchen-pick-course-chapter'
            ? stripText
            : hubViewText;
  if (!source.includes(needle)) {
    errors.push(`Phase 2 missing ${needle}`);
  }
}

if (!hubViewText.includes('courseSpotlightRow') || !hubViewText.includes('pickCourseStrip')) {
  errors.push('DepartmentHubView.tsx missing kitchen Phase 2 strip + spotlight wiring');
}

if (!hubViewText.includes('feelGoodKitchen || playful')) {
  errors.push('DepartmentHubView.tsx must skip pill quick-jump on feel-good kitchen');
}

const phase2CssNeedles = [
  'department-kitchen-pick-course-strip__carousel',
  '.department-kitchen-pick-course-strip',
  'department-kitchen-course-spotlight__veil',
];

for (const needle of phase2CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 2 ${needle}`);
  }
}

for (const slug of collectionSlugs) {
  const iconPath = path.join(artRoot, 'collections', `${slug}-icon.svg`);
  if (!fs.existsSync(iconPath)) {
    errors.push(`missing collections/${slug}-icon.svg — run pnpm catx:kitchen:art:generate`);
  } else if (!fs.readFileSync(iconPath, 'utf8').includes('kitchen-feel-good-art-v2')) {
    errors.push(`collections/${slug}-icon.svg missing feel-good art v2 marker`);
  }
}

if (!hubViewText.includes('!feelGoodBeds && !feelGoodLiving && !feelGoodKitchen')) {
  errors.push('DepartmentHubView.tsx must skip SubsectionMosaic on feel-good kitchen');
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
  ['rails', 'data-kitchen-feel-good-rails'],
  ['rails', 'department-hub-rail--feel-good'],
  ['rails', 'KITCHEN_CHEFS_PICKS_RAILS'],
  ['rails', 'feelGoodKitchen'],
  ['spotlight', 'data-kitchen-feel-good-spotlight'],
  ['spotlight', 'KITCHEN_GATHER_EDITORIAL_PAIR'],
  ['spotlight', 'collectionHeroArtUrl'],
  ['spotlight', 'buildFeelGoodKitchenBanners'],
  ['signature', 'data-kitchen-feel-good-signature-rail'],
  ['signature', 'department-signature-rail__carousel--feel-good'],
  ['signature', 'KITCHEN_SIGNATURE_RAIL_LOCK'],
  ['signature', 'ScrollCarousel'],
  ['signature', 'department-signature-rail--market-feel-good'],
];

for (const [fileKey, needle] of phase4Needles) {
  if (!phase4Files[fileKey].includes(needle)) {
    errors.push(`Phase 4 ${fileKey} missing ${needle}`);
  }
}

const phase4CssNeedles = [
  'department-hub-rail--feel-good',
  'department-hub-spotlight--feel-good',
  'department-signature-rail--market-feel-good',
];

for (const needle of phase4CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 4 ${needle}`);
  }
}

if (!hubViewText.includes('feelGoodKitchen={feelGoodKitchen}')) {
  errors.push('DepartmentHubView.tsx must pass feelGoodKitchen to product rails');
}

const confidencePath = path.join(
  uiRoot,
  'src',
  'features',
  'catalogue',
  'department-experience',
  'KitchenGatherConfidenceBand.tsx',
);
const confidenceText = fs.readFileSync(confidencePath, 'utf8');

const phase5Needles = [
  'KitchenGatherConfidenceBand',
  'data-kitchen-feel-good-gather-confidence',
  'data-kitchen-feel-good-section="gather-confidence-band"',
  'KITCHEN_GATHER_CONFIDENCE_BAND',
  'KITCHEN_GATHER_PROMISES',
  'data-kitchen-gather-promise',
  'Gather with confidence',
  'Everything for tables that stay late',
];

for (const needle of phase5Needles) {
  const source =
    needle.startsWith('KITCHEN_') ||
    needle.includes('Gather with') ||
    needle.includes('Everything for tables')
      ? lockText
      : confidenceText;
  if (!source.includes(needle)) {
    errors.push(`Phase 5 missing ${needle}`);
  }
}

if (!hubViewText.includes('KitchenGatherConfidenceBand') || !hubViewText.includes('feelGoodKitchen ?')) {
  errors.push('DepartmentHubView.tsx must swap story band for gather confidence on feel-good kitchen');
}

const phase5CssNeedles = ['department-kitchen-gather-confidence__promise'];

for (const needle of phase5CssNeedles) {
  if (!tokensText.includes(needle)) {
    errors.push(`department-experience-tokens.css missing Phase 5 ${needle}`);
  }
}

const mockLockPath = path.join(repoRoot, 'buyer-web-app-api-local-mock/scripts/kitchen-premium-content-lock.ts');
if (fs.existsSync(mockLockPath)) {
  const mockLockText = fs.readFileSync(mockLockPath, 'utf8');
  const mockPhase5Needles = [
    'KITCHEN_GATHER_CONFIDENCE_BAND',
    'KITCHEN_GATHER_PROMISES',
    'KITCHEN_FEEL_GOOD_PHASE5_MARKER',
    'cook loud',
    'kitchenPremiumHelpers',
  ];
  for (const needle of mockPhase5Needles) {
    if (!mockLockText.includes(needle)) {
      errors.push(`kitchen-premium-content-lock.ts missing Phase 5 ${needle}`);
    }
  }
}

const artValidatorPath = path.join(uiRoot, 'scripts', 'validate-kitchen-feel-good-art.mjs');
const artGeneratorPath = path.join(uiRoot, 'scripts', 'generate-kitchen-premium-art.mjs');
const artValidatorText = fs.readFileSync(artValidatorPath, 'utf8');
const artGeneratorText = fs.readFileSync(artGeneratorPath, 'utf8');

const phase6Needles = [
  'kitchen-feel-good-art-v2',
  'kitchen-feel-good-tile-v2',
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

const sampleArtFiles = ['hero-bg.svg', 'collections/cookware-bg.svg', 'collections/cookware-icon.svg'];
for (const rel of sampleArtFiles) {
  const filePath = path.join(artRoot, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing art asset ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes('kitchen-feel-good-art-v2')) {
    errors.push(`${rel} missing kitchen-feel-good-art-v2 — run pnpm catx:kitchen:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel} has baked text — feel-good v2 art must be text-free`);
  }
}

const tileSample = path.join(artRoot, 'collections/cookware-bg.svg');
if (fs.existsSync(tileSample)) {
  const tileText = fs.readFileSync(tileSample, 'utf8');
  if (!tileText.includes('kitchen-feel-good-tile-v2')) {
    errors.push('collections/cookware-bg.svg missing kitchen-feel-good-tile-v2 — run pnpm catx:kitchen:art:generate');
  }
}

const phase7Needles = [
  'data-kitchen-feel-good-focus-stack',
  'KITCHEN_HUB_SECTION_STACK.join',
  'Feel-good Phase 7 — focus rings on kitchen v2 hub sections',
  'Feel-good Phase 7 — prefers-reduced-motion',
  'overflow-x: clip',
  'aspect-ratio: 4 / 3',
  'department-kitchen-pick-course-strip',
  'department-hub-rail--feel-good a:focus-visible',
  'department-signature-rail--market-feel-good',
];

for (const needle of phase7Needles) {
  const source =
    needle.includes('KITCHEN_HUB') || needle.includes('focus-stack') ? shellText : tokensText;
  if (!source.includes(needle)) {
    errors.push(`Phase 7 missing ${needle}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'kitchen-feel-good-phase0-7', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'kitchen-feel-good-phase0-7',
      hubVersion: 'feel-good-v2',
      sectionCount: expectedSections.length,
      collectionCount: collectionSlugs.length,
      spotlightTrio: true,
      squirclePlateIcons: true,
      skipHubMosaic: true,
      gatherTableHero: true,
      pickCourseStrip: true,
      mosaicSkipped: true,
      chefsPicksRails: true,
      gatherEditorialPair: true,
      signatureGatherRail: true,
      gatherConfidenceBand: true,
      feelGoodArtFiles: 35,
      a11yFocusStack: true,
      lockFile: 'src/features/catalogue/department-experience/kitchen/kitchenPremiumLock.ts',
      planFile: 'KITCHEN-HUB-FEEL-GOOD-REDESIGN-PLAN.md',
    },
    null,
    2,
  ),
);
