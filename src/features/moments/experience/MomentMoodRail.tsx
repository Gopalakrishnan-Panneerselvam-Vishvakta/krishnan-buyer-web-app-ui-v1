import { MomentProductRail } from '@/features/moments/MomentProductRail';
import type { MomentPageRailView } from '@/lib/bff/catalogue/types';
import { moodToneCaption } from './mood/deriveChapterMood';
import type { MoodProfile } from './mood/types';
import type { MomentThemeTokens } from './themes/tokens';

type MomentMoodRailProps = {
  rail: MomentPageRailView;
  theme: MomentThemeTokens;
  mood: MoodProfile;
};

/** Primary chapter rail with mood-aware masthead (Phase 16+). */
export function MomentMoodRail({ rail, theme, mood }: MomentMoodRailProps) {
  return (
    <div
      className="moment-mood-rail moment-mood-rail--premium"
      data-moment-mood-rail={mood.moodId}
      style={{ ['--moment-accent' as string]: theme.accent }}
    >
      <div className="moment-mood-rail__masthead">
        <span className="moment-mood-rail__tone">{moodToneCaption(mood.tone)}</span>
        {mood.headline ? <p className="moment-mood-rail__headline">{mood.headline}</p> : null}
      </div>
      <div className="px-4 py-6 sm:px-6">
        <MomentProductRail rail={rail} />
      </div>
    </div>
  );
}
