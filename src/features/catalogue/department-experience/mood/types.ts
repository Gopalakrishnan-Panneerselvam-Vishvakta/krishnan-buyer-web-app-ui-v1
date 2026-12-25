/** Category collection mood — from BFF `moodProfile` (CX15) or client fallback. */

export type CategoryMoodTone =
  | 'warm'
  | 'calm'
  | 'playful'
  | 'fresh'
  | 'rest'
  | 'glow'
  | 'curated'
  | 'active'
  | 'serene'
  | 'focus'
  | 'tech';

export type CategoryMoodProfile = {
  moodId: string;
  categoryCode: string;
  tone: CategoryMoodTone;
  headline: string;
};

export type CatxKind = 'department' | 'collection';

export type CategorySubsectionTile = {
  slug: string;
  name: string;
  kind: CatxKind;
  href: string;
};
