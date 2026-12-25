import Image from 'next/image';
import Link from 'next/link';
import { resolveMediaUrl } from '@/lib/assets';
import type { PlpCategoryView } from '@/lib/bff/catalogue/types';

type CategoryChildChipsProps = {
  items: PlpCategoryView[];
};

export function CategoryChildChips({ items }: CategoryChildChipsProps) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((child) => {
        const thumb = child.thumbnailUrl ? resolveMediaUrl(child.thumbnailUrl) : '';
        return (
          <Link
            key={child.id}
            href={child.path}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
          >
            {thumb ? (
              <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-slate-100">
                <Image src={thumb} alt="" fill className="object-cover" sizes="28px" />
              </span>
            ) : null}
            {child.name}
          </Link>
        );
      })}
    </div>
  );
}
