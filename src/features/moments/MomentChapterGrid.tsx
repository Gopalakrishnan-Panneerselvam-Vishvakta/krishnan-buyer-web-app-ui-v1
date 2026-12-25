import Link from 'next/link';
import type { MomentChapterLinkView } from '@/lib/bff/catalogue/types';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';

type MomentChapterGridProps = {
  l1Code: string;
  chapters: MomentChapterLinkView[];
};

export function MomentChapterGrid({ l1Code, chapters }: MomentChapterGridProps) {
  const items = chapters.filter((chapter) => chapter.slug !== 'explore');
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="moment-chapters-heading" className="space-y-4">
      <div>
        <h2 id="moment-chapters-heading" className={ceTokens.sectionHeading}>
          Shop by chapter
        </h2>
        <p className={ceTokens.sectionSubtitle}>
          Pick the room, budget, or moment that matches where you are today.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((chapter) => (
          <li key={chapter.code}>
            <Link
              href={`/moments/${l1Code}/${chapter.slug}`}
              className={`${ceTokens.card} block p-4`}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-blue)]">
                {chapter.kind === 'need' ? 'Budget edit' : chapter.kind === 'category' ? 'Shop shelf' : 'Explore'}
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900">{chapter.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
