import Link from 'next/link';
import type { CategoryExperiencePageResponse } from '@/lib/bff/catalogue/types';
import { CategoryChapterHero } from './CategoryChapterHero';
import { CategoryMoodRail } from './CategoryMoodRail';
import { CategoryProductRail } from './CategoryProductRail';
import { CategoryRelatedSubsections } from './CategoryRelatedSubsections';
import { DepartmentBreadcrumbs } from './DepartmentBreadcrumbs';
import { DepartmentExperienceShell } from './DepartmentExperienceShell';
import { representativeL3Leaf } from './chapterL3Links';
import {
  getDepartmentPremiumPack,
  premiumTileFeelingLines,
} from './departmentPremiumRegistry';
import { getDepartmentExperienceTheme } from './l1Hubs';
import {
  applyMoodDesignToTheme,
  deriveCategoryMood,
  moodProfileToMood,
} from './mood/deriveCategoryMood';
import { getDepartmentTheme } from './themes/registry';

export type CategoryChapterTemplateProps = {
  page: CategoryExperiencePageResponse;
};

/**
 * Tier C — single SSR template for all 100 L2 collection chapters (CX16).
 * Variation comes from moodProfile design tokens, never bespoke layouts.
 */
export function CategoryChapterTemplate({ page }: CategoryChapterTemplateProps) {
  const { context, hero, subsections, l3Children, rails, moodProfile } = page;
  const experienceTheme = getDepartmentExperienceTheme(context.l1Code);
  const baseTheme = experienceTheme ?? getDepartmentTheme(context.l1Code);
  const theme = applyMoodDesignToTheme(baseTheme, moodProfile);
  const premium = experienceTheme?.premiumHub === true;
  const premiumPack = premium ? getDepartmentPremiumPack(context.l1Code) : undefined;
  const collectionSlug = context.l2Slug ?? context.slug;
  const mood = moodProfile
    ? moodProfileToMood(moodProfile, context.name)
    : deriveCategoryMood({
        l1Code: context.l1Code,
        categoryCode: context.code,
        slug: collectionSlug,
        name: context.name,
      });
  const l1Href = `/categories/${context.l1Code}`;
  const l1Name = context.l1Name;
  const eyebrow = hero.eyebrow ?? moodProfile?.design?.eyebrow;
  const plpHref = `${l1Href}/${collectionSlug}?plp=1`;
  const representativeL3 = premium ? representativeL3Leaf(l3Children) : null;
  const shopHref = premium ? (representativeL3?.path ?? plpHref) : undefined;
  const shopCtaLabel =
    premium && representativeL3 ? `Shop ${representativeL3.name.toLowerCase()}` : 'Shop this collection';
  const related = subsections.map((row) => ({
    slug: row.slug,
    name: row.name,
    kind: row.kind,
  }));
  const feelingLine = premiumPack?.collection(collectionSlug)?.feelingLine;
  const tileFeelingLines = premiumPack ? premiumTileFeelingLines(context.l1Code) : undefined;
  const shelfEmptyTitle = premiumPack?.design.chapterShelfEmptyTitle;
  const shelfEmptyBody = premiumPack?.design.chapterShelfEmptyBody;

  return (
    <DepartmentExperienceShell
      variant="chapter"
      l1Code={context.l1Code}
      collectionSlug={collectionSlug}
      premiumChapter={premium}
    >
      <DepartmentBreadcrumbs l1Name={l1Name} l1Href={l1Href} collectionName={context.name} />
      <CategoryChapterHero
        theme={theme}
        mood={mood}
        eyebrow={eyebrow}
        title={hero.title || context.name}
        subtitle={hero.subtitle}
        kind={context.kind}
        l1Code={context.l1Code}
        collectionSlug={collectionSlug}
        l1Name={l1Name}
        l1Href={l1Href}
        imageUrl={hero.imageUrl}
        premium={premium}
        feelingLine={feelingLine}
        plpHref={plpHref}
        shopHref={shopHref}
        shopCtaLabel={shopCtaLabel}
        hasL3Browse={l3Children.length > 0}
      />
      <nav
        id="department-l3-chips"
        aria-label={`Browse ${context.name}`}
        className={`flex flex-wrap items-center gap-2${premium ? ' department-l3-chips--premium' : ''}`}
        data-department-l3-chips={context.code}
      >
        {l3Children.map((leaf, index) => (
          <Link
            key={leaf.code}
            href={leaf.path}
            className={
              premium
                ? `inline-flex min-h-9 items-center rounded-full border border-slate-200/90 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-[color-mix(in_srgb,var(--department-accent)_35%,#e2e8f0)] hover:bg-amber-50/40${index === 0 ? ' department-l3-chips__featured' : ''}`
                : 'inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50'
            }
            style={premium ? { ['--department-accent' as string]: theme.accent } : undefined}
            {...(premium && index === 0 ? { 'data-department-l3-chip-featured': '' } : {})}
          >
            {leaf.name}
          </Link>
        ))}
        <Link
          href={plpHref}
          className="inline-flex min-h-9 items-center rounded-full px-4 text-sm font-bold text-[var(--brand-link)] hover:underline"
          data-department-plp-link
        >
          All {context.name.toLowerCase()} with filters →
        </Link>
      </nav>
      <div className="space-y-12">
        {rails.map((rail, index) =>
          index === 0 ? (
            <CategoryMoodRail
              key={rail.id}
              theme={theme}
              mood={mood}
              title={moodProfile?.railLabels?.primary ?? rail.title}
              querySummary={moodProfile?.primaryQuerySummary}
              premium={premium}
            >
              <CategoryProductRail
                rail={rail}
                embedded
                premium={premium}
                l1Href={l1Href}
                emptyTitle={shelfEmptyTitle}
                emptyBody={shelfEmptyBody}
                dataMarker={rail.products.items.length > 0 ? 'primary' : 'empty'}
              />
            </CategoryMoodRail>
          ) : (
            <CategoryProductRail
              key={rail.id}
              rail={rail}
              premium={premium}
              l1Href={l1Href}
              emptyTitle={shelfEmptyTitle}
              emptyBody={shelfEmptyBody}
            />
          ),
        )}
        {rails.length === 0 ? (
          <CategoryMoodRail theme={theme} mood={mood} title={mood.headline} premium={premium}>
            <div
              className="department-chapter-product-rail__empty department-chapter-product-rail__empty--premium rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-12 text-center"
              data-department-chapter-product-rail="empty"
            >
              <p className="text-base font-semibold text-slate-900">
                {shelfEmptyTitle ?? 'Picks coming soon'}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {shelfEmptyBody ??
                  'No products matched this collection mood just now — try the full filter view.'}
              </p>
              {premium ? (
                <Link
                  href={l1Href}
                  className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-[var(--brand-link)] hover:underline"
                  data-department-chapter-empty-hub-link
                >
                  Back to department hub →
                </Link>
              ) : null}
            </div>
          </CategoryMoodRail>
        ) : null}
      </div>
      <CategoryRelatedSubsections
        l1Code={context.l1Code}
        currentSlug={collectionSlug}
        subsections={related}
        theme={theme}
        premium={premium}
        tileFeelingLines={tileFeelingLines}
      />
    </DepartmentExperienceShell>
  );
}
