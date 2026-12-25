import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { resolveMediaUrl } from '@/lib/assets';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { getCategoryPlp } from '@/lib/bff/catalogue/client';
import { searchProducts } from '@/lib/bff/search/client';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { bedsFeelGoodHubEnabled } from './beds/bedsPremiumLock';
import {
  decorFeelGoodHubEnabled,
  DECOR_SIGNATURE_RAIL_LOCK,
} from './decor/decorPremiumLock';
import {
  kitchenFeelGoodHubEnabled,
  KITCHEN_SIGNATURE_RAIL_LOCK,
} from './kitchen/kitchenPremiumLock';
import {
  lightingFeelGoodHubEnabled,
  LIGHTING_SIGNATURE_RAIL_LOCK,
} from './lighting/lightingPremiumLock';
import { livingFeelGoodHubEnabled, LIVING_SIGNATURE_RAIL_LOCK } from './living/livingPremiumLock';
import {
  sportsFeelGoodHubEnabled,
  SPORTS_SIGNATURE_RAIL_LOCK,
} from './sports/sportsPremiumLock';
import {
  appliancesFeelGoodHubEnabled,
  APPLIANCES_SIGNATURE_RAIL_LOCK,
} from './appliances/appliancesPremiumLock';
import {
  spiritualFeelGoodHubEnabled,
  SPIRITUAL_SIGNATURE_RAIL_LOCK,
} from './spiritual/spiritualPremiumLock';
import {
  electronicsFeelGoodHubEnabled,
  ELECTRONICS_SIGNATURE_RAIL_LOCK,
} from './electronics/electronicsPremiumLock';
import {
  furnitureFeelGoodHubEnabled,
  FURNITURE_SIGNATURE_RAIL_LOCK,
} from './furniture/furniturePremiumLock';
import {
  kidsFeelGoodHubEnabled,
  KIDS_SIGNATURE_RAIL_LOCK,
} from './kids/kidsPremiumLock';
import { hubLayoutConfig } from './hubLayoutConfig';
import type { DepartmentL1ExperienceTheme } from './themes/l1ThemeTypes';
import type { PremiumHubLayout } from './themes/l1ThemeTypes';

type DepartmentSignatureRailProps = {
  theme: DepartmentL1ExperienceTheme;
};

/** ES search hits are lean — pad missing merchandising fields so the shared card degrades cleanly. */
function searchHitToCard(hit: {
  id: string;
  slug: string;
  title: string;
  brand: string;
  thumbnailUrl: string;
  priceLabel: string | null;
  href: string;
  ratingAverage: number | null;
  ratingCount: number;
}): PlpProductCardView {
  return {
    id: hit.id,
    slug: hit.slug,
    title: hit.title,
    brand: hit.brand,
    thumbnailUrl: resolveMediaUrl(hit.thumbnailUrl),
    priceLabel: hit.priceLabel,
    href: hit.href,
    ratingAverage: hit.ratingAverage,
    ratingCount: hit.ratingCount,
    mrpLabel: '',
    discountLabel: '',
    dealBadge: '',
    badge: '',
    getItByLabel: '',
    shippingLabel: '',
  };
}

export async function DepartmentSignatureRail({ theme }: DepartmentSignatureRailProps) {
  const feelGoodBeds = bedsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodLiving = livingFeelGoodHubEnabled(theme.l1Code);
  const feelGoodKitchen = kitchenFeelGoodHubEnabled(theme.l1Code);
  const feelGoodLighting = lightingFeelGoodHubEnabled(theme.l1Code);
  const feelGoodDecor = decorFeelGoodHubEnabled(theme.l1Code);
  const feelGoodSports = sportsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodAppliances = appliancesFeelGoodHubEnabled(theme.l1Code);
  const feelGoodSpiritual = spiritualFeelGoodHubEnabled(theme.l1Code);
  const feelGoodElectronics = electronicsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodFurniture = furnitureFeelGoodHubEnabled(theme.l1Code);
  const feelGoodKids = kidsFeelGoodHubEnabled(theme.l1Code);
  const feelGoodHub =
    feelGoodBeds || feelGoodLiving || feelGoodKitchen || feelGoodLighting || feelGoodDecor || feelGoodSports || feelGoodAppliances || feelGoodSpiritual || feelGoodElectronics || feelGoodFurniture || feelGoodKids;
  const mood = feelGoodLiving
    ? {
        ...theme.signatureMood,
        label: LIVING_SIGNATURE_RAIL_LOCK.label,
        title: LIVING_SIGNATURE_RAIL_LOCK.title,
        blurb: LIVING_SIGNATURE_RAIL_LOCK.blurb,
        query: LIVING_SIGNATURE_RAIL_LOCK.query,
        ctaLabel: LIVING_SIGNATURE_RAIL_LOCK.ctaLabel,
      }
    : feelGoodKitchen
      ? {
          ...theme.signatureMood,
          label: KITCHEN_SIGNATURE_RAIL_LOCK.label,
          title: KITCHEN_SIGNATURE_RAIL_LOCK.title,
          blurb: KITCHEN_SIGNATURE_RAIL_LOCK.blurb,
          query: KITCHEN_SIGNATURE_RAIL_LOCK.query,
          ctaLabel: KITCHEN_SIGNATURE_RAIL_LOCK.ctaLabel,
        }
      : feelGoodLighting
        ? {
            ...theme.signatureMood,
            label: LIGHTING_SIGNATURE_RAIL_LOCK.label,
            title: LIGHTING_SIGNATURE_RAIL_LOCK.title,
            blurb: LIGHTING_SIGNATURE_RAIL_LOCK.blurb,
            query: LIGHTING_SIGNATURE_RAIL_LOCK.query,
            ctaLabel: LIGHTING_SIGNATURE_RAIL_LOCK.ctaLabel,
          }
        : feelGoodDecor
          ? {
              ...theme.signatureMood,
              label: DECOR_SIGNATURE_RAIL_LOCK.label,
              title: DECOR_SIGNATURE_RAIL_LOCK.title,
              blurb: DECOR_SIGNATURE_RAIL_LOCK.blurb,
              query: DECOR_SIGNATURE_RAIL_LOCK.query,
              ctaLabel: DECOR_SIGNATURE_RAIL_LOCK.ctaLabel,
            }
          : feelGoodSports
            ? {
                ...theme.signatureMood,
                label: SPORTS_SIGNATURE_RAIL_LOCK.label,
                title: SPORTS_SIGNATURE_RAIL_LOCK.title,
                blurb: SPORTS_SIGNATURE_RAIL_LOCK.blurb,
                query: SPORTS_SIGNATURE_RAIL_LOCK.query,
                ctaLabel: SPORTS_SIGNATURE_RAIL_LOCK.ctaLabel,
              }
            : feelGoodAppliances
              ? {
                  ...theme.signatureMood,
                  label: APPLIANCES_SIGNATURE_RAIL_LOCK.label,
                  title: APPLIANCES_SIGNATURE_RAIL_LOCK.title,
                  blurb: APPLIANCES_SIGNATURE_RAIL_LOCK.blurb,
                  query: APPLIANCES_SIGNATURE_RAIL_LOCK.query,
                  ctaLabel: APPLIANCES_SIGNATURE_RAIL_LOCK.ctaLabel,
                }
              : feelGoodSpiritual
                ? {
                    ...theme.signatureMood,
                    label: SPIRITUAL_SIGNATURE_RAIL_LOCK.label,
                    title: SPIRITUAL_SIGNATURE_RAIL_LOCK.title,
                    blurb: SPIRITUAL_SIGNATURE_RAIL_LOCK.blurb,
                    query: SPIRITUAL_SIGNATURE_RAIL_LOCK.query,
                    ctaLabel: SPIRITUAL_SIGNATURE_RAIL_LOCK.ctaLabel,
                  }
                : feelGoodElectronics
                  ? {
                      ...theme.signatureMood,
                      label: ELECTRONICS_SIGNATURE_RAIL_LOCK.label,
                      title: ELECTRONICS_SIGNATURE_RAIL_LOCK.title,
                      blurb: ELECTRONICS_SIGNATURE_RAIL_LOCK.blurb,
                      query: ELECTRONICS_SIGNATURE_RAIL_LOCK.query,
                      ctaLabel: ELECTRONICS_SIGNATURE_RAIL_LOCK.ctaLabel,
                    }
                  : feelGoodFurniture
                    ? {
                        ...theme.signatureMood,
                        label: FURNITURE_SIGNATURE_RAIL_LOCK.label,
                        title: FURNITURE_SIGNATURE_RAIL_LOCK.title,
                        blurb: FURNITURE_SIGNATURE_RAIL_LOCK.blurb,
                        query: FURNITURE_SIGNATURE_RAIL_LOCK.query,
                        ctaLabel: FURNITURE_SIGNATURE_RAIL_LOCK.ctaLabel,
                      }
                    : feelGoodKids
                      ? {
                          ...theme.signatureMood,
                          label: KIDS_SIGNATURE_RAIL_LOCK.label,
                          title: KIDS_SIGNATURE_RAIL_LOCK.title,
                          blurb: KIDS_SIGNATURE_RAIL_LOCK.blurb,
                          query: KIDS_SIGNATURE_RAIL_LOCK.query,
                          ctaLabel: KIDS_SIGNATURE_RAIL_LOCK.ctaLabel,
                        }
                      : theme.signatureMood;
  let items: PlpProductCardView[] = [];

  // Prefer full-detail PLP cards (price, rating, deal, MRP, delivery) so the
  // signature rail matches the live catalogue rails. Fall back to lean ES
  // search only if the PLP source is unavailable.
  const plpPath = mood.collectionSlug
    ? `/categories/${theme.l1Code}/${mood.collectionSlug}`
    : `/categories/${theme.l1Code}`;
  try {
    const plp = await getCategoryPlp({ path: plpPath, page: 1, pageSize: 5 });
    items = plp.products.items.slice(0, 5);
  } catch {
    items = [];
  }

  if (items.length === 0) {
    try {
      const response = await searchProducts({ q: mood.query, page: 1, pageSize: 5 });
      items = response.items.slice(0, 5).map(searchHitToCard);
    } catch {
      items = [];
    }
  }

  if (items.length === 0) return null;

  const premium = theme.premiumHub === true;
  const layout: PremiumHubLayout = premium ? theme.premiumHubLayout ?? 'editorial' : 'editorial';
  const config = hubLayoutConfig(layout).rail;

  const feelGoodSignatureAttrs = feelGoodLiving
    ? {
        'data-living-feel-good-signature-rail': true,
        'data-living-feel-good-section': 'signature-spa-rail',
      }
    : feelGoodBeds
      ? {
          'data-beds-feel-good-signature-rail': true,
          'data-beds-feel-good-section': 'signature-sleep-rail',
        }
      : feelGoodKitchen
        ? {
            'data-kitchen-feel-good-signature-rail': true,
            'data-kitchen-feel-good-section': 'signature-gather-rail',
          }
        : feelGoodLighting
          ? {
              'data-lighting-feel-good-signature-rail': true,
              'data-lighting-feel-good-section': 'signature-glow-rail',
            }
          : feelGoodDecor
            ? {
                'data-decor-feel-good-signature-rail': true,
                'data-decor-feel-good-section': 'signature-curated-rail',
              }
            : feelGoodSports
              ? {
                  'data-sports-feel-good-signature-rail': true,
                  'data-sports-feel-good-section': 'signature-game-day-rail',
                }
              : feelGoodAppliances
                ? {
                    'data-appliances-feel-good-signature-rail': true,
                    'data-appliances-feel-good-section': 'signature-smart-utility-rail',
                  }
                : feelGoodSpiritual
                  ? {
                      'data-spiritual-feel-good-signature-rail': true,
                      'data-spiritual-feel-good-section': 'signature-quiet-ritual-rail',
                    }
                  : feelGoodElectronics
                    ? {
                        'data-electronics-feel-good-signature-rail': true,
                        'data-electronics-feel-good-section': 'signature-screen-edit-rail',
                      }
                    : feelGoodFurniture
                      ? {
                          'data-furniture-feel-good-signature-rail': true,
                          'data-furniture-feel-good-section': 'signature-comfort-rail',
                        }
                      : feelGoodKids
                        ? {
                            'data-kids-feel-good-signature-rail': true,
                            'data-kids-feel-good-section': 'signature-little-world-rail',
                          }
                        : {};

  const feelGoodSignatureModifier = feelGoodLiving
    ? ' department-signature-rail--linen-feel-good'
    : feelGoodBeds
      ? ' department-signature-rail--serene-feel-good'
      : feelGoodKitchen
        ? ' department-signature-rail--market-feel-good'
        : feelGoodLighting
          ? ' department-signature-rail--glow-feel-good'
          : feelGoodDecor
            ? ' department-signature-rail--gallery-feel-good'
            : feelGoodSports
              ? ' department-signature-rail--stadium-feel-good'
              : feelGoodAppliances
                ? ' department-signature-rail--showroom-feel-good'
                : feelGoodSpiritual
                  ? ' department-signature-rail--sanctum-feel-good'
                  : feelGoodElectronics
                    ? ' department-signature-rail--pulse-feel-good'
                    : feelGoodFurniture
                      ? ' department-signature-rail--comfort-feel-good'
                      : feelGoodKids
                        ? ' department-signature-rail--playful-feel-good'
                        : '';

  return (
    <section
      aria-labelledby={`department-signature-rail-${theme.l1Code}`}
      className={`department-signature-rail overflow-hidden rounded-2xl border border-slate-200/80 bg-white${premium ? ` department-signature-rail--premium${config.sectionModifier}` : ''}${feelGoodSignatureModifier}`}
      data-department-signature-rail={theme.l1Code}
      data-department-signature-layout={premium ? layout : 'standard'}
      {...feelGoodSignatureAttrs}
      style={{ ['--department-accent' as string]: theme.accent }}
    >
      <div
        className={`department-signature-rail__inner bg-gradient-to-r from-white via-white to-slate-50/80 px-4 py-8 sm:px-6${feelGoodHub ? ' department-signature-rail__inner--feel-good' : ''}`}
        style={
          premium && config.suppressInnerGradient && !feelGoodHub
            ? undefined
            : feelGoodHub
              ? undefined
              : {
                  backgroundImage: `linear-gradient(105deg, ${theme.accentSoft} 0%, transparent 42%)`,
                }
        }
      >
        <div
          className={`department-signature-rail__masthead flex flex-wrap items-center gap-3${feelGoodHub ? ' department-signature-rail__masthead--feel-good' : ''}`}
        >
          {premium && config.masthead.kind === 'pill' && !feelGoodKitchen && !feelGoodLighting && !feelGoodDecor && !feelGoodSports && !feelGoodAppliances && !feelGoodSpiritual && !feelGoodElectronics && !feelGoodFurniture && !feelGoodKids ? (
            <>
              <span className={config.masthead.glyphClass} aria-hidden>
                {config.masthead.glyph}
              </span>
              <span
                className={config.masthead.pillClass}
                style={config.masthead.pillAccentBg ? { backgroundColor: theme.accent } : undefined}
              >
                {config.masthead.pillText}
              </span>
            </>
          ) : (
            <span
              className="inline-flex items-center rounded-r-full py-1 pl-4 pr-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm"
              style={{ backgroundColor: theme.accent }}
            >
              Signature picks
            </span>
          )}
          <span
            className={`department-signature-rail__mood-label text-xs font-bold uppercase tracking-[0.12em]${premium ? config.moodLabelModifier : ''}`}
            style={premium && !config.moodLabelAccentColor ? undefined : { color: theme.accent }}
          >
            {mood.label}
          </span>
        </div>
        <div
          className={`department-signature-rail__header mt-4 flex flex-wrap items-end justify-between gap-3${premium ? config.headerModifier : ''}${feelGoodHub ? ' department-signature-rail__header--feel-good' : ''}`}
        >
          <div>
            <h2
              id={`department-signature-rail-${theme.l1Code}`}
              className="department-signature-rail__title text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              {mood.title}
            </h2>
            <p className="department-signature-rail__blurb mt-1 max-w-xl text-sm text-slate-600">{mood.blurb}</p>
          </div>
          <Link
            href={`/search?q=${encodeURIComponent(mood.query)}`}
            className={
              feelGoodHub
                ? 'department-signature-rail__cta department-signature-rail__cta--feel-good inline-flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-link)] shadow-sm transition hover:border-[var(--brand-accent)] hover:bg-[var(--surface-muted)]'
                : premium
                  ? config.ctaClass
                  : 'department-signature-rail__cta text-sm font-semibold text-[var(--brand-link)] hover:underline'
            }
          >
            {mood.ctaLabel}
          </Link>
        </div>
        {feelGoodHub ? (
          <ScrollCarousel
            ariaLabel={mood.label}
            className="department-signature-rail__carousel department-signature-rail__carousel--feel-good mt-5"
          >
            {items.map((product) => (
              <div key={product.id} className="w-[190px] shrink-0 sm:w-[210px]">
                <ProductCard product={product} />
              </div>
            ))}
          </ScrollCarousel>
        ) : (
          <ul
            className="department-signature-rail__grid mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
            aria-label={mood.label}
          >
            {items.map((product) => (
              <li key={product.id} className="min-w-0">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
