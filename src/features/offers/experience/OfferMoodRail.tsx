import type { ReactNode } from 'react';
import type { OfferMoodProfile } from './mood/types';
import { offerMoodToneCaption } from './mood/deriveOfferMood';
import type { OfferThemeTokens } from './themes/tokens';

type OfferMoodRailProps = {
  theme: OfferThemeTokens;
  mood: OfferMoodProfile;
  title: string;
  querySummary?: string;
  children: ReactNode;
};

export function OfferMoodRail({
  theme,
  mood,
  title,
  querySummary,
  children,
}: OfferMoodRailProps) {
  return (
    <section
      className="offer-mood-rail offer-mood-rail--premium"
      style={{ ['--offer-accent' as string]: theme.accent }}
      data-offer-mood-rail={mood.moodId}
      aria-labelledby={`offer-mood-rail-${mood.moodId}`}
    >
      <header className="offer-mood-rail__masthead">
        <p className="offer-mood-rail__tone">{offerMoodToneCaption(mood.tone)}</p>
        <h2 id={`offer-mood-rail-${mood.moodId}`} className="offer-mood-rail__headline">
          {title}
        </h2>
        {querySummary ? (
          <p className="mt-1 text-xs text-slate-600" data-offer-mood-query-summary="">
            {querySummary}
          </p>
        ) : null}
      </header>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}
