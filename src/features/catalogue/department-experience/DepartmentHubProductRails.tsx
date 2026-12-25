import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { BEDS_TONIGHTS_PICKS_RAILS } from './beds/bedsPremiumLock';
import { KITCHEN_CHEFS_PICKS_RAILS } from './kitchen/kitchenPremiumLock';
import { DECOR_FRESH_STYLING_RAILS } from './decor/decorPremiumLock';
import { LIGHTING_FIRST_LIGHT_RAILS } from './lighting/lightingPremiumLock';
import { LIVING_EVERYDAY_PICKS_RAILS } from './living/livingPremiumLock';
import { SPORTS_FRESH_FIELD_RAILS } from './sports/sportsPremiumLock';
import { APPLIANCES_QUIET_PICKS_RAILS } from './appliances/appliancesPremiumLock';
import { SPIRITUAL_BLESSINGS_RAILS } from './spiritual/spiritualPremiumLock';
import { ELECTRONICS_FRESH_SIGNAL_RAILS } from './electronics/electronicsPremiumLock';
import { FURNITURE_COMFORT_FORWARD_RAILS } from './furniture/furniturePremiumLock';
import { KIDS_WONDER_FORWARD_RAILS } from './kids/kidsPremiumLock';
import type { CategoryExperienceRailView } from '@/lib/bff/catalogue/types';

type DepartmentHubProductRailsProps = {
  l1Code: string;
  rails: CategoryExperienceRailView[];
  accent: string;
  /** Eyebrow label above each rail title (home-style). */
  eyebrow?: string;
  /** "See all" destination (defaults to the department explore link). */
  seeAllHref?: string;
  /** Feel-good beds hub — home white-card rail chrome (Phase 4). */
  feelGoodBeds?: boolean;
  /** Feel-good living hub — home white-card rail chrome (Phase 4). */
  feelGoodLiving?: boolean;
  /** Feel-good kitchen hub — home white-card rail chrome (Phase 4). */
  feelGoodKitchen?: boolean;
  /** Feel-good lighting hub — home white-card rail chrome (Phase 4). */
  feelGoodLighting?: boolean;
  /** Feel-good décor hub — home white-card rail chrome (Phase 4). */
  feelGoodDecor?: boolean;
  /** Feel-good sports hub — home white-card rail chrome (Phase 4). */
  feelGoodSports?: boolean;
  /** Feel-good appliances hub — home white-card rail chrome (Phase 4). */
  feelGoodAppliances?: boolean;
  /** Feel-good spiritual hub — home white-card rail chrome (Phase 4). */
  feelGoodSpiritual?: boolean;
  /** Feel-good electronics hub — home white-card rail chrome (Phase 4). */
  feelGoodElectronics?: boolean;
  /** Feel-good furniture hub — home white-card rail chrome (Phase 4). */
  feelGoodFurniture?: boolean;
  /** Feel-good kids hub — home white-card rail chrome (Phase 4). */
  feelGoodKids?: boolean;
};

/**
 * Live product rails on the department hub — home Trending/New Arrivals feel.
 * Renders `experiencePage.rails[].products` in horizontal carousels; rails with
 * no items are skipped, and the whole block is omitted when nothing is live.
 */
export function DepartmentHubProductRails({
  l1Code,
  rails,
  accent,
  eyebrow,
  seeAllHref,
  feelGoodBeds = false,
  feelGoodLiving = false,
  feelGoodKitchen = false,
  feelGoodLighting = false,
  feelGoodDecor = false,
  feelGoodSports = false,
  feelGoodAppliances = false,
  feelGoodSpiritual = false,
  feelGoodElectronics = false,
  feelGoodFurniture = false,
  feelGoodKids = false,
}: DepartmentHubProductRailsProps) {
  const liveRails = rails.filter((rail) => (rail.products.items?.length ?? 0) > 0);
  if (liveRails.length === 0) return null;

  const feelGoodHub =
    feelGoodBeds ||
    feelGoodLiving ||
    feelGoodKitchen ||
    feelGoodLighting ||
    feelGoodDecor ||
    feelGoodSports ||
    feelGoodAppliances ||
    feelGoodSpiritual ||
    feelGoodElectronics ||
    feelGoodFurniture ||
    feelGoodKids;
  const resolvedEyebrow =
    eyebrow ??
    (feelGoodLiving
      ? LIVING_EVERYDAY_PICKS_RAILS.eyebrow
      : feelGoodBeds
        ? BEDS_TONIGHTS_PICKS_RAILS.eyebrow
        : feelGoodKitchen
          ? KITCHEN_CHEFS_PICKS_RAILS.eyebrow
          : feelGoodLighting
            ? LIGHTING_FIRST_LIGHT_RAILS.eyebrow
            : feelGoodDecor
              ? DECOR_FRESH_STYLING_RAILS.eyebrow
              : feelGoodSports
                ? SPORTS_FRESH_FIELD_RAILS.eyebrow
                : feelGoodAppliances
                  ? APPLIANCES_QUIET_PICKS_RAILS.eyebrow
                  : feelGoodSpiritual
                    ? SPIRITUAL_BLESSINGS_RAILS.eyebrow
                    : feelGoodElectronics
                      ? ELECTRONICS_FRESH_SIGNAL_RAILS.eyebrow
                      : feelGoodFurniture
                        ? FURNITURE_COMFORT_FORWARD_RAILS.eyebrow
                        : feelGoodKids
                          ? KIDS_WONDER_FORWARD_RAILS.eyebrow
                          : 'Fresh from the catalogue');
  const seeAllLabel = feelGoodLiving
    ? LIVING_EVERYDAY_PICKS_RAILS.seeAllLabel
    : feelGoodBeds
      ? BEDS_TONIGHTS_PICKS_RAILS.seeAllLabel
      : feelGoodKitchen
        ? KITCHEN_CHEFS_PICKS_RAILS.seeAllLabel
        : feelGoodLighting
          ? LIGHTING_FIRST_LIGHT_RAILS.seeAllLabel
          : feelGoodDecor
            ? DECOR_FRESH_STYLING_RAILS.seeAllLabel
            : feelGoodSports
              ? SPORTS_FRESH_FIELD_RAILS.seeAllLabel
              : feelGoodAppliances
                ? APPLIANCES_QUIET_PICKS_RAILS.seeAllLabel
                : feelGoodSpiritual
                  ? SPIRITUAL_BLESSINGS_RAILS.seeAllLabel
                  : feelGoodElectronics
                    ? ELECTRONICS_FRESH_SIGNAL_RAILS.seeAllLabel
                    : feelGoodFurniture
                      ? FURNITURE_COMFORT_FORWARD_RAILS.seeAllLabel
                      : feelGoodKids
                        ? KIDS_WONDER_FORWARD_RAILS.seeAllLabel
                        : 'See all';

  const feelGoodRailsAttrs = feelGoodLiving
    ? {
        'data-living-feel-good-rails': true,
        'data-living-feel-good-section': 'everyday-picks-rails',
      }
    : feelGoodBeds
      ? {
          'data-beds-feel-good-rails': true,
          'data-beds-feel-good-section': 'tonights-picks-rails',
        }
      : feelGoodKitchen
        ? {
            'data-kitchen-feel-good-rails': true,
            'data-kitchen-feel-good-section': 'chefs-picks-rails',
          }
        : feelGoodLighting
          ? {
              'data-lighting-feel-good-rails': true,
              'data-lighting-feel-good-section': 'first-light-rails',
            }
          : feelGoodDecor
            ? {
                'data-decor-feel-good-rails': true,
                'data-decor-feel-good-section': 'fresh-styling-rails',
              }
            : feelGoodSports
              ? {
                  'data-sports-feel-good-rails': true,
                  'data-sports-feel-good-section': 'fresh-field-rails',
                }
              : feelGoodAppliances
                ? {
                    'data-appliances-feel-good-rails': true,
                    'data-appliances-feel-good-section': 'quiet-picks-rails',
                  }
                : feelGoodSpiritual
                  ? {
                      'data-spiritual-feel-good-rails': true,
                      'data-spiritual-feel-good-section': 'blessings-from-shelf-rails',
                    }
                  : feelGoodElectronics
                    ? {
                        'data-electronics-feel-good-rails': true,
                        'data-electronics-feel-good-section': 'fresh-from-signal-rails',
                      }
                    : feelGoodFurniture
                      ? {
                          'data-furniture-feel-good-rails': true,
                          'data-furniture-feel-good-section': 'comfort-forward-rails',
                        }
                      : feelGoodKids
                        ? {
                            'data-kids-feel-good-rails': true,
                            'data-kids-feel-good-section': 'wonder-forward-rails',
                          }
                        : {};

  return (
    <div
      className={`department-hub-rails space-y-3${feelGoodHub ? ' department-hub-rails--feel-good' : ''}`}
      data-department-hub-rails={l1Code}
      {...feelGoodRailsAttrs}
    >
      {liveRails.map((rail) => (
        <section
          key={rail.id}
          aria-labelledby={`department-hub-rail-${rail.id}`}
          className={`department-hub-rail${feelGoodHub ? ' department-hub-rail--feel-good' : ' rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 sm:p-5'}`}
          data-department-hub-rail={rail.id}
          style={{ ['--department-accent' as string]: accent }}
        >
          <div
            className={`mb-3 flex flex-wrap items-end justify-between gap-3${feelGoodHub ? ' department-hub-rail__header department-hub-rail__header--feel-good' : ''}`}
          >
            <div>
              <p
                className={`text-[length:var(--ce-eyebrow-size)] font-bold uppercase tracking-[0.16em]${feelGoodHub ? ' text-[var(--brand-accent)]' : ''}`}
                style={feelGoodHub ? undefined : { color: accent }}
              >
                {resolvedEyebrow}
              </p>
              <h2
                id={`department-hub-rail-${rail.id}`}
                className={
                  feelGoodHub
                    ? 'mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl'
                    : `mt-1 ${ceTokens.sectionHeading}`
                }
              >
                {rail.title}
              </h2>
              {rail.subtitle ? (
                <p className={`mt-1 text-sm text-slate-600${feelGoodHub ? '' : ''}`}>{rail.subtitle}</p>
              ) : null}
            </div>
            {seeAllHref ? (
              <Link
                href={seeAllHref}
                className={
                  feelGoodHub
                    ? 'department-hub-rail__cta inline-flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-link)] shadow-sm transition hover:border-[var(--brand-accent)] hover:bg-[var(--surface-muted)]'
                    : 'text-sm font-semibold text-[var(--brand-link)] hover:underline'
                }
              >
                {seeAllLabel}
              </Link>
            ) : null}
          </div>
          <ScrollCarousel
            ariaLabel={rail.title}
            className={feelGoodHub ? 'department-hub-rail__carousel department-hub-rail__carousel--feel-good' : undefined}
          >
            {rail.products.items.map((product) => (
              <div key={product.id} className="w-[190px] shrink-0 sm:w-[210px]">
                <ProductCard product={product} />
              </div>
            ))}
          </ScrollCarousel>
        </section>
      ))}
    </div>
  );
}
