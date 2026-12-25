import Link from 'next/link';
import { MediaImage } from '@/components/media/MediaImage';
import { resolveMediaUrl } from '@/lib/assets';
import { chapterKindLabel } from './chapterTone';
import { layeredBackground, momentChapterTileBgUrl } from './momentAssets';
import { moodToneCaption } from './mood/deriveChapterMood';
import type { MoodProfile } from './mood/types';
import type { MomentThemeTokens } from './themes/tokens';

type MomentChapterHeroProps = {
  theme: MomentThemeTokens;
  mood: MoodProfile;
  eyebrow?: string;
  title: string;
  subtitle: string;
  kind: string;
  l1Code: string;
  chapterSlug: string;
  l1Name: string;
  l1Href: string;
  imageUrl?: string;
};

/** Soft veil so the chapter line art reads as a panel, not a photo. */
const ART_VEIL = '135deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%';

export function MomentChapterHero({
  theme,
  mood,
  eyebrow,
  title,
  subtitle,
  kind,
  l1Code,
  chapterSlug,
  l1Name,
  l1Href,
  imageUrl,
}: MomentChapterHeroProps) {
  const resolvedImage = imageUrl ? resolveMediaUrl(imageUrl) : null;
  const artBg = momentChapterTileBgUrl(l1Code, chapterSlug);

  return (
    <section
      aria-labelledby="moment-chapter-hero-heading"
      className="moment-chapter-hero moment-chapter-hero--premium"
      style={{
        ['--moment-accent' as string]: theme.accent,
        ['--moment-accent-soft' as string]: theme.accentSoft,
      }}
    >
      <div className="moment-chapter-hero__grid">
        <div className="moment-chapter-hero__copy">
          <div className="flex flex-wrap items-center gap-2">
            <span className="moment-chapter-hero__chip moment-chapter-hero__chip--solid">
              {moodToneCaption(mood.tone)}
            </span>
            <span className="moment-chapter-hero__chip moment-chapter-hero__chip--outline">
              {chapterKindLabel(kind)}
            </span>
          </div>
          {eyebrow ? <p className="moment-chapter-hero__eyebrow mt-4">{eyebrow}</p> : null}
          <h1 id="moment-chapter-hero-heading" className="moment-chapter-hero__title mt-2">
            {title}
          </h1>
          {subtitle ? <p className="moment-chapter-hero__sub mt-3">{subtitle}</p> : null}
          <p className="moment-chapter-hero__meta mt-3">
            {l1Name} · {theme.tagline}
          </p>
          <div className="mt-6">
            <Link href={l1Href} className="moment-chapter-hero__back">
              ← All chapters in {l1Name}
            </Link>
          </div>
        </div>

        <div className="moment-chapter-hero__art" aria-hidden={!resolvedImage}>
          {resolvedImage ? (
            <div className="relative h-full min-h-[180px] w-full">
              <MediaImage src={resolvedImage} alt="" fill className="object-cover" />
            </div>
          ) : (
            <div
              className="moment-chapter-hero__art-bg"
              style={{ backgroundImage: layeredBackground(artBg, ART_VEIL) }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
