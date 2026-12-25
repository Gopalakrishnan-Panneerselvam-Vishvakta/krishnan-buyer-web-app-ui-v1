import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { resolveMediaUrl } from '@/lib/assets';
import { layeredBackground, momentL1HubHeroBgUrl } from './momentAssets';
import type { MomentL1ExperienceTheme } from './themes/l1ThemeTypes';

type MomentL1HeroProps = {
  theme: MomentL1ExperienceTheme;
  eyebrow?: string;
  title: string;
  subtitle: string;
  exploreHref: string;
  ctaLabel?: string;
  imageUrl?: string;
};

export function MomentL1Hero({
  theme,
  eyebrow,
  title,
  subtitle,
  exploreHref,
  ctaLabel = 'Start exploring',
  imageUrl,
}: MomentL1HeroProps) {
  const resolvedImage = imageUrl ? resolveMediaUrl(imageUrl) : null;
  const hubHeroBg = momentL1HubHeroBgUrl(theme.l1Code);
  const hubOverlay = `to bottom right, rgba(255,255,255,0.88) 0%, ${theme.accentSoft}99 100%`;

  return (
    <section
      aria-labelledby="moment-l1-hero-heading"
      className="moment-l1-hero relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50"
      data-moment-l1-hero={theme.l1Code}
      style={{
        backgroundImage: layeredBackground(hubHeroBg, hubOverlay),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative grid gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1fr_min(320px,38%)] lg:items-center">
        <div>
          {eyebrow ? <p className={ceTokens.eyebrow}>{eyebrow}</p> : null}
          <p className="mt-2 text-sm font-semibold" style={{ color: theme.accent }}>
            {theme.tagline}
          </p>
          <h1 id="moment-l1-hero-heading" className={`${ceTokens.pageTitle} mt-3 max-w-2xl`}>
            {title}
          </h1>
          {subtitle ? <p className={`${ceTokens.introText} mt-3 max-w-xl`}>{subtitle}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={exploreHref}
              className="inline-flex min-h-11 items-center rounded-md bg-[var(--brand-blue)] px-5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
            >
              {ctaLabel}
            </Link>
            <Link
              href="/moments"
              className="inline-flex min-h-11 items-center rounded-md border border-slate-200/90 bg-white/80 px-5 text-sm font-semibold text-slate-800 transition hover:bg-white"
            >
              All life themes
            </Link>
          </div>
        </div>
        <div
          className={`moment-l1-hero__visual flex min-h-[200px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${theme.cardGradient} shadow-inner ring-1 ring-slate-200/60`}
          aria-hidden={!resolvedImage}
        >
          {resolvedImage ? (
            <div className="relative aspect-[4/3] w-full">
              <MediaImage src={resolvedImage} alt="" fill className="object-cover" />
            </div>
          ) : (
            <span className="select-none text-7xl sm:text-8xl" role="img" aria-label="">
              {theme.iconGlyph}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
