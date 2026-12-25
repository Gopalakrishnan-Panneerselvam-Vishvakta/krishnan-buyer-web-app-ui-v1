import './category-tokens.css';
import { CategoryChildChips } from '@/features/catalogue/components/CategoryChildChips';
import { CategoryDiscoveryAnalytics } from './CategoryDiscoveryAnalytics';
import { CategoryPageHeader } from './CategoryPageHeader';
import { CategoryDiscoveryShell } from './CategoryDiscoveryShell';
import { CategoryMerchFooter } from './CategoryMerchFooter';
import { CategorySectionRenderer } from './CategorySectionRenderer';
import { DepartmentLandingView } from './DepartmentLandingView';
import { RecentlyViewedTracker } from './RecentlyViewedTracker';
import { discoveryPageToCategoryPage } from './discovery-adapters';
import { preparePlpFooterSections } from './plp-footer-sections';
import type { CategoryQueryState } from './category-url';
import type { CategoryDiscoveryPageResponse } from '@/lib/bff/catalogue/category-discovery-types';

type CategoryDiscoveryViewProps = {
  page: CategoryDiscoveryPageResponse;
  queryState: CategoryQueryState;
};

export function CategoryDiscoveryView({ page, queryState }: CategoryDiscoveryViewProps) {
  const { context, merchandising, meta, organic, sections } = page;
  const legacy = discoveryPageToCategoryPage(page);

  const footerSections = preparePlpFooterSections(sections, meta.fallback, page.plpFooterSections);
  const footerMeta = {
    usedFallbackIntro: meta.fallback.usedFallbackIntro,
    usedFallbackSections: meta.fallback.usedFallbackSections,
  };

  const trackerImage =
    context.category.thumbnailUrl ||
    context.category.bannerUrl ||
    merchandising.hero.mobileImageUrl ||
    merchandising.hero.imageUrl;

  if (context.template === 'department') {
    return (
      <div className="categoryExperience">
        <RecentlyViewedTracker
          category={{
            id: context.category.id,
            name: context.category.name,
            path: context.category.path,
            imageUrl: trackerImage,
          }}
        />
        <DepartmentLandingView page={legacy} />
      </div>
    );
  }

  const railSections =
    context.template === 'guided' ? sections.filter((s) => s.type === 'productRail') : [];

  const topSlot = (
    <>
      <CategoryPageHeader breadcrumbs={context.breadcrumbs} />
      {organic.total > 0 ? <CategoryChildChips items={context.children} /> : null}
      {railSections.length > 0 ? <CategorySectionRenderer sections={railSections} /> : null}
    </>
  );

  const footerSlot =
    footerSections.length > 0 ? (
      <CategoryMerchFooter>
        <CategorySectionRenderer
          sections={footerSections}
          variant="plp-footer"
          plpFooterMeta={footerMeta}
        />
      </CategoryMerchFooter>
    ) : null;

  return (
    <div
      className="categoryExperience categoryExperience--discovery"
      data-merchandising-status={meta.merchandisingStatus}
      data-fallback-intro={meta.fallback.usedFallbackIntro ? '1' : '0'}
    >
      <RecentlyViewedTracker
        category={{
          id: context.category.id,
          name: context.category.name,
          path: context.category.path,
          imageUrl: trackerImage,
        }}
      />
      <CategoryDiscoveryAnalytics categoryPath={context.category.path} fallback={meta.fallback} />
      <CategoryDiscoveryShell
        page={page}
        queryState={queryState}
        topSlot={topSlot}
        footerSlot={footerSlot}
      />
    </div>
  );
}
