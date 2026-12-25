import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';
import type { ProductRailSection } from '@/lib/bff/catalogue/types';

type Props = { section: ProductRailSection };

export function ProductRailSectionView({ section }: Props) {
  if (section.items.length === 0) return null;

  return (
    <CategorySectionFrame sectionId={section.id}>
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      <ScrollCarousel ariaLabel={section.title} className="mt-4">
        {section.items.map((product) => (
          <div key={product.id} className="w-44 shrink-0 sm:w-52">
            <ProductCard product={product} />
          </div>
        ))}
      </ScrollCarousel>
    </CategorySectionFrame>
  );
}
