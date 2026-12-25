import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { ceTokens } from '../tokens';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';
import type { PromoTilesSection } from '@/lib/bff/catalogue/types';

type Props = { section: PromoTilesSection };

export function PromoTilesSectionView({ section }: Props) {
  if (section.items.length === 0) return null;

  return (
    <CategorySectionFrame sectionId={section.id}>
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {section.items.map((item) => (
          <li key={item.id}>
            <Link href={item.href} className={`${ceTokens.card} group flex h-full flex-col`}>
              <div className="relative aspect-[16/9] bg-slate-100">
                {item.imageUrl ? (
                  <MediaImage
                    src={item.imageUrl}
                    alt=""
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : null}
                {item.badge ? (
                  <span className="absolute left-3 top-3 rounded-md bg-[var(--brand-accent)] px-2 py-0.5 text-xs font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                {item.subtitle ? <p className="mt-1 text-sm text-slate-500">{item.subtitle}</p> : null}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </CategorySectionFrame>
  );
}
