'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MediaImage } from '@/components/media/MediaImage';

export type ResolvedHeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  /** Already resolved via resolveMediaUrl on the server */
  imageSrc: string;
};

export type ResolvedSideDeal = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  imageSrc: string;
};

type HeroStoryGridProps = {
  slides: ResolvedHeroSlide[];
  sideDeals: ResolvedSideDeal[];
};

/**
 * Best Buy–style story grid: large featured promo + stacked secondary offers.
 * Image URLs are resolved on the server to keep the client bundle free of env reads.
 */
export function HeroStoryGrid({ slides, sideDeals }: HeroStoryGridProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const active = slides[activeIndex] ?? slides[0];
  const sideItems = sideDeals.slice(0, 2);

  return (
    <section aria-label="Featured promotions" className="bg-[var(--surface-muted)]">
      <div className="grid gap-3 pt-4 lg:grid-cols-[1.55fr_1fr] lg:gap-4 lg:pt-5">
        <article className="relative min-h-[300px] overflow-hidden rounded-lg bg-[var(--brand-blue)] text-white shadow-sm sm:min-h-[360px] lg:min-h-[400px]">
          <MediaImage
            key={active.id}
            src={active.imageSrc}
            alt=""
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-blue)] via-[var(--brand-blue)]/80 to-[var(--brand-blue)]/15" />
          <div className="relative z-10 flex h-full max-w-xl flex-col justify-end p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
              {active.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              {active.title}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/90 sm:text-base">{active.subtitle}</p>
            <div className="mt-6">
              <Link
                href={active.ctaHref}
                className="inline-flex items-center rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-accent-dark)]"
              >
                {active.ctaLabel}
              </Link>
            </div>
          </div>

          {slides.length > 1 ? (
            <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show promotion ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex ? 'w-6 bg-[var(--brand-accent)]' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          ) : null}
        </article>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
          {sideItems.map((deal) => (
            <Link
              key={deal.id}
              href={deal.href}
              className="group relative min-h-[170px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
            >
              <MediaImage
                src={deal.imageSrc}
                alt=""
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="inline-flex rounded bg-[var(--brand-accent)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                  {deal.badge}
                </span>
                <h2 className="mt-2 text-lg font-bold leading-tight text-white">{deal.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-white/85">{deal.subtitle}</p>
                <span className="mt-3 inline-flex text-sm font-semibold text-[var(--brand-accent)] group-hover:underline">
                  Shop now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
