/** Offer subsection mood — from BFF `moodProfile` or client fallback. */

export type OfferMoodTone =
  | 'warm'
  | 'calm'
  | 'value'
  | 'premium'
  | 'urgent'
  | 'fresh'
  | 'focus';

export type OfferMoodProfile = {
  moodId: string;
  offerCode: string;
  tone: OfferMoodTone;
  headline: string;
};

export type OfferKind = 'explore' | 'category' | 'mechanic';

export type OfferSubsectionTile = {
  slug: string;
  name: string;
  kind: OfferKind;
  href: string;
};
