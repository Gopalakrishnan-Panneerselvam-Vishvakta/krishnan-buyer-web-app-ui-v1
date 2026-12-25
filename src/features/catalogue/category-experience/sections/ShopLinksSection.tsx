import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { ceTokens } from '../tokens';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';
import type { ShopByRoomSection, ShopByStyleSection } from '@/lib/bff/catalogue/types';

type Props = { section: ShopByRoomSection | ShopByStyleSection };

export function ShopLinksSectionView({ section }: Props) {
  if (section.items.length === 0) return null;

  return (
    <CategorySectionFrame sectionId={section.id}>
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      <div className="mt-4 flex flex-wrap gap-2">
        {section.items.map((item) => (
          <Link key={item.id} href={item.href} className={ceTokens.chip}>
            {item.imageUrl ? (
              <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-slate-100">
                <MediaImage src={item.imageUrl} alt="" fill className="object-cover" sizes="28px" />
              </span>
            ) : null}
            {item.label}
          </Link>
        ))}
      </div>
    </CategorySectionFrame>
  );
}
