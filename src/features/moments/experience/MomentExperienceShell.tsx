import type { ReactNode } from 'react';
import { momentExperienceBaseClass } from './themes/tokens';

type MomentExperienceShellProps = {
  children: ReactNode;
  /** Program hub uses full-bleed muted background like home */
  variant?: 'program' | 'page' | 'l1Hub' | 'chapter';
  /** Set on themed L1 hubs for smoke / analytics hooks */
  l1Code?: string;
  chapterSlug?: string;
};

export function MomentExperienceShell({
  children,
  variant = 'page',
  l1Code,
  chapterSlug,
}: MomentExperienceShellProps) {
  if (variant === 'program') {
    return (
      <main
        id="moment-experience-main"
        data-moment-experience-main="program"
        className={`${momentExperienceBaseClass} ${momentExperienceBaseClass}--program`}
      >
        {children}
      </main>
    );
  }

  if (variant === 'l1Hub') {
    return (
      <main
        id="moment-experience-main"
        data-moment-experience-main="l1-hub"
        className={`${momentExperienceBaseClass} ${momentExperienceBaseClass}--l1-hub mx-auto w-full max-w-[1600px] space-y-10 px-4 py-8 sm:px-6 sm:py-10`}
        data-moment-l1-hub={l1Code}
      >
        {children}
      </main>
    );
  }

  if (variant === 'chapter') {
    return (
      <main
        id="moment-experience-main"
        data-moment-experience-main="chapter"
        className={`${momentExperienceBaseClass} ${momentExperienceBaseClass}--chapter mx-auto w-full max-w-[1600px] space-y-10 px-4 py-8 sm:px-6 sm:py-10`}
        data-moment-l1-code={l1Code}
        data-moment-chapter-template={chapterSlug}
      >
        {children}
      </main>
    );
  }

  return (
    <main
      id="moment-experience-main"
      data-moment-experience-main="page"
      className={`${momentExperienceBaseClass} mx-auto w-full max-w-[1600px] space-y-10 px-4 py-8 sm:px-6 sm:py-10`}
    >
      {children}
    </main>
  );
}
