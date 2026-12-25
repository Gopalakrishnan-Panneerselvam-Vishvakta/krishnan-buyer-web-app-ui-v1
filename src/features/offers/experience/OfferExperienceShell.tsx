import type { ReactNode } from 'react';
import { offerExperienceBaseClass } from './themes/tokens';

type OfferExperienceShellProps = {
  children: ReactNode;
  variant?: 'program' | 'l1Hub' | 'chapter';
  l1Code?: string;
  subsectionSlug?: string;
};

export function OfferExperienceShell({
  children,
  variant = 'l1Hub',
  l1Code,
  subsectionSlug,
}: OfferExperienceShellProps) {
  if (variant === 'program') {
    return (
      <main
        id="offer-experience-main"
        data-offer-experience-main="program"
        data-offer-program-hub="find-your-offers"
        className={`${offerExperienceBaseClass} ${offerExperienceBaseClass}--program`}
      >
        {children}
      </main>
    );
  }

  if (variant === 'chapter') {
    return (
      <main
        id="offer-experience-main"
        data-offer-experience-main="chapter"
        className={`${offerExperienceBaseClass} ${offerExperienceBaseClass}--chapter mx-auto w-full max-w-[1600px] space-y-10 px-4 py-8 sm:px-6 sm:py-10`}
        data-offer-l1-code={l1Code}
        data-offer-subsection-template={subsectionSlug}
      >
        {children}
      </main>
    );
  }

  return (
    <main
      id="offer-experience-main"
      data-offer-experience-main="l1-hub"
      className={`${offerExperienceBaseClass} ${offerExperienceBaseClass}--l1-hub mx-auto w-full max-w-[1600px] space-y-10 px-4 py-8 sm:px-6 sm:py-10`}
      data-offer-l1-hub={l1Code}
    >
      {children}
    </main>
  );
}
