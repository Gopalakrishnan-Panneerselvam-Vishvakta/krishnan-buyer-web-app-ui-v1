import type { SearchFacetView, SearchProductHitView } from '../search/types';

export type CategoryView = {
  id: string;
  name: string;
  slug: string;
  path: string;
  imageUrl: string;
};

export type NavigationCategoriesResponse = {
  items: CategoryView[];
};

export type CategoryTreeNodeView = {
  id: string;
  code: string;
  slug: string;
  name: string;
  path: string;
  level: number;
  thumbnailUrl: string;
  bannerUrl: string;
  children: CategoryTreeNodeView[];
};

export type CategoryTreeResponse = {
  items: CategoryTreeNodeView[];
};

/** Find Your Moments nav tree — includes program hub link from catalogue. */
export type MomentTreeHubView = {
  name: string;
  path: string;
};

export type MomentTreeResponse = {
  hub: MomentTreeHubView;
  items: CategoryTreeNodeView[];
};

export type CategoryIndexLinkView = {
  id: string;
  code: string;
  slug: string;
  name: string;
  path: string;
  thumbnailUrl: string;
  bannerUrl: string;
};

export type CategoryIndexEmphasis = 'standard' | 'featured' | 'spotlight';

export type CategoryIndexDepartmentView = CategoryIndexLinkView & {
  level: number;
  childCount: number;
  emphasis: CategoryIndexEmphasis | string;
  children: CategoryIndexLinkView[];
};

/** Flat L2 collection entry for the marketplace browser; parent info enables filter chips. */
export type CategoryIndexCollectionView = CategoryIndexLinkView & {
  departmentCode: string;
  departmentName: string;
  departmentPath: string;
  /** Number of live L3 sub-collections. */
  childCount: number;
};

export type CategoryIndexDiscoverySectionView = {
  id: string;
  title: string;
  subtitle: string;
  items: CategoryIndexLinkView[];
};

export type CategoryIndexStatsView = {
  departmentCount: number;
  collectionCount: number;
};

export type CategoryIndexFallbackView = {
  usedFallbackIntro: boolean;
  usedFallbackDepartments: boolean;
  usedFallbackDiscovery: boolean;
  authoredDepartmentCount: number;
};

/** Campaign skin from merchandising; empty strings mean template defaults. */
export type CategoryIndexThemeView = {
  accentColor: string;
  backgroundImageUrl: string;
};

export type CategoryIndexResponse = {
  seo: CategorySeoView;
  intro: CategoryIntroView;
  stats: CategoryIndexStatsView;
  theme: CategoryIndexThemeView;
  departments: CategoryIndexDepartmentView[];
  /** Every live L2 collection in department order; drives the marketplace browser. */
  collections: CategoryIndexCollectionView[];
  discoverySections: CategoryIndexDiscoverySectionView[];
  fallback: CategoryIndexFallbackView;
};

export type PromoBarView = {
  message: string;
  code: string;
  href: string;
};

export type HeroSlideView = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  theme: string;
};

export type DealCardView = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  imageUrl: string;
};

export type FeaturedCategoryView = {
  id: string;
  name: string;
  slug: string;
  path: string;
  imageUrl: string;
};

export type NewArrivalView = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  imageUrl: string;
  href: string;
  priceLabel: string;
};

export type GiftGuideThemeView = {
  id: string;
  label: string;
  description: string;
  href: string;
  imageUrl: string;
  products: NewArrivalView[];
  groupLabels?: string[];
};

export type GiftGuideView = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  themes: GiftGuideThemeView[];
};

/** Merchandising-authored product tile inside a home feed section item. */
export type HomeProductCardView = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  imageUrl: string;
  href: string;
  priceLabel: string | null;
};

export type HomeSectionItemView = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  imageUrl: string;
  badge: string;
  products: HomeProductCardView[];
};

/** Widget kind — see docs/GATEWAY-CONTRACTS.md `home_merchandising.sections[].kind`. */
export type HomeSectionKind =
  | 'shop_cards'
  | 'department_strip'
  | 'trending'
  | 'shop_by_room'
  | 'category_spotlight'
  | 'shop_by_occasion'
  | 'help_links'
  | 'savings_band'
  | 'story_band'
  | string;

export type HomeSectionView = {
  id: string;
  kind: HomeSectionKind;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  items: HomeSectionItemView[];
};

export type HomeResponse = {
  promoBar: PromoBarView;
  heroSlides: HeroSlideView[];
  dealCards: DealCardView[];
  featuredCategories: FeaturedCategoryView[];
  newArrivals: NewArrivalView[];
  giftGuide: GiftGuideView | null;
  sections: HomeSectionView[];
};

export type PlpSort = 'relevance' | 'title_asc' | 'title_desc';

export type PlpCategoryView = {
  id: string;
  code: string;
  slug: string;
  name: string;
  path: string;
  level: number;
  thumbnailUrl: string;
  bannerUrl: string;
};

export type PlpProductCardView = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  thumbnailUrl: string;
  priceLabel: string | null;
  href: string;
  ratingAverage: number | null;
  ratingCount: number;
  mrpLabel: string;
  discountLabel: string;
  dealBadge: string;
  badge: string;
  getItByLabel: string;
  shippingLabel: string;
};

export type PlpProductsPageView = {
  items: PlpProductCardView[];
  page: number;
  pageSize: number;
  total: number;
  sort: PlpSort | string;
};

export type CategoryPlpResponse = {
  category: PlpCategoryView;
  breadcrumbs: PlpCategoryView[];
  children: PlpCategoryView[];
  products: PlpProductsPageView;
};

export type CategoryPlpQuery = {
  path: string;
  page?: number;
  pageSize?: number;
  sort?: PlpSort;
};

export type CategoryPageTemplate = 'department' | 'guided' | 'plp';

export type CategorySeoView = {
  title: string;
  description: string;
  canonicalPath: string;
  indexable: boolean;
};

export type CategoryIntroView = {
  eyebrow: string;
  heading: string;
  shortDescription: string;
  longDescription: string;
  displayDescription?: string;
};

export type CategoryHeroView = {
  imageUrl: string;
  mobileImageUrl: string;
  alt: string;
  theme: string;
  ctaLabel: string;
  ctaHref: string;
};

export type BrandKind = 'named' | 'house' | 'generic';

export type BrandProfileView = {
  slug: string;
  name: string;
  brandKey: string;
  kind: BrandKind;
  storefrontEnabled: boolean;
  tagline: string;
  description: string;
  logoUrl: string;
  heroUrl: string;
  href: string;
};

/** Compact brand card embedded on the PDP for named / house / generic flows. */
export type ProductBrandSummaryView = {
  name: string;
  kind: BrandKind;
  storefrontEnabled: boolean;
  slug: string;
  tagline: string;
  description: string;
  logoUrl: string;
  href: string;
};

/** Warranty / guarantee card — manufacturer vs Eythal marketplace flows. */
export type ProductWarrantyKind = 'manufacturer' | 'marketplace';

export type ProductWarrantySummaryView = {
  kind: ProductWarrantyKind;
  title: string;
  durationLabel: string;
  coverage: string;
  claimLabel: string;
  providerLabel: string;
};

/** Shipper information card — the marketplace seller who ships the item. */
export type ProductShipperSummaryView = {
  name: string;
  slug: string;
  tagline: string;
  locationLabel: string;
  ratingAverage: number;
  ratingCount: number;
  onTimeDeliveryPercent: number;
  orderFulfillmentPercent: number;
  shippingPolicy: string;
  returnsPolicy: string;
  /** Seller storefront href; empty hides the link. */
  href: string;
};

export type BrandPageQuery = {
  slug: string;
  page?: number;
  pageSize?: number;
  sort?: string;
};

export type BrandPageResponse = {
  brand: BrandProfileView;
  page: number;
  pageSize: number;
  total: number;
  sort: string;
  items: SearchProductHitView[];
  facets: SearchFacetView[];
};

export type FacetValueView = {
  value: string;
  label: string;
  count: number;
};

export type FacetGroupView = {
  id: string;
  label: string;
  values: FacetValueView[];
};

export type AppliedFacetView = {
  id: string;
  value: string;
};

export type SortOptionView = {
  value: string;
  label: string;
};

export type CategoryPageFallbackView = {
  usedFallbackIntro: boolean;
  usedFallbackHero: boolean;
  usedFallbackSections: boolean;
  authoredSectionCount: number;
};

export type CategorySectionType =
  | 'categoryGrid'
  | 'promoTiles'
  | 'productRail'
  | 'shopByRoom'
  | 'shopByStyle'
  | 'editorial'
  | 'buyingGuide'
  | 'faq'
  | 'relatedCategories';

export type CategorySectionVisibility = 'all' | 'landing' | 'plp-footer';

export type CategorySectionBase = {
  id: string;
  type: CategorySectionType;
  title: string;
  subtitle: string;
  visibility?: CategorySectionVisibility;
};

export type CategoryPromoTileView = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  imageUrl: string;
  badge: string;
};

export type CategoryShopLinkView = {
  id: string;
  label: string;
  href: string;
  imageUrl: string;
};

export type CategoryFaqItemView = {
  question: string;
  answer: string;
};

export type CategoryGridSection = CategorySectionBase & {
  type: 'categoryGrid';
  items: PlpCategoryView[];
};

export type PromoTilesSection = CategorySectionBase & {
  type: 'promoTiles';
  items: CategoryPromoTileView[];
};

export type ProductRailSection = CategorySectionBase & {
  type: 'productRail';
  items: PlpProductCardView[];
};

export type ShopByRoomSection = CategorySectionBase & {
  type: 'shopByRoom';
  items: CategoryShopLinkView[];
};

export type ShopByStyleSection = CategorySectionBase & {
  type: 'shopByStyle';
  items: CategoryShopLinkView[];
};

export type EditorialSection = CategorySectionBase & {
  type: 'editorial';
  body: string;
};

export type BuyingGuideSection = CategorySectionBase & {
  type: 'buyingGuide';
  body: string;
  href: string;
  ctaLabel: string;
};

export type FaqSection = CategorySectionBase & {
  type: 'faq';
  items: CategoryFaqItemView[];
};

export type RelatedCategoriesSection = CategorySectionBase & {
  type: 'relatedCategories';
  items: PlpCategoryView[];
};

export type CategorySection =
  | CategoryGridSection
  | PromoTilesSection
  | ProductRailSection
  | ShopByRoomSection
  | ShopByStyleSection
  | EditorialSection
  | BuyingGuideSection
  | FaqSection
  | RelatedCategoriesSection;

export type CategoryPageResponse = {
  template: CategoryPageTemplate;
  category: PlpCategoryView;
  breadcrumbs: PlpCategoryView[];
  children: PlpCategoryView[];
  seo: CategorySeoView;
  intro: CategoryIntroView;
  hero: CategoryHeroView;
  sections: CategorySection[];
  plpFooterSections?: CategorySection[];
  products: PlpProductsPageView;
  facets: FacetGroupView[];
  appliedFacets: AppliedFacetView[];
  sortOptions: SortOptionView[];
  fallback: CategoryPageFallbackView;
};

export type CategoryPageQuery = {
  path: string;
  page?: number;
  pageSize?: number;
  sort?: PlpSort | string;
  preview?: boolean;
  /** facet id (without f. prefix) → selected values */
  facets?: Record<string, string[]>;
};

export type ProductMediaView = {
  url: string;
  alt: string;
  primary: boolean;
  /** `image` (default) or `video`. PDP requires 4–8 images and 0–2 videos. */
  kind: 'image' | 'video' | string;
  /** Poster frame for videos; empty for images. */
  posterUrl: string;
};

export type ProductDetailCoreView = {
  id: string;
  slug: string;
  title: string;
  brand: string;
  description: string;
  priceLabel: string;
  mrpLabel: string;
  discountLabel: string;
  /** No-cost EMI teaser shown under the price; empty hides it. */
  emiLabel: string;
  /** Model/SKU line under the title; empty hides it. */
  modelLabel: string;
  /** e.g. "You save ₹6,250 (20%)"; empty hides it. */
  saveLabel: string;
  /** e.g. "Limited time deal"; empty hides the red chip. */
  dealBadge: string;
  badges: string[];
  highlights: string[];
  media: ProductMediaView[];
};

/** Bold-lead bullet for "About this item" (e.g. "Everyday Comfort: ..."). */
export type ProductAboutItemView = {
  id: string;
  title: string;
  body: string;
};

export type ProductOptionValueView = {
  id: string;
  label: string;
  /** CSS colour for swatch rendering; empty renders a text pill. */
  swatch: string;
  selected: boolean;
};

export type ProductOptionGroupView = {
  id: string;
  label: string;
  values: ProductOptionValueView[];
};

export type ProductFeatureView = {
  id: string;
  title: string;
  body: string;
};

export type ProductSpecRowView = {
  label: string;
  value: string;
};

export type ProductDetailSectionView = {
  id: string;
  title: string;
  rows: ProductSpecRowView[];
  items: string[];
  body: string;
};

export type ProductAssemblySupportView = {
  kind: 'diy' | 'installation' | string;
  label: string;
};

export type ProductSpecGroupView = {
  id: string;
  title: string;
  rows: ProductSpecRowView[];
};

export type ProductRatingBarView = {
  stars: number;
  percent: number;
};

export type ProductRatingView = {
  average: number;
  count: number;
  distribution: ProductRatingBarView[];
};

export type ProductReviewMediaView = {
  url: string;
  kind: 'image' | 'video' | string;
  /** Poster frame for videos; empty for images. */
  posterUrl: string;
  /** Optional alt / caption text. */
  alt: string;
};

export type ProductReviewView = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  dateLabel: string;
  /** e.g. "2 months ago"; shown next to the author. */
  timeAgoLabel: string;
  verified: boolean;
  /** Customer photos/videos on this review (up to 8 images + 2 videos per review). */
  media: ProductReviewMediaView[];
};

export type ProductOfferView = {
  id: string;
  kind: 'emi' | 'bank' | 'cashback' | 'partner' | 'other';
  title: string;
  description: string;
  offerCount: number;
};

export type ProductProtectionPlanView = {
  id: string;
  title: string;
  provider: string;
  durationLabel: string;
  priceLabel: string;
  ratingAverage: number;
  ratingCount: number;
  coverage: string[];
  exclusions: string[];
  claimInstructions: string;
};

export type ProductServiceSupportView = {
  installationAvailable: boolean;
  title: string;
  summary: string;
  items: string[];
};

export type ProductReplacementRowView = {
  reason: string;
  periodLabel: string;
  policy: string;
};

export type ProductReplacementPolicyView = {
  title: string;
  periodLabel: string;
  rows: ProductReplacementRowView[];
  verification: string;
  instructions: string;
};

export type ProductPaymentSecurityView = {
  title: string;
  description: string;
};

export type ProductOtherSellerView = {
  sellerName: string;
  priceLabel: string;
  deliveryLabel: string;
  href: string;
};

export type ProductDeliveryView = {
  etaLabel: string;
  returnsLabel: string;
  warrantyLabel: string;
  codLabel: string;
  /** Indian address template — "Locality, City – PIN" (6-digit PIN code). */
  deliverToLabel: string;
  /** Urgency line, e.g. "Hurry! Only 3 left"; empty hides it. */
  stockLabel: string;
};

export type ProductInterestCategoryView = {
  id: string;
  code: string;
  slug: string;
  name: string;
  path: string;
  thumbnailUrl: string;
  /** Featured products from this collection with full listing-card detail. */
  products: PlpProductCardView[];
};

export type ProductRecommendationRailView = {
  id:
    | 'also-added'
    | 'pairs-well'
    | 'price-neighbors'
    | 'trending-category'
    | 'related-categories'
    | string;
  title: string;
  subtitle: string;
  products: PlpProductCardView[];
};

export type ProductPageFallbackView = {
  usedGeneratedSpecs: boolean;
  usedGeneratedHighlights: boolean;
};

/** AI-style customer sentiment digest for the living-with-it band. */
export type ProductCustomerFeelingView = {
  layoutVariant?: 'default' | 'tech' | 'compact';
  headline: string;
  summary: string;
  chips: string[];
  imageUrls: string[];
};

/**
 * Composed product detail page (PDP). The page is a data-driven form:
 * sections render only when their data is present.
 */
export type ProductPageResponse = {
  product: ProductDetailCoreView;
  breadcrumbs: PlpCategoryView[];
  /** AI-style "Customers are saying" digest; empty hides the legacy card. */
  customerSummary: string;
  /** Living-with-it band; null falls back to customerSummary-only rendering. */
  customerFeeling: ProductCustomerFeelingView | null;
  optionGroups: ProductOptionGroupView[];
  /** Bold-lead bullets; falls back to plain `product.highlights` when empty. */
  aboutItems: ProductAboutItemView[];
  features: ProductFeatureView[];
  detailSections: ProductDetailSectionView[];
  assemblySupport: ProductAssemblySupportView | null;
  specGroups: ProductSpecGroupView[];
  rating: ProductRatingView | null;
  reviews: ProductReviewView[];
  offers: ProductOfferView[];
  protectionPlans: ProductProtectionPlanView[];
  serviceSupport: ProductServiceSupportView | null;
  replacementPolicy: ProductReplacementPolicyView | null;
  paymentSecurity: ProductPaymentSecurityView | null;
  packageContents: string[];
  reportIssueHref: string;
  otherSellers: ProductOtherSellerView[];
  delivery: ProductDeliveryView | null;
  soldByLabel: string;
  /** Storefront link for the fulfilling seller; empty hides the link. */
  sellerHref: string;
  /** Storefront link for the product brand; empty hides the link. */
  brandHref: string;
  /** Brand information for named / house / generic PDP flows. */
  brand: ProductBrandSummaryView | null;
  /** Warranty / guarantee for manufacturer vs marketplace flows. */
  warranty: ProductWarrantySummaryView | null;
  /** Shipper information resolved from the fulfilling seller profile. */
  shipper: ProductShipperSummaryView | null;
  returnPolicyLabel: string;
  /** Mid-page popularity rail; null hides the section. */
  trendingInCategory: ProductRecommendationRailView | null;
  /** Mid-page products from nearby collections; null hides the section. */
  relatedCategoriesRail: ProductRecommendationRailView | null;
  recommendationRails: ProductRecommendationRailView[];
  similarProducts: PlpProductCardView[];
  /** Related category tiles under the related-products rail. */
  interestedCategories: ProductInterestCategoryView[];
  fallback: ProductPageFallbackView;
};

export type MomentSeoView = {
  title: string;
  description: string;
  canonicalPath: string;
  indexable: boolean;
};

export type MomentHeroView = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  ctaLabel?: string;
};

export type MomentPageContextView = {
  code: string;
  name: string;
  slug: string;
  path: string;
  canonicalPath: string;
  level: number;
  kind: string;
  l1Code: string;
  l1Name: string;
  l2Slug?: string;
  legacyPath?: string;
  pageId?: string;
};

export type MomentChapterLinkView = {
  code: string;
  slug: string;
  name: string;
  path: string;
  kind: string;
};

export type MomentPageRailView = {
  id: string;
  title: string;
  subtitle?: string;
  sortOrder: number;
  products: PlpProductsPageView;
};

export type MomentMoodDesignView = {
  accent: string;
  heroGradient: string;
  tileIcon?: string;
};

export type MomentMoodProfileView = {
  moodId: string;
  tone: string;
  primaryQueryType: 'search' | 'category';
  primaryQuerySummary: string;
  railsOrigin: 'mood_catalog' | 'page_content';
  usedInventoryFallback: boolean;
  design?: MomentMoodDesignView;
};

export type MomentPageResponse = {
  context: MomentPageContextView;
  seo: MomentSeoView;
  hero: MomentHeroView;
  chapters: MomentChapterLinkView[];
  rails: MomentPageRailView[];
  moodProfile?: MomentMoodProfileView;
};

export type OfferPageContextView = {
  code: string;
  name: string;
  slug: string;
  path: string;
  canonicalPath: string;
  level: number;
  kind: 'explore' | 'category' | 'mechanic';
  l1Code: string;
  l1Name: string;
  l2Slug?: string;
  themeId?: string | null;
  moodId?: string | null;
};

export type OfferSubsectionLinkView = {
  code: string;
  slug: string;
  name: string;
  path: string;
  kind: 'explore' | 'category' | 'mechanic';
};

export type OfferMoodDesignView = {
  accent: string;
  heroGradient: string;
  accentSoft?: string;
  tileIcon?: string;
  eyebrow?: string;
};

export type OfferMoodRailLabelsView = {
  primary: string;
  secondary?: string;
};

export type OfferMoodProfileView = {
  moodId: string;
  tone: string;
  primaryQueryType: 'search' | 'deals' | 'category' | 'mechanic';
  primaryQuerySummary: string;
  railsOrigin: 'mood_catalog' | 'page_content';
  design?: OfferMoodDesignView;
  railLabels?: OfferMoodRailLabelsView;
};

export type OfferPageRailView = {
  id: string;
  title: string;
  subtitle?: string;
  sortOrder: number;
  products: PlpProductsPageView;
};

export type OfferPageResponse = {
  context: OfferPageContextView;
  seo: MomentSeoView;
  hero: MomentHeroView;
  subsections: OfferSubsectionLinkView[];
  rails: OfferPageRailView[];
  moodProfile?: OfferMoodProfileView;
};

/** Shop By Categories experience page (CX15) — mirrors OfferPageResponse + l3Children. */
export type CategoryExperienceKind = 'department' | 'collection';

export type CategoryExperiencePageContextView = {
  code: string;
  name: string;
  slug: string;
  path: string;
  canonicalPath: string;
  level: 1 | 2;
  kind: CategoryExperienceKind;
  l1Code: string;
  l1Name: string;
  l2Slug?: string;
  themeId: string;
  moodId: string;
};

export type CategorySubsectionLinkView = {
  code: string;
  slug: string;
  name: string;
  path: string;
  kind: CategoryExperienceKind;
};

export type CategoryLeafChipView = {
  code: string;
  name: string;
  path: string;
};

export type CategoryMoodDesignView = {
  accent: string;
  heroGradient: string;
  accentSoft?: string;
  tileIcon?: string;
  eyebrow?: string;
};

export type CategoryMoodRailLabelsView = {
  primary: string;
  secondary?: string;
};

export type CategoryExperienceMoodProfileView = {
  moodId: string;
  tone: string;
  primaryQueryType: 'category' | 'search';
  primaryQuerySummary: string;
  railsOrigin: 'mood_catalog' | 'page_content';
  design?: CategoryMoodDesignView;
  railLabels?: CategoryMoodRailLabelsView;
};

export type CategoryExperienceRailView = {
  id: string;
  title: string;
  subtitle?: string;
  sortOrder: number;
  products: PlpProductsPageView;
};

export type CategoryExperiencePageResponse = {
  context: CategoryExperiencePageContextView;
  seo: MomentSeoView;
  hero: MomentHeroView;
  subsections: CategorySubsectionLinkView[];
  l3Children: CategoryLeafChipView[];
  rails: CategoryExperienceRailView[];
  moodProfile?: CategoryExperienceMoodProfileView;
};

export * from './category-discovery-types';
