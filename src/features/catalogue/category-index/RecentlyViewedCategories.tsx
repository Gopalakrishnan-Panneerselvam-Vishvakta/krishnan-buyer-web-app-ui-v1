'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { departmentFallbackGradient, departmentMonogram } from './media-fallback';
import {
  parseRecentCategories,
  RECENT_CATEGORIES_STORAGE_KEY,
  type RecentCategory,
} from './recent-categories';

export function RecentlyViewedCategories() {
  const [categories, setCategories] = useState<RecentCategory[]>([]);

  useEffect(() => {
    try {
      setCategories(
        parseRecentCategories(window.localStorage.getItem(RECENT_CATEGORIES_STORAGE_KEY)),
      );
    } catch {
      setCategories([]);
    }
  }, []);

  if (categories.length === 0) return null;

  return (
    <section aria-labelledby="recent-categories-title" className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--index-accent,var(--brand-blue))]">
          Pick up where you left off
        </p>
        <h2
          id="recent-categories-title"
          className="mt-1 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          Recently viewed
        </h2>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => {
          const mediaSrc = category.imageUrl ? resolveMediaUrl(category.imageUrl) : '';
          return (
            <li key={category.path}>
              <Link
                href={category.path}
                className="group block h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/70 transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--index-accent,var(--brand-blue))]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent,var(--brand-blue))] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {mediaSrc ? (
                    <MediaImage
                      src={mediaSrc}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-cover transition duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <div
                      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${departmentFallbackGradient(category.id)}`}
                      aria-hidden
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-sm font-bold text-slate-900 shadow-sm">
                        {departmentMonogram(category.name)}
                      </span>
                    </div>
                  )}
                </div>
                <p className="line-clamp-2 px-3 py-3 text-sm font-semibold leading-snug text-slate-950 group-hover:text-[var(--index-accent,var(--brand-blue))]">
                  {category.name}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
