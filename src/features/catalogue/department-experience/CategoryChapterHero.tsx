import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { collectionTileBgUrl, layeredDepartmentBackground } from './departmentAssets';
import { categoryMoodToneCaption } from './mood/deriveCategoryMood';
import type { CategoryMoodProfile } from './mood/types';
import { collectionKindLabel } from './collectionTone';
import type { DepartmentThemeTokens } from './themes/tokens';

type CategoryChapterHeroProps = {
  theme: DepartmentThemeTokens;
  mood: CategoryMoodProfile;
  eyebrow?: string;
  title: string;
  subtitle: string;
  kind: string;
  l1Code: string;
  collectionSlug: string;
  l1Name: string;
  l1Href: string;
  imageUrl?: string;
  premium?: boolean;
  feelingLine?: string;
  plpHref?: string;
  shopHref?: string;
  shopCtaLabel?: string;
  hasL3Browse?: boolean;
};

const ART_VEIL = '135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%';
const PREMIUM_ART_VEIL = '160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 48%';

export function CategoryChapterHero({
  theme,
  mood,
  eyebrow,
  title,
  subtitle,
  kind,
  l1Code,
  collectionSlug,
  l1Name,
  l1Href,
  imageUrl,
  premium = false,
  feelingLine,
  plpHref,
  shopHref,
  shopCtaLabel = 'Shop this collection',
  hasL3Browse = false,
}: CategoryChapterHeroProps) {
  const resolvedImage = imageUrl ? resolveMediaUrl(imageUrl) : null;
  const artBg = collectionTileBgUrl(l1Code, collectionSlug);
  const veil = premium ? PREMIUM_ART_VEIL : ART_VEIL;

  return (
    <section
      aria-labelledby="category-chapter-hero-heading"
      className={`department-chapter-hero department-chapter-hero--premium${premium ? ' department-chapter-hero--premium-chapter' : ''}`}
      style={{
        ['--department-accent' as string]: theme.accent,
        ['--department-accent-soft' as string]: theme.accentSoft,
      }}
      data-department-chapter-hero
      {...(premium ? { 'data-department-chapter-hero-premium': l1Code } : {})}
      data-department-chapter-mood-tone={mood.tone}
    >
      <div className="department-chapter-hero__grid">
        <div className="department-chapter-hero__copy">
          <div className="flex flex-wrap gap-2">
            <span className="department-chapter-hero__chip department-chapter-hero__chip--solid">
              {categoryMoodToneCaption(mood.tone)}
            </span>
            <span className="department-chapter-hero__chip department-chapter-hero__chip--outline">
              {collectionKindLabel(kind)}
            </span>
          </div>
          {eyebrow ? <p className="department-chapter-hero__eyebrow mt-4">{eyebrow}</p> : null}
          <h1 id="category-chapter-hero-heading" className="department-chapter-hero__title mt-2">
            {title}
          </h1>
          {subtitle ? <p className="department-chapter-hero__sub mt-3">{subtitle}</p> : null}
          {feelingLine ? (
            <p className="department-chapter-hero__feeling mt-3 text-sm font-medium text-slate-600">{feelingLine}</p>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              {l1Name} · {theme.tagline}
            </p>
          )}
          <div className="department-chapter-hero__actions mt-6 flex flex-wrap gap-3">
            {premium && shopHref ? (
              <>
                <Link
                  href={shopHref}
                  className="department-chapter-hero__cta-primary inline-flex min-h-11 items-center rounded-md px-5 text-sm font-bold text-white transition hover:opacity-95"
                  style={{ backgroundColor: theme.accent }}
                  data-department-chapter-shop-cta
                  {...(shopHref !== plpHref ? { 'data-department-chapter-l3-cta': '' } : {})}
                >
                  {shopCtaLabel}
                </Link>
                {plpHref && shopHref !== plpHref ? (
                  <Link
                    href={plpHref}
                    className="department-chapter-hero__cta-secondary inline-flex min-h-11 items-center rounded-md border border-slate-200/90 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                    data-department-plp-link
                  >
                    All with filters
                  </Link>
                ) : null}
                {hasL3Browse ? (
                  <Link
                    href="#department-l3-chips"
                    className="department-chapter-hero__cta-secondary inline-flex min-h-11 items-center rounded-md border border-slate-200/90 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                    data-department-chapter-browse-l3
                  >
                    Browse subcategories
                  </Link>
                ) : null}
                <Link href={l1Href} className="department-chapter-hero__back inline-flex">
                  ← {l1Name}
                </Link>
              </>
            ) : premium && plpHref ? (
              <>
                <Link
                  href={plpHref}
                  className="department-chapter-hero__cta-primary inline-flex min-h-11 items-center rounded-md px-5 text-sm font-bold text-white transition hover:opacity-95"
                  style={{ backgroundColor: theme.accent }}
                  data-department-chapter-shop-cta
                >
                  Shop this collection
                </Link>
                {hasL3Browse ? (
                  <Link
                    href="#department-l3-chips"
                    className="department-chapter-hero__cta-secondary inline-flex min-h-11 items-center rounded-md border border-slate-200/90 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                    data-department-chapter-browse-l3
                  >
                    Browse subcategories
                  </Link>
                ) : null}
                <Link href={l1Href} className="department-chapter-hero__back inline-flex">
                  ← {l1Name}
                </Link>
              </>
            ) : (
              <Link href={l1Href} className="department-chapter-hero__back inline-flex">
                ← Back to {l1Name}
              </Link>
            )}
          </div>
        </div>
        <div className="department-chapter-hero__art" aria-hidden={!resolvedImage && !artBg}>
          {resolvedImage ? (
            <div className="relative h-full min-h-[180px] w-full">
              <MediaImage src={resolvedImage} alt="" fill className="object-cover" />
            </div>
          ) : premium ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={artBg}
              alt=""
              loading="lazy"
              decoding="async"
              className="department-chapter-hero__art-img h-full min-h-[180px] w-full object-cover"
            />
          ) : (
            <div
              className={`department-chapter-hero__art-bg h-full min-h-[180px] w-full bg-gradient-to-br bg-cover bg-center ${theme.heroGradient}`}
              style={{ backgroundImage: layeredDepartmentBackground(artBg, veil) }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
