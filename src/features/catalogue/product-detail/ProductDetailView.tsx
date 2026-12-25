import '../category-experience/category-tokens.css';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AboutBrandSection } from './AboutBrandSection';
import { AboutWarrantySection } from './AboutWarrantySection';
import { ProductAboutBenefits } from './ProductAboutBenefits';
import { ProductBreadcrumbs } from './ProductBreadcrumbs';
import { ProductBuyBox, ProductMobilePurchaseBar } from './ProductBuyBox';
import { CustomerFeelingModule } from './customer-feeling';
import { ProductDetailsHub } from './ProductDetailsHub';
import { ProductGallery } from './ProductGallery';
import { ProductOnboardingCollage } from './ProductOnboardingCollage';
import { ShipperInfoSection } from './ShipperInfoSection';
import { AssemblySupportFlag } from './ProductExtendedDetails';
import { ProductOptions } from './ProductOptions';
import { ProductRecommendationRails } from './ProductRecommendationRails';
import { ProductMidPageDiscovery } from './ProductMidPageDiscovery';
import { ProductSupportStrip } from './ProductSupportStrip';
import { RatingStars } from './RatingStars';
import { RecentProductTracker } from './RecentProductTracker';
import { ReviewsSection } from './ReviewsSection';
import type { ProductPageResponse } from '@/lib/bff/catalogue/types';

type ProductDetailViewProps = {
  page: ProductPageResponse;
};

/**
 * Dynamic PDP template: dense top fold, gallery controls, compact facts rail,
 * and Mongo-driven section visibility including post-review recommendation rails.
 */
export function ProductDetailView({ page }: ProductDetailViewProps) {
  const { product } = page;
  const href = `/products/${product.slug}`;
  const brandSummary = page.brand;
  const warrantySummary = page.warranty;
  const brandHref =
    page.brandHref ||
    (brandSummary?.storefrontEnabled && brandSummary.href ? brandSummary.href : '');
  const primaryMedia = product.media.find((item) => item.primary) ?? product.media[0];
  const overviewRows = page.specGroups[0]?.rows ?? [];
  const keySpecs = overviewRows.slice(0, 10);
  const hasMoreSpecs = overviewRows.length > keySpecs.length;
  const aboutItems =
    page.aboutItems.length > 0
      ? page.aboutItems
      : product.highlights.map((highlight, index) => ({
          id: `highlight-${index}`,
          title: '',
          body: highlight,
        }));
  const positiveRatingPercent = page.rating
    ? page.rating.distribution
        .filter((bar) => bar.stars >= 4)
        .reduce((sum, bar) => sum + bar.percent, 0)
    : 0;

  return (
    <div className="categoryExperience space-y-6 pb-20 sm:space-y-8 lg:pb-4">
      <RecentProductTracker
        product={{
          id: product.id,
          title: product.title,
          brand: product.brand,
          href,
          imageUrl: primaryMedia?.url ?? '',
          priceLabel: product.priceLabel,
        }}
      />

      <div className="space-y-3">
        <ProductBreadcrumbs items={page.breadcrumbs} productTitle={product.title} />

        <div className="grid items-start gap-4 xl:grid-cols-12 xl:gap-5">
          <div className="xl:col-span-5">
            <div className="xl:sticky xl:top-24 xl:self-start">
              <ProductGallery
                media={product.media}
                productId={product.id}
                productTitle={product.title}
              />
            </div>
          </div>

          <div className="space-y-3 xl:col-span-4">
            <div>
              {brandHref ? (
                <Link
                  href={brandHref}
                  className="text-sm font-semibold text-[var(--brand-link)] underline-offset-2 hover:underline"
                >
                  Visit the {product.brand} store
                </Link>
              ) : product.brand ? (
                <p className="text-sm font-semibold text-slate-600">Brand: {product.brand}</p>
              ) : null}
              <h1 className="mt-1 text-2xl font-bold leading-snug tracking-tight text-slate-950 sm:text-[1.75rem]">
                {product.title}
              </h1>
              {product.modelLabel ? (
                <p className="mt-1 text-xs text-slate-500">{product.modelLabel}</p>
              ) : null}
            </div>

            {page.rating ? (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <a href="#pdp-reviews-title" className="group inline-flex items-center gap-2">
                  <RatingStars value={page.rating.average} size="md" />
                  <span className="text-base font-bold text-slate-900">
                    {page.rating.average.toFixed(1)}
                  </span>
                  <span className="text-sm font-semibold text-[var(--brand-link)] group-hover:underline">
                    {page.rating.count.toLocaleString('en-IN')} ratings
                  </span>
                </a>
                {positiveRatingPercent >= 70 ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                    <ThumbIcon />
                    {positiveRatingPercent}% of buyers rated this 4★ &amp; above
                  </span>
                ) : null}
              </div>
            ) : null}

            {product.badges.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200/70"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            ) : null}

            <ProductOptions groups={page.optionGroups} />

            {keySpecs.length > 0 ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900">Product details</h2>
                  <AssemblySupportFlag support={page.assemblySupport} />
                </div>
                <dl className="mt-2 space-y-1.5 text-sm">
                  {keySpecs.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 border-b border-slate-100 py-1.5 last:border-b-0"
                    >
                      <dt className="font-semibold text-slate-500">{row.label}</dt>
                      <dd className="text-slate-900">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                {(page.detailSections?.length ?? 0) > 0 || page.serviceSupport ? (
                  <a
                    href={page.serviceSupport ? '#pdp-service-support' : '#pdp-extended-details'}
                    className="mt-2 inline-block text-xs font-bold text-[var(--brand-link)] hover:underline"
                  >
                    See more product details ⌄
                  </a>
                ) : hasMoreSpecs ? (
                  <a
                    href="#pdp-info-title"
                    className="mt-1 inline-block text-xs font-bold text-[var(--brand-link)] hover:underline"
                  >
                    View more product information ⌄
                  </a>
                ) : null}
              </div>
            ) : null}

            {page.delivery ? (
              <div className="grid grid-cols-2 gap-2 border-y border-slate-100 py-3 sm:grid-cols-4">
                <TrustItem
                  icon={<TruckIcon />}
                  label="Free Delivery"
                  tone="bg-sky-50 text-sky-700 ring-sky-100"
                />
                <TrustItem
                  icon={<ShieldIcon />}
                  label={page.delivery.warrantyLabel || 'Warranty included'}
                  tone="bg-emerald-50 text-emerald-700 ring-emerald-100"
                />
                {page.delivery.returnsLabel ? (
                  <TrustItem
                    icon={<ReturnsIcon />}
                    label={page.delivery.returnsLabel}
                    tone="bg-amber-50 text-amber-700 ring-amber-100"
                  />
                ) : (
                  <TrustItem
                    icon={<BadgeIcon />}
                    label="Secure Transaction"
                    tone="bg-violet-50 text-violet-700 ring-violet-100"
                  />
                )}
                {page.delivery.codLabel ? (
                  <TrustItem
                    icon={<CashIcon />}
                    label={page.delivery.codLabel}
                    tone="bg-rose-50 text-rose-700 ring-rose-100"
                  />
                ) : (
                  <TrustItem
                    icon={<BadgeIcon />}
                    label="Secure Transaction"
                    tone="bg-violet-50 text-violet-700 ring-violet-100"
                  />
                )}
              </div>
            ) : null}
          </div>

          <div className="xl:col-span-3 xl:sticky xl:top-24 xl:max-h-[calc(100vh-6.5rem)] xl:self-start xl:overflow-y-auto xl:overscroll-contain">
            <ProductBuyBox
              productId={product.id}
              productTitle={product.title}
              priceLabel={product.priceLabel}
              mrpLabel={product.mrpLabel}
              discountLabel={product.discountLabel}
              emiLabel={product.emiLabel}
              saveLabel={product.saveLabel}
              dealBadge={product.dealBadge}
              delivery={page.delivery}
              soldByLabel={page.soldByLabel}
              sellerHref={page.sellerHref}
              returnPolicyLabel={page.returnPolicyLabel}
              paymentSecurity={page.paymentSecurity}
              shipper={page.shipper}
            />
          </div>
        </div>

        {(() => {
          const leftTrust = Boolean(warrantySummary || page.shipper);
          const rightStory = Boolean(aboutItems.length > 0 || brandSummary);
          if (!leftTrust && !rightStory) return null;

          return (
            <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-teal-50/90 via-sky-50/50 to-lime-50/70 shadow-sm ring-1 ring-teal-100/60">
              <div className="pointer-events-none absolute inset-0" aria-hidden>
                <span className="absolute -left-8 top-4 h-36 w-36 rounded-full bg-teal-200/30 blur-3xl" />
                <span className="absolute right-4 top-10 h-40 w-40 rounded-full bg-sky-200/25 blur-3xl" />
                <span className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-lime-200/25 blur-3xl" />
              </div>
              <div className="relative z-10 space-y-3 px-3 py-3 sm:px-4 sm:py-4">
                <div className="flex flex-wrap items-center gap-2 px-1">
                  <span className="inline-flex items-center gap-1.5 rounded-r-full bg-teal-600/90 py-1 pl-3.5 pr-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
                    Calm corners
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-700/80">
                    Trust · care · the makers
                  </span>
                </div>
                <div
                  className={
                    leftTrust && rightStory
                      ? 'grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5'
                      : 'space-y-4'
                  }
                >
                  {leftTrust ? (
                    <div className="flex min-w-0 flex-col gap-4">
                      {warrantySummary ? (
                        <AboutWarrantySection warranty={warrantySummary} />
                      ) : null}
                      {page.shipper ? <ShipperInfoSection shipper={page.shipper} /> : null}
                    </div>
                  ) : null}
                  {rightStory ? (
                    <div className="flex min-w-0 flex-col gap-4">
                      {aboutItems.length > 0 ? (
                        <ProductAboutBenefits items={aboutItems} />
                      ) : null}
                      {brandSummary ? <AboutBrandSection brand={brandSummary} /> : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      <CustomerFeelingModule
        feeling={page.customerFeeling}
        customerSummary={page.customerSummary}
        rating={page.rating}
        reviews={page.reviews}
        galleryUrls={product.media
          .filter((item) => !item.kind || item.kind === 'image')
          .map((item) => item.url)
          .filter(Boolean)}
      />

      <ProductMidPageDiscovery
        trending={page.trendingInCategory}
        relatedCategoriesRail={page.relatedCategoriesRail}
        relatedCategories={page.interestedCategories}
      />

      <ProductSupportStrip
        service={page.serviceSupport}
        replacement={page.replacementPolicy}
        packageContents={page.packageContents}
        reportIssueHref={page.reportIssueHref}
      />

      <ProductDetailsHub
        sections={page.detailSections ?? []}
        features={page.features}
        specGroups={page.specGroups}
        description={product.description}
      />

      <ProductOnboardingCollage media={product.media} productTitle={product.title} />

      <ReviewsSection
        productId={product.id}
        rating={page.rating}
        reviews={page.reviews}
        productMedia={product.media}
      />

      <ProductRecommendationRails
        rails={page.recommendationRails ?? []}
        edgeToEdge
      />

      <ProductMobilePurchaseBar
        productId={product.id}
        priceLabel={product.priceLabel}
        dealBadge={product.dealBadge}
      />
    </div>
  );
}

function TrustItem({ icon, label, tone }: { icon: ReactNode; label: string; tone: string }) {
  return (
    <div
      className={`flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-center ring-1 transition-transform duration-200 hover:-translate-y-0.5 ${tone}`}
    >
      {icon}
      <span className="text-[10px] font-semibold leading-tight">{label}</span>
    </div>
  );
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
      <path d="M1 7h12v9H1zM13 10h4l3 3v3h-7z" />
      <circle cx="6" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
      <rect x="4" y="4" width="16" height="14" rx="3" />
      <path d="M8 21h8M12 18v3M9 10l2 2 4-4" />
    </svg>
  );
}

function ReturnsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
      <path d="M4 10a8 8 0 1 1 2.3 5.6" />
      <path d="M4 4v6h6" />
    </svg>
  );
}

function CashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-5 w-5" aria-hidden>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M5.5 9.5h.01M18.5 14.5h.01" />
    </svg>
  );
}

function ThumbIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3 w-3" aria-hidden>
      <path d="M6 9v8H3V9h3zm0 0l3-6a2 2 0 0 1 2 2v3h4.5a1.5 1.5 0 0 1 1.5 1.7l-.8 5A2 2 0 0 1 14.2 17H6" />
    </svg>
  );
}
