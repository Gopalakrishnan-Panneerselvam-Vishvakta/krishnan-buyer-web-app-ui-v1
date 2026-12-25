import './category-tokens.css';
import { trackCategoryFallbackUsage } from './analytics';
import { CategoryMerchFooter } from './CategoryMerchFooter';
import { CategoryPageHeader } from './CategoryPageHeader';
import { CategoryProductListView } from './CategoryProductListView';
import { CategorySectionRenderer } from './CategorySectionRenderer';
import { DepartmentLandingView } from './DepartmentLandingView';
import { GuidedCategoryView } from './GuidedCategoryView';
import { RecentlyViewedTracker } from './RecentlyViewedTracker';
import { preparePlpFooterSections } from './plp-footer-sections';
import type { CategoryPageResponse } from '@/lib/bff/catalogue/types';

type CategoryPageViewProps = {
  page: CategoryPageResponse;
};

export function CategoryPageView({ page }: CategoryPageViewProps) {
  trackCategoryFallbackUsage(page.category.path, page.fallback);

  const content = (() => {
    switch (page.template) {
      case 'department':
        return <DepartmentLandingView page={page} />;
      case 'guided':
        return <GuidedCategoryView page={page} />;
      case 'plp':
      default: {
        const footerSections = preparePlpFooterSections(
          page.sections,
          page.fallback,
          page.plpFooterSections,
        );
        const footerMeta = {
          usedFallbackIntro: page.fallback.usedFallbackIntro,
          usedFallbackSections: page.fallback.usedFallbackSections,
        };
        return (
          <CategoryProductListView
            page={page}
            headerSlot={<CategoryPageHeader breadcrumbs={page.breadcrumbs} />}
            footerSlot={
              footerSections.length > 0 ? (
                <CategoryMerchFooter>
                  <CategorySectionRenderer
                    sections={footerSections}
                    variant="plp-footer"
                    plpFooterMeta={footerMeta}
                  />
                </CategoryMerchFooter>
              ) : null
            }
          />
        );
      }
    }
  })();

  return (
    <div className="categoryExperience">
      <RecentlyViewedTracker
        category={{
          id: page.category.id,
          name: page.category.name,
          path: page.category.path,
          imageUrl:
            page.category.thumbnailUrl ||
            page.category.bannerUrl ||
            page.hero.mobileImageUrl ||
            page.hero.imageUrl,
        }}
      />
      {content}
    </div>
  );
}
