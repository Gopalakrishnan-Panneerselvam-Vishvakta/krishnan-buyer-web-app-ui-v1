import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { resolveMediaUrl } from '@/lib/assets';
import type { CategoryIndexDiscoverySectionView } from '@/lib/bff/catalogue/types';
import {
  departmentFallbackGradient,
  departmentMediaUrl,
  departmentMonogram,
} from './media-fallback';

type CollectionDiscoveryProps = {
  sections: CategoryIndexDiscoverySectionView[];
};

export function CollectionDiscovery({ sections }: CollectionDiscoveryProps) {
  if (sections.length === 0) return null;

  return (
    <div id="collections" className="scroll-mt-24 space-y-10">
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={`discovery-${section.id}`}>
          <h2 id={`discovery-${section.id}`} className={ceTokens.sectionHeading}>
            {section.title}
          </h2>
          {section.subtitle ? (
            <p className={ceTokens.sectionSubtitle}>{section.subtitle}</p>
          ) : null}
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {section.items.map((item) => {
              const raw = departmentMediaUrl(item.bannerUrl, item.thumbnailUrl);
              const src = raw ? resolveMediaUrl(raw) : '';
              return (
                <li key={item.id}>
                  <Link
                    href={item.path}
                    className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--brand-blue)]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] motion-reduce:hover:translate-y-0"
                  >
                    <div className="relative aspect-[4/3] bg-slate-100">
                      {src ? (
                        <MediaImage
                          src={src}
                          alt=""
                          fill
                          className="object-cover transition duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                      ) : (
                        <div
                          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${departmentFallbackGradient(item.code)}`}
                          aria-hidden
                        >
                          <span className="text-lg font-bold text-slate-800">
                            {departmentMonogram(item.name)}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="px-3 py-3 text-sm font-semibold text-slate-950 group-hover:text-[var(--brand-blue)]">
                      {item.name}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
