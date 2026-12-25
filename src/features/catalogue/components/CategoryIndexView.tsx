import '@/features/catalogue/category-experience/category-tokens.css';
import { BestsellersAcrossDepartments } from '@/features/catalogue/category-index/BestsellersAcrossDepartments';
import { CategoryIndexExplorer } from '@/features/catalogue/category-index/CategoryIndexExplorer';
import { CollectionMarketplace } from '@/features/catalogue/category-index/CollectionMarketplace';
import type { BestsellersRows } from '@/features/catalogue/category-index/loadBestsellersRail';
import type { CategoryIndexResponse } from '@/lib/bff/catalogue/types';

type CategoryIndexViewProps = {
  index: CategoryIndexResponse;
  bestsellers?: BestsellersRows | null;
};

export function CategoryIndexView({ index, bestsellers }: CategoryIndexViewProps) {
  const { collections } = index;

  return (
    <div className="categoryExperience category-index space-y-6 sm:space-y-8">
      <CategoryIndexExplorer index={index} />
      <CollectionMarketplace collections={collections} />
      {bestsellers ? <BestsellersAcrossDepartments rows={bestsellers} /> : null}
    </div>
  );
}
