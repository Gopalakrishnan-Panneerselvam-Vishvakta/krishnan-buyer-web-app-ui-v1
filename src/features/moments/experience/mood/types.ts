/** Mood profile types — populated in Experience Phase 17–19. */

export type MoodTone =
  | 'warm'
  | 'calm'
  | 'festive'
  | 'active'
  | 'compact'
  | 'gift'
  | 'rest'
  | 'focus';

export type MoodProfile = {
  moodId: string;
  momentCode: string;
  tone: MoodTone;
  /** Display headline on chapter template */
  headline?: string;
};
