import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { ceTokens } from '../tokens';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';
import type { CategoryGridSection } from '@/lib/bff/catalogue/types';

type Props = { section: CategoryGridSection };

export function CategoryGridSectionView({ section }: Props) {
  if (section.items.length === 0) return null;

  return (
    <CategorySectionFrame sectionId={section.id}>
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {section.items.map((item) => (
          <li key={item.id}>
            <Link href={item.path} className={`${ceTokens.card} block`}>
              <div className={ceTokens.cardMedia}>
                {item.thumbnailUrl ? (
                  <MediaImage src={item.thumbnailUrl} alt="" fill className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm font-semibold text-slate-400">
                    {item.name.slice(0, 1)}
                  </div>
                )}
              </div>
              <p className="px-3 py-2.5 text-sm font-semibold text-slate-900">{item.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </CategorySectionFrame>
  );
}
