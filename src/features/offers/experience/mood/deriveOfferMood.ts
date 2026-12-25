import type { OfferMoodProfileView } from '@/lib/bff/catalogue/types';
import type { OfferKind, OfferMoodProfile, OfferMoodTone } from './types';
import type { OfferThemeTokens } from '../themes/tokens';

const OFFER_MOOD_TONES: readonly OfferMoodTone[] = [
  'warm',
  'calm',
  'value',
  'premium',
  'urgent',
  'fresh',
  'focus',
];

function toneForKind(kind: OfferKind): OfferMoodProfile['tone'] {
  if (kind === 'explore') return 'warm';
  if (kind === 'mechanic') return 'value';
  return 'calm';
}

function toneForL1(l1Code: string): OfferMoodProfile['tone'] {
  if (l1Code === 'member-offers') return 'premium';
  if (l1Code === 'clearance') return 'urgent';
  if (l1Code === 'new-on-eythal') return 'fresh';
  if (l1Code === 'todays-deals') return 'warm';
  if (l1Code === 'best-sellers') return 'focus';
  return 'calm';
}

export function moodProfileToMood(
  profile: OfferMoodProfileView,
  chapterName: string,
): OfferMoodProfile {
  const tone = OFFER_MOOD_TONES.includes(profile.tone as OfferMoodTone)
    ? (profile.tone as OfferMoodTone)
    : 'focus';

  return {
    moodId: profile.moodId,
    offerCode: profile.moodId,
    tone,
    headline: profile.railLabels?.primary ?? chapterName,
  };
}

export function applyMoodDesignToTheme<T extends OfferThemeTokens>(
  theme: T,
  profile?: OfferMoodProfileView,
): T {
  if (!profile?.design) return theme;
  return {
    ...theme,
    accent: profile.design.accent || theme.accent,
    accentSoft: profile.design.accentSoft || theme.accentSoft,
    heroGradient: profile.design.heroGradient || theme.heroGradient,
    iconGlyph: profile.design.tileIcon || theme.iconGlyph,
  };
}

/** @deprecated Use applyMoodDesignToTheme */
export function applyMoodAccentToTheme<T extends { accent: string; accentSoft: string }>(
  theme: T,
  mood?: { design?: { accent?: string; accentSoft?: string } },
): T {
  if (!mood?.design?.accent) return theme;
  return {
    ...theme,
    accent: mood.design.accent || theme.accent,
    accentSoft: mood.design.accentSoft || theme.accentSoft,
  };
}

export function offerMoodToneCaption(tone: OfferMoodTone): string {
  const labels: Record<OfferMoodTone, string> = {
    warm: 'Hot picks mood',
    calm: 'Steady savings mood',
    value: 'Value mood',
    premium: 'Member mood',
    urgent: 'Clearance mood',
    fresh: 'New arrivals mood',
    focus: 'Offer mood',
  };
  return labels[tone];
}

/** Fallback when BFF moodProfile is absent. */
export function deriveOfferMood(input: {
  l1Code: string;
  offerCode: string;
  slug: string;
  name: string;
  kind: OfferKind;
}): OfferMoodProfile {
  const tone = input.kind === 'explore' ? toneForL1(input.l1Code) : toneForKind(input.kind);
  return {
    moodId: input.offerCode,
    offerCode: input.offerCode,
    tone,
    headline: input.name,
  };
}
