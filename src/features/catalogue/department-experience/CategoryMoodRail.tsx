import type { ReactNode } from 'react';
import type { CategoryMoodProfile } from './mood/types';
import { categoryMoodToneCaption } from './mood/deriveCategoryMood';
import type { DepartmentThemeTokens } from './themes/tokens';

type CategoryMoodRailProps = {
  theme: DepartmentThemeTokens;
  mood: CategoryMoodProfile;
  title: string;
  querySummary?: string;
  children: ReactNode;
  premium?: boolean;
};

export function CategoryMoodRail({
  theme,
  mood,
  title,
  querySummary,
  children,
  premium = false,
}: CategoryMoodRailProps) {
  return (
    <section
      className={`department-mood-rail department-mood-rail--premium${premium ? ' department-mood-rail--premium-chapter' : ''}`}
      style={{ ['--department-accent' as string]: theme.accent }}
      data-department-mood-rail={mood.moodId}
      aria-labelledby={`department-mood-rail-${mood.moodId}`}
    >
      <header className="department-mood-rail__masthead">
        <p className="department-mood-rail__tone">{categoryMoodToneCaption(mood.tone)}</p>
        <h2 id={`department-mood-rail-${mood.moodId}`} className="department-mood-rail__headline">
          {title}
        </h2>
        {querySummary ? (
          <p className="mt-1 text-xs text-slate-600" data-department-mood-query-summary="">
            {querySummary}
          </p>
        ) : null}
      </header>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}
