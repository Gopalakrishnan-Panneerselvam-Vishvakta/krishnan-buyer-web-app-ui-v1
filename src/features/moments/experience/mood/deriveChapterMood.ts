import type { MoodProfile, MoodTone } from './types';
import type { MomentMoodProfileView } from '@/lib/bff/catalogue/types';

function toneForKind(kind: string): MoodTone {
  if (kind === 'need') return 'compact';
  if (kind === 'category') return 'calm';
  if (kind === 'explore') return 'warm';
  return 'focus';
}

export function moodProfileToMood(
  profile: MomentMoodProfileView,
  chapterName: string,
): MoodProfile {
  const tone = (['warm', 'calm', 'festive', 'active', 'compact', 'gift', 'rest', 'focus'] as const).includes(
    profile.tone as MoodTone,
  )
    ? (profile.tone as MoodTone)
    : 'focus';

  return {
    moodId: profile.moodId,
    momentCode: profile.moodId,
    tone,
    headline: chapterName,
  };
}

export function applyMoodDesignToTheme<T extends { accent: string; heroGradient: string; iconGlyph: string }>(
  theme: T,
  profile?: MomentMoodProfileView,
): T {
  if (!profile?.design) return theme;
  return {
    ...theme,
    accent: profile.design.accent || theme.accent,
    heroGradient: profile.design.heroGradient || theme.heroGradient,
    iconGlyph: profile.design.tileIcon || theme.iconGlyph,
  };
}

export function deriveChapterMood(context: {
  code: string;
  kind: string;
  l1Code: string;
  name: string;
}): MoodProfile {
  return {
    moodId: context.code,
    momentCode: context.code,
    tone: toneForKind(context.kind),
    headline: context.name,
  };
}

export function moodToneCaption(tone: MoodTone): string {
  const labels: Record<MoodTone, string> = {
    warm: 'Curated mood',
    calm: 'Shelf mood',
    festive: 'Celebration mood',
    active: 'Energy mood',
    compact: 'Smart budget mood',
    gift: 'Gift mood',
    rest: 'Rest mood',
    focus: 'Chapter mood',
  };
  return labels[tone];
}
