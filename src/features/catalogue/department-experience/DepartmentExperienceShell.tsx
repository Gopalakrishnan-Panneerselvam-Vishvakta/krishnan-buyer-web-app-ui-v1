import type { ReactNode } from 'react';
import { APPLIANCES_HUB_SECTION_STACK } from './appliances/appliancesPremiumLock';
import { ELECTRONICS_HUB_SECTION_STACK } from './electronics/electronicsPremiumLock';
import { FURNITURE_HUB_SECTION_STACK } from './furniture/furniturePremiumLock';
import { KIDS_HUB_SECTION_STACK } from './kids/kidsPremiumLock';
import { SPIRITUAL_HUB_SECTION_STACK } from './spiritual/spiritualPremiumLock';
import { BEDS_HUB_SECTION_STACK } from './beds/bedsPremiumLock';
import { KITCHEN_HUB_SECTION_STACK } from './kitchen/kitchenPremiumLock';
import { DECOR_HUB_SECTION_STACK } from './decor/decorPremiumLock';
import { LIGHTING_HUB_SECTION_STACK } from './lighting/lightingPremiumLock';
import { LIVING_HUB_SECTION_STACK } from './living/livingPremiumLock';
import { SPORTS_HUB_SECTION_STACK } from './sports/sportsPremiumLock';
import { departmentExperienceBaseClass } from './themes/tokens';
import type { PremiumHubLayout } from './themes/l1ThemeTypes';

export type FeelGoodHubKind =
  | 'beds'
  | 'living'
  | 'kitchen'
  | 'lighting'
  | 'decor'
  | 'sports'
  | 'appliances'
  | 'spiritual'
  | 'electronics'
  | 'furniture'
  | 'kids';

type DepartmentExperienceShellProps = {
  children: ReactNode;
  variant?: 'hub' | 'chapter';
  l1Code?: string;
  collectionSlug?: string;
  premiumChapter?: boolean;
  premiumHub?: boolean;
  premiumHubLayout?: PremiumHubLayout;
  /** Feel-good redesign version marker (beds / living hub Phase 1+). */
  feelGoodHubVersion?: string;
  feelGoodHubKind?: FeelGoodHubKind;
};

export function DepartmentExperienceShell({
  children,
  variant = 'hub',
  l1Code,
  collectionSlug,
  premiumChapter = false,
  premiumHub = false,
  premiumHubLayout,
  feelGoodHubVersion,
  feelGoodHubKind,
}: DepartmentExperienceShellProps) {
  const feelGoodFocusStack =
    feelGoodHubKind === 'beds'
      ? BEDS_HUB_SECTION_STACK.join(',')
      : feelGoodHubKind === 'living'
        ? LIVING_HUB_SECTION_STACK.join(',')
        : feelGoodHubKind === 'kitchen'
          ? KITCHEN_HUB_SECTION_STACK.join(',')
          : feelGoodHubKind === 'lighting'
            ? LIGHTING_HUB_SECTION_STACK.join(',')
            : feelGoodHubKind === 'decor'
              ? DECOR_HUB_SECTION_STACK.join(',')
              : feelGoodHubKind === 'sports'
                ? SPORTS_HUB_SECTION_STACK.join(',')
                : feelGoodHubKind === 'appliances'
                  ? APPLIANCES_HUB_SECTION_STACK.join(',')
                  : feelGoodHubKind === 'spiritual'
                    ? SPIRITUAL_HUB_SECTION_STACK.join(',')
                    : feelGoodHubKind === 'electronics'
                      ? ELECTRONICS_HUB_SECTION_STACK.join(',')
                      : feelGoodHubKind === 'furniture'
                        ? FURNITURE_HUB_SECTION_STACK.join(',')
                        : feelGoodHubKind === 'kids'
                          ? KIDS_HUB_SECTION_STACK.join(',')
                          : undefined;
  const premiumA11y = premiumChapter || premiumHub;
  if (variant === 'chapter') {
    return (
      <main
        id="department-experience-main"
        data-department-experience-main="chapter"
        className={`${departmentExperienceBaseClass} ${departmentExperienceBaseClass}--chapter mx-auto w-full max-w-[1600px] space-y-10 px-4 py-8 sm:px-6 sm:py-10`}
        data-department-l1-code={l1Code}
        data-l1={l1Code}
        data-department-collection-template={collectionSlug}
        {...(premiumChapter && l1Code ? { 'data-department-chapter-premium': l1Code } : {})}
        {...(premiumA11y && l1Code ? { 'data-department-premium-a11y': l1Code } : {})}
      >
        {children}
      </main>
    );
  }

  return (
    <main
      id="department-experience-main"
      data-department-experience-main="hub"
      className={`${departmentExperienceBaseClass} ${departmentExperienceBaseClass}--hub mx-auto -mt-3 w-full max-w-[1600px] space-y-1 px-4 pb-4 pt-1 sm:-mt-3 sm:space-y-1 sm:px-6 sm:pb-5 sm:pt-1`}
      data-department-hub={l1Code}
      data-l1={l1Code}
      {...(premiumHubLayout ? { 'data-department-hub-layout': premiumHubLayout } : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'beds'
        ? { 'data-beds-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'living'
        ? { 'data-living-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'kitchen'
        ? { 'data-kitchen-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'lighting'
        ? { 'data-lighting-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'decor'
        ? { 'data-decor-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'sports'
        ? { 'data-sports-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'appliances'
        ? { 'data-appliances-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'spiritual'
        ? { 'data-spiritual-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'electronics'
        ? { 'data-electronics-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'furniture'
        ? { 'data-furniture-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'kids'
        ? { 'data-kids-feel-good-hub': feelGoodHubVersion }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'beds'
        ? { 'data-beds-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'living'
        ? { 'data-living-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'kitchen'
        ? { 'data-kitchen-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'lighting'
        ? { 'data-lighting-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'decor'
        ? { 'data-decor-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'sports'
        ? { 'data-sports-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'appliances'
        ? { 'data-appliances-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'spiritual'
        ? { 'data-spiritual-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'electronics'
        ? { 'data-electronics-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'furniture'
        ? { 'data-furniture-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodFocusStack && feelGoodHubKind === 'kids'
        ? { 'data-kids-feel-good-focus-stack': feelGoodFocusStack }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'decor'
        ? { 'data-decor-feel-good-mosaic-skip': '1' }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'sports'
        ? { 'data-sports-feel-good-mosaic-skip': '1' }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'appliances'
        ? { 'data-appliances-feel-good-mosaic-skip': '1' }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'spiritual'
        ? { 'data-spiritual-feel-good-mosaic-skip': '1' }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'electronics'
        ? { 'data-electronics-feel-good-mosaic-skip': '1' }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'furniture'
        ? { 'data-furniture-feel-good-mosaic-skip': '1' }
        : {})}
      {...(feelGoodHubVersion && feelGoodHubKind === 'kids'
        ? { 'data-kids-feel-good-mosaic-skip': '1' }
        : {})}
      {...(premiumA11y && l1Code ? { 'data-department-premium-a11y': l1Code } : {})}
    >
      {children}
    </main>
  );
}
