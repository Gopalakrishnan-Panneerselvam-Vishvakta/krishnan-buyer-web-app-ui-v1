import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { ceTokens } from '../tokens';
import { useCategorySectionVariant } from '../category-section-variant';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';
import type { RelatedCategoriesSection } from '@/lib/bff/catalogue/types';

type Props = { section: RelatedCategoriesSection };

export function RelatedCategoriesSectionView({ section }: Props) {
  const variant = useCategorySectionVariant();
  if (section.items.length === 0) return null;

  const isFooter = variant === 'plp-footer';

  return (
    <CategorySectionFrame sectionId={section.id}>
      <CategorySectionHeader
        sectionId={section.id}
        title={section.title}
        subtitle={isFooter ? undefined : section.subtitle}
      />
      {isFooter && section.subtitle ? (
        <p className="category-section-header__subtitle mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
          {section.subtitle}
        </p>
      ) : null}
      <ul
        className={
          isFooter
            ? 'category-related-rail mt-4 flex gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible'
            : 'mt-4 flex flex-wrap gap-2'
        }
      >
        {section.items.map((item) => (
          <li key={item.id} className={isFooter ? 'shrink-0 sm:shrink' : undefined}>
            <Link
              href={item.path}
              className={
                isFooter
                  ? 'category-related-chip inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white py-2 pl-2 pr-4 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]'
                  : ceTokens.chip
              }
            >
              {item.thumbnailUrl ? (
                <span
                  className={
                    isFooter
                      ? 'relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-100'
                      : 'relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-slate-100'
                  }
                >
                  <MediaImage
                    src={item.thumbnailUrl}
                    alt=""
                    fill
                    className="object-cover"
                    sizes={isFooter ? '48px' : '28px'}
                  />
                </span>
              ) : null}
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </CategorySectionFrame>
  );
}
