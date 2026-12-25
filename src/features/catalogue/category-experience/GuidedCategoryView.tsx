import { CategoryChildChips } from '@/features/catalogue/components/CategoryChildChips';
import { CategoryPageHeader } from './CategoryPageHeader';
import { CategoryProductListView } from './CategoryProductListView';
import { CategorySectionRenderer } from './CategorySectionRenderer';
import type { CategoryPageResponse } from '@/lib/bff/catalogue/types';

type GuidedCategoryViewProps = {
  page: CategoryPageResponse;
};

export function GuidedCategoryView({ page }: GuidedCategoryViewProps) {
  const { breadcrumbs, category, sections, children } = page;
  const editorialSections = sections.filter((s) => s.type !== 'productRail');
  const railSections = sections.filter((s) => s.type === 'productRail');

  return (
    <div className="space-y-[var(--ce-section-gap)]">
      <CategoryPageHeader breadcrumbs={breadcrumbs} />
      <CategoryChildChips items={children} />
      {railSections.length > 0 ? <CategorySectionRenderer sections={railSections} /> : null}
      <CategoryProductListView page={page} />
      {editorialSections.length > 0 ? <CategorySectionRenderer sections={editorialSections} /> : null}
    </div>
  );
}
