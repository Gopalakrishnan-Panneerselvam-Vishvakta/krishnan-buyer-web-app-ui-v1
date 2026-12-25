import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { layeredOfferBackground, offerSubsectionTileBgUrl } from './offerAssets';
import { offerMoodToneCaption } from './mood/deriveOfferMood';
import type { OfferMoodProfile } from './mood/types';
import { offerKindLabel } from './subsectionTone';
import type { OfferThemeTokens } from './themes/tokens';

type OfferChapterHeroProps = {
  theme: OfferThemeTokens;
  mood: OfferMoodProfile;
  eyebrow?: string;
  title: string;
  subtitle: string;
  kind: string;
  l1Code: string;
  subsectionSlug: string;
  l1Name: string;
  l1Href: string;
  imageUrl?: string;
};

const ART_VEIL = '135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%';

export function OfferChapterHero({
  theme,
  mood,
  eyebrow,
  title,
  subtitle,
  kind,
  l1Code,
  subsectionSlug,
  l1Name,
  l1Href,
  imageUrl,
}: OfferChapterHeroProps) {
  const resolvedImage = imageUrl ? resolveMediaUrl(imageUrl) : null;
  const artBg = offerSubsectionTileBgUrl(l1Code, subsectionSlug);

  return (
    <section
      aria-labelledby="offer-chapter-hero-heading"
      className="offer-chapter-hero offer-chapter-hero--premium"
      style={{
        ['--offer-accent' as string]: theme.accent,
        ['--offer-accent-soft' as string]: theme.accentSoft,
      }}
      data-offer-chapter-hero
      data-offer-chapter-mood-tone={mood.tone}
    >
      <div className="offer-chapter-hero__grid">
        <div className="offer-chapter-hero__copy">
          <div className="flex flex-wrap gap-2">
            <span className="offer-chapter-hero__chip offer-chapter-hero__chip--solid">
              {offerMoodToneCaption(mood.tone)}
            </span>
            <span className="offer-chapter-hero__chip offer-chapter-hero__chip--outline">
              {offerKindLabel(kind)}
            </span>
          </div>
          {eyebrow ? <p className="offer-chapter-hero__eyebrow mt-4">{eyebrow}</p> : null}
          <h1 id="offer-chapter-hero-heading" className="offer-chapter-hero__title mt-2">
            {title}
          </h1>
          {subtitle ? <p className="offer-chapter-hero__sub mt-3">{subtitle}</p> : null}
          <p className="mt-3 text-sm text-slate-600">
            {l1Name} · {theme.tagline}
          </p>
          <div className="mt-6">
            <Link href={l1Href} className="offer-chapter-hero__back inline-flex">
              ← Back to {l1Name}
            </Link>
          </div>
        </div>
        <div className="offer-chapter-hero__art" aria-hidden={!resolvedImage && !artBg}>
          {resolvedImage ? (
            <div className="relative h-full min-h-[180px] w-full">
              <MediaImage src={resolvedImage} alt="" fill className="object-cover" />
            </div>
          ) : (
            <div
              className={`offer-chapter-hero__art-bg h-full min-h-[180px] w-full bg-gradient-to-br bg-cover bg-center ${theme.heroGradient}`}
              style={{ backgroundImage: layeredOfferBackground(artBg, ART_VEIL) }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
