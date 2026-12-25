import { ProductCard } from '@/features/catalogue/components/ProductCard';
import type { SearchProductHitView } from '@/lib/bff/search/types';
import { toPlpCard } from './product-hit';

type ProductHitGridProps = {
  items: SearchProductHitView[];
  emptyTitle: string;
  emptyDetail: string;
  gridClassName?: string;
};

export function ProductHitGrid({
  items,
  emptyTitle,
  emptyDetail,
  gridClassName,
}: ProductHitGridProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-16 text-center">
        <p className="text-base font-semibold text-slate-900">{emptyTitle}</p>
        <p className="mt-2 text-sm text-slate-600">{emptyDetail}</p>
      </div>
    );
  }

  return (
    <ul
      className={
        gridClassName ?? 'grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4'
      }
    >
      {items.map((item) => (
        <li key={item.id}>
          <ProductCard product={toPlpCard(item)} />
        </li>
      ))}
    </ul>
  );
}
