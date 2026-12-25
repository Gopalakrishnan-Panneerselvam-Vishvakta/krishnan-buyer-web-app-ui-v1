import { CategoryBreadcrumbs } from '@/features/catalogue/components/CategoryBreadcrumbs';
import type { PlpCategoryView } from '@/lib/bff/catalogue/types';

type CategoryPageHeaderProps = {
  breadcrumbs: PlpCategoryView[];
};

/** Category trail only — no page title, intro copy, or hero band. */
export function CategoryPageHeader({ breadcrumbs }: CategoryPageHeaderProps) {
  return <CategoryBreadcrumbs items={breadcrumbs} />;
}
