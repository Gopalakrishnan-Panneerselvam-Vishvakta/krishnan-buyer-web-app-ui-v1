import { APPLIANCES_L1_CODE, APPLIANCES_PREMIUM_DESIGN } from './appliances/appliancesPremiumLock';
import { ELECTRONICS_L1_CODE, ELECTRONICS_PREMIUM_DESIGN } from './electronics/electronicsPremiumLock';
import { FURNITURE_L1_CODE, FURNITURE_PREMIUM_DESIGN } from './furniture/furniturePremiumLock';
import { KIDS_L1_CODE, KIDS_PREMIUM_DESIGN } from './kids/kidsPremiumLock';
import { BEDS_L1_CODE, BEDS_PREMIUM_DESIGN } from './beds/bedsPremiumLock';
import { DECOR_L1_CODE, DECOR_PREMIUM_DESIGN } from './decor/decorPremiumLock';
import { KITCHEN_L1_CODE, KITCHEN_PREMIUM_DESIGN } from './kitchen/kitchenPremiumLock';
import { LIGHTING_L1_CODE, LIGHTING_PREMIUM_DESIGN } from './lighting/lightingPremiumLock';
import { LIVING_L1_CODE, LIVING_PREMIUM_DESIGN } from './living/livingPremiumLock';
import { SPORTS_L1_CODE, SPORTS_PREMIUM_DESIGN } from './sports/sportsPremiumLock';
import { SPIRITUAL_L1_CODE, SPIRITUAL_PREMIUM_DESIGN } from './spiritual/spiritualPremiumLock';
import { AppliancesBrowseTheFloorStrip } from './AppliancesBrowseTheFloorStrip';
import { AppliancesPowerSpotlightDuo } from './AppliancesPowerSpotlightDuo';
import { AppliancesRunConfidenceBand } from './AppliancesRunConfidenceBand';
import { BedsQuickRestStrip } from './BedsQuickRestStrip';
import { DecorBrowseCornersStrip } from './DecorBrowseCornersStrip';
import { DecorFrameSpotlightDuo } from './DecorFrameSpotlightDuo';
import { DecorStyleConfidenceBand } from './DecorStyleConfidenceBand';
import { KitchenCourseSpotlightRow } from './KitchenCourseSpotlightRow';
import { KitchenPickCourseStrip } from './KitchenPickCourseStrip';
import { LightingAmbientBeamDuo } from './LightingAmbientBeamDuo';
import { LightingChooseGlowStrip } from './LightingChooseGlowStrip';
import { LivingQuickLayerStrip } from './LivingQuickLayerStrip';
import { SportsMoveConfidenceBand } from './SportsMoveConfidenceBand';
import { SportsPickYourGearStrip } from './SportsPickYourGearStrip';
import { SportsPlaySpotlightDuo } from './SportsPlaySpotlightDuo';
import { SpiritualDevoteConfidenceBand } from './SpiritualDevoteConfidenceBand';
import { ElectronicsPowerUpConfidenceBand } from './ElectronicsPowerUpConfidenceBand';
import { SpiritualDevotionSpotlightDuo } from './SpiritualDevotionSpotlightDuo';
import { SpiritualExploreOfferingsStrip } from './SpiritualExploreOfferingsStrip';
import { ElectronicsBrowseSignalStrip } from './ElectronicsBrowseSignalStrip';
import { ElectronicsSignalSpotlightDuo } from './ElectronicsSignalSpotlightDuo';
import { FurnitureRoomBandSpotlightDuo } from './furniture/FurnitureRoomBandSpotlightDuo';
import { FurnitureSettleInConfidenceBand } from './furniture/FurnitureSettleInConfidenceBand';
import { FurnitureWalkThroughRoomsStrip } from './furniture/FurnitureWalkThroughRoomsStrip';
import { KidsBubbleTrailChapterStrip } from './kids/KidsBubbleTrailChapterStrip';
import { KidsGrowingWithConfidenceBand } from './kids/KidsGrowingWithConfidenceBand';
import { KidsStorySpreadSpotlightDuo } from './kids/KidsStorySpreadSpotlightDuo';
import { DepartmentBreadcrumbs } from './DepartmentBreadcrumbs';
import { DepartmentExperienceShell } from './DepartmentExperienceShell';
import { DepartmentHero } from './DepartmentHero';
import { DepartmentHubProductRails } from './DepartmentHubProductRails';
import { DepartmentHubQuickJump } from './DepartmentHubQuickJump';
import { DepartmentHubSpotlightPair } from './DepartmentHubSpotlightPair';
import { DepartmentHubStoryBand } from './DepartmentHubStoryBand';
import { DepartmentRestAssuredBand } from './DepartmentRestAssuredBand';
import { KitchenGatherConfidenceBand } from './KitchenGatherConfidenceBand';
import { LightingLightConfidenceBand } from './LightingLightConfidenceBand';
import { LivingLayerConfidenceBand } from './LivingLayerConfidenceBand';
import { DepartmentSignatureRail } from './DepartmentSignatureRail';
import { KidsQuickJumpChips } from './KidsQuickJumpChips';
import { SubsectionMosaic, type CollectionTileInput } from './SubsectionMosaic';
import { departmentL1Label } from './departmentLabels';
import type { DepartmentL1ExperienceTheme } from './themes/l1ThemeTypes';
import type { CategoryExperienceRailView } from '@/lib/bff/catalogue/types';

export type DepartmentHubPageProps = {
  theme: DepartmentL1ExperienceTheme;
  collections: CollectionTileInput[];
  /** Live hero art from the experience page (falls back to the static hub-hero SVG). */
  heroImageUrl?: string;
  /** Live product rails from the experience page (rendered above the signature rail). */
  rails?: CategoryExperienceRailView[];
};

export async function DepartmentHubView({
  theme,
  collections,
  heroImageUrl,
  rails = [],
}: DepartmentHubPageProps) {
  const l1Code = theme.l1Code;
  const l1Name = departmentL1Label(l1Code);
  const first = collections[0];
  const exploreHref = first ? `/categories/${l1Code}/${first.slug}` : `/categories/${l1Code}`;
  const premium = theme.premiumHub === true;
  const hubLayout = theme.premiumHubLayout ?? 'editorial';
  const playful = premium && hubLayout === 'playful';
  // Editorial (furniture) tucks the quick-jump pills inside the hero base; other
  // hubs keep the standalone rail above the mosaic.
  const feelGoodBeds = premium && l1Code === BEDS_L1_CODE && BEDS_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodLiving = premium && l1Code === LIVING_L1_CODE && LIVING_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodKitchen = premium && l1Code === KITCHEN_L1_CODE && KITCHEN_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodLighting = premium && l1Code === LIGHTING_L1_CODE && LIGHTING_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodDecor = premium && l1Code === DECOR_L1_CODE && DECOR_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodSports = premium && l1Code === SPORTS_L1_CODE && SPORTS_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodAppliances = premium && l1Code === APPLIANCES_L1_CODE && APPLIANCES_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodSpiritual = premium && l1Code === SPIRITUAL_L1_CODE && SPIRITUAL_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodElectronics = premium && l1Code === ELECTRONICS_L1_CODE && ELECTRONICS_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodFurniture = premium && l1Code === FURNITURE_L1_CODE && FURNITURE_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodKids = premium && l1Code === KIDS_L1_CODE && KIDS_PREMIUM_DESIGN.feelGoodHub;
  const feelGoodHubKind = feelGoodBeds
    ? 'beds'
    : feelGoodLiving
      ? 'living'
      : feelGoodKitchen
        ? 'kitchen'
        : feelGoodLighting
          ? 'lighting'
          : feelGoodDecor
            ? 'decor'
            : feelGoodSports
              ? 'sports'
              : feelGoodAppliances
                ? 'appliances'
                : feelGoodSpiritual
                  ? 'spiritual'
                  : feelGoodElectronics
                    ? 'electronics'
                    : feelGoodFurniture
                      ? 'furniture'
                      : feelGoodKids
                        ? 'kids'
                        : undefined;
  const feelGoodHubVersion = feelGoodBeds
    ? BEDS_PREMIUM_DESIGN.feelGoodHubVersion
    : feelGoodLiving
      ? LIVING_PREMIUM_DESIGN.feelGoodHubVersion
      : feelGoodKitchen
        ? KITCHEN_PREMIUM_DESIGN.feelGoodHubVersion
        : feelGoodLighting
          ? LIGHTING_PREMIUM_DESIGN.feelGoodHubVersion
          : feelGoodDecor
            ? DECOR_PREMIUM_DESIGN.feelGoodHubVersion
            : feelGoodSports
              ? SPORTS_PREMIUM_DESIGN.feelGoodHubVersion
              : feelGoodAppliances
                ? APPLIANCES_PREMIUM_DESIGN.feelGoodHubVersion
                : feelGoodSpiritual
                  ? SPIRITUAL_PREMIUM_DESIGN.feelGoodHubVersion
                  : feelGoodElectronics
                    ? ELECTRONICS_PREMIUM_DESIGN.feelGoodHubVersion
                    : feelGoodFurniture
                      ? FURNITURE_PREMIUM_DESIGN.feelGoodHubVersion
                      : feelGoodKids
                        ? KIDS_PREMIUM_DESIGN.feelGoodHubVersion
                        : undefined;
  const quickJumpInHero = !playful && hubLayout === 'editorial' && !feelGoodFurniture;
  const kidsHeroChips =
    playful && !feelGoodKids && collections.length > 0 ? (
      <KidsQuickJumpChips l1Code={l1Code} collections={collections} inHero />
    ) : null;
  const quickJump =
    feelGoodBeds ||
    feelGoodLiving ||
    feelGoodKitchen ||
    feelGoodLighting ||
    feelGoodDecor ||
    feelGoodSports ||
    feelGoodAppliances ||
    feelGoodSpiritual ||
    feelGoodElectronics ||
    feelGoodFurniture ||
    feelGoodKids ||
    playful ||
    collections.length === 0
      ? null
      : (
      <DepartmentHubQuickJump
        l1Code={l1Code}
        collections={collections}
        accent={theme.accent}
        inHero={quickJumpInHero}
        label={quickJumpInHero ? '' : undefined}
      />
    );
  const quickRestStrip =
    feelGoodBeds && collections.length > 0 ? (
      <BedsQuickRestStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const quickLayerStrip =
    feelGoodLiving && collections.length > 0 ? (
      <LivingQuickLayerStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const courseSpotlightRow =
    feelGoodKitchen ? <KitchenCourseSpotlightRow l1Code={l1Code} /> : null;
  const pickCourseStrip =
    feelGoodKitchen && collections.length > 0 ? (
      <KitchenPickCourseStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const ambientBeamDuo = feelGoodLighting ? <LightingAmbientBeamDuo l1Code={l1Code} /> : null;
  const chooseGlowStrip =
    feelGoodLighting && collections.length > 0 ? (
      <LightingChooseGlowStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const frameSpotlightDuo = feelGoodDecor ? <DecorFrameSpotlightDuo l1Code={l1Code} /> : null;
  const browseCornersStrip =
    feelGoodDecor && collections.length > 0 ? (
      <DecorBrowseCornersStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const playSpotlightDuo = feelGoodSports ? <SportsPlaySpotlightDuo l1Code={l1Code} /> : null;
  const pickYourGearStrip =
    feelGoodSports && collections.length > 0 ? (
      <SportsPickYourGearStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const powerSpotlightDuo = feelGoodAppliances ? <AppliancesPowerSpotlightDuo l1Code={l1Code} /> : null;
  const browseTheFloorStrip =
    feelGoodAppliances && collections.length > 0 ? (
      <AppliancesBrowseTheFloorStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const devotionSpotlightDuo = feelGoodSpiritual ? <SpiritualDevotionSpotlightDuo l1Code={l1Code} /> : null;
  const exploreOfferingsStrip =
    feelGoodSpiritual && collections.length > 0 ? (
      <SpiritualExploreOfferingsStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const signalSpotlightDuo = feelGoodElectronics ? <ElectronicsSignalSpotlightDuo l1Code={l1Code} /> : null;
  const browseSignalStrip =
    feelGoodElectronics && collections.length > 0 ? (
      <ElectronicsBrowseSignalStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const roomBandSpotlightDuo = feelGoodFurniture ? <FurnitureRoomBandSpotlightDuo l1Code={l1Code} /> : null;
  const walkThroughRoomsStrip =
    feelGoodFurniture && collections.length > 0 ? (
      <FurnitureWalkThroughRoomsStrip l1Code={l1Code} collections={collections} />
    ) : null;
  const storySpreadSpotlightDuo = feelGoodKids ? <KidsStorySpreadSpotlightDuo l1Code={l1Code} /> : null;
  const bubbleTrailChapterStrip =
    feelGoodKids && collections.length > 0 ? (
      <KidsBubbleTrailChapterStrip l1Code={l1Code} collections={collections} />
    ) : null;

  return (
    <DepartmentExperienceShell
      variant="hub"
      l1Code={l1Code}
      premiumHub={premium}
      premiumHubLayout={premium ? hubLayout : undefined}
      feelGoodHubVersion={feelGoodHubVersion}
      feelGoodHubKind={feelGoodHubKind}
    >
      <div className="space-y-1.5">
        <DepartmentBreadcrumbs l1Name={l1Name} l1Href={`/categories/${l1Code}`} />
        <DepartmentHero
          theme={theme}
          title={l1Name}
          subtitle={theme.hubSubtitle ?? 'Pick a collection — each opens a mood-matched shelf.'}
          exploreHref={exploreHref}
          eyebrow={theme.hubEyebrow ?? 'Shop By Categories'}
          ctaLabel={theme.exploreCtaLabel ?? `Explore ${l1Name.toLowerCase()}`}
          premium={premium}
          trustLine={premium && (!playful || feelGoodKids) ? theme.hubTrustLine : undefined}
          premiumLayout={hubLayout}
          heroImageUrl={heroImageUrl}
          collections={collections}
          quickJump={kidsHeroChips ?? (quickJumpInHero ? quickJump : undefined)}
        />
      </div>
      {playful ? null : quickJumpInHero ? null : (
        quickJump
      )}
      {courseSpotlightRow}
      {frameSpotlightDuo}
      {playSpotlightDuo}
      {powerSpotlightDuo}
      {ambientBeamDuo}
      {quickRestStrip}
      {quickLayerStrip}
      {pickCourseStrip}
      {chooseGlowStrip}
      {browseCornersStrip}
      {pickYourGearStrip}
      {browseTheFloorStrip}
      {devotionSpotlightDuo}
      {exploreOfferingsStrip}
      {signalSpotlightDuo}
      {browseSignalStrip}
      {roomBandSpotlightDuo}
      {walkThroughRoomsStrip}
      {storySpreadSpotlightDuo}
      {bubbleTrailChapterStrip}
      {!feelGoodBeds &&
      !feelGoodLiving &&
      !feelGoodKitchen &&
      !feelGoodLighting &&
      !feelGoodDecor &&
      !feelGoodSports &&
      !feelGoodAppliances &&
      !feelGoodSpiritual &&
      !feelGoodElectronics &&
      !feelGoodFurniture &&
      !feelGoodKids ? (
        <SubsectionMosaic
          theme={theme}
          l1Code={l1Code}
          collections={collections}
          premium={premium}
          hubLayout={premium ? hubLayout : undefined}
          heading={premium ? theme.mosaicHeading : undefined}
          subtitle={premium ? (theme.mosaicSubtitle ?? '') : undefined}
        />
      ) : null}
      <DepartmentHubProductRails
        l1Code={l1Code}
        rails={rails}
        accent={theme.accent}
        seeAllHref={exploreHref}
        feelGoodBeds={feelGoodBeds}
        feelGoodLiving={feelGoodLiving}
        feelGoodKitchen={feelGoodKitchen}
        feelGoodLighting={feelGoodLighting}
        feelGoodDecor={feelGoodDecor}
        feelGoodSports={feelGoodSports}
        feelGoodAppliances={feelGoodAppliances}
        feelGoodSpiritual={feelGoodSpiritual}
        feelGoodElectronics={feelGoodElectronics}
        feelGoodFurniture={feelGoodFurniture}
        feelGoodKids={feelGoodKids}
      />
      <DepartmentHubSpotlightPair l1Code={l1Code} collections={collections} accent={theme.accent} />
      <DepartmentSignatureRail theme={theme} />
      {feelGoodBeds ? (
        <DepartmentRestAssuredBand l1Code={l1Code} />
      ) : feelGoodLiving ? (
        <LivingLayerConfidenceBand l1Code={l1Code} />
      ) : feelGoodKitchen ? (
        <KitchenGatherConfidenceBand l1Code={l1Code} />
      ) : feelGoodLighting ? (
        <LightingLightConfidenceBand l1Code={l1Code} />
      ) : feelGoodDecor ? (
        <DecorStyleConfidenceBand l1Code={l1Code} />
      ) : feelGoodSports ? (
        <SportsMoveConfidenceBand l1Code={l1Code} />
      ) : feelGoodAppliances ? (
        <AppliancesRunConfidenceBand l1Code={l1Code} />
      ) : feelGoodSpiritual ? (
        <SpiritualDevoteConfidenceBand l1Code={l1Code} />
      ) : feelGoodElectronics ? (
        <ElectronicsPowerUpConfidenceBand l1Code={l1Code} />
      ) : feelGoodFurniture ? (
        <FurnitureSettleInConfidenceBand l1Code={l1Code} />
      ) : feelGoodKids ? (
        <KidsGrowingWithConfidenceBand l1Code={l1Code} />
      ) : (
        <DepartmentHubStoryBand l1Code={l1Code} l1Name={l1Name} accent={theme.accent} />
      )}
    </DepartmentExperienceShell>
  );
}
