import { CategoryPageView } from '@/features/catalogue/category-experience/CategoryPageView';
import type { CategoryPageResponse } from '@/lib/bff/catalogue/types';

type CategoryPlpViewProps = {
  page: CategoryPageResponse;
};

/** @deprecated Prefer CategoryPageView directly. Thin wrapper for legacy imports. */
export function CategoryPlpView({ page }: CategoryPlpViewProps) {
  return <CategoryPageView page={page} />;
}
