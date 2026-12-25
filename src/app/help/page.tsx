import { Suspense } from 'react';
import Link from 'next/link';
import {
  getHelpCategories,
  getHelpCategory,
  getPolicy,
  searchHelpArticles,
} from '@/lib/bff/support/client';
import { HelpCentreView, type HelpCategoryBlock } from '@/features/support/HelpCentreView';
import { HELP_POLICY_SUMMARIES, type HelpPolicyBlock } from '@/features/support/helpPolicies';
import { accountViewHref } from '@/features/account/config/accountViews';
import { HelpCentreTopActions } from '@/features/support/HelpCentreTopActions';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Help centre',
  description: 'Find answers about orders, shipping, returns, and payments.',
  path: '/help',
});

type PageProps = {
  searchParams?: Promise<{ q?: string; category?: string; article?: string; policy?: string }>;
};

export default async function HelpPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const query = params.q?.trim() ?? '';
  const initialCategorySlug = params.category?.trim() || undefined;
  const initialArticleSlug = params.article?.trim() || undefined;
  const initialPolicySlug = params.policy?.trim() || undefined;

  const policySlugs = ['returns-policy', 'shipping-policy'] as const;
  const policies: HelpPolicyBlock[] = (
    await Promise.all(
      policySlugs.map(async (slug) => {
        const result = await getPolicy(slug).catch(() => null);
        if (!result) return null;
        return {
          slug,
          title: result.policy.title,
          summary: HELP_POLICY_SUMMARIES[slug] ?? '',
          bodyMarkdown: result.policy.bodyMarkdown,
        };
      }),
    )
  ).filter((block): block is HelpPolicyBlock => block != null);

  const categoriesResult = await getHelpCategories().catch(() => null);

  if (!categoriesResult) {
    return (
      <section className="help-centre-page">
        <div className="help-centre-page__surface">
          <HelpPageHeader />
          <p className="help-centre__empty help-centre__empty--banner">
          Help content is temporarily unavailable. Please try again shortly or{' '}
          <Link href="/contact" className="help-centre__footer-link">
            Contact Eythal
          </Link>
          .
        </p>
        </div>
      </section>
    );
  }

  const blocks: HelpCategoryBlock[] = (
    await Promise.all(
      categoriesResult.categories.map(async (category) => {
        const detail = await getHelpCategory(category.slug).catch(() => null);
        if (!detail) return null;
        return { category: detail.category, articles: detail.articles };
      }),
    )
  ).filter((block): block is HelpCategoryBlock => block != null);

  const searchArticles = query
    ? (await searchHelpArticles(query).catch(() => null))?.articles
    : undefined;

  return (
    <section className="help-centre-page">
      <div className="help-centre-page__surface">
        <HelpPageHeader />
        <Suspense fallback={<div className="help-centre__skeleton" />}>
          <HelpCentreView
            blocks={blocks}
            policies={policies}
            searchQuery={query}
            searchArticles={searchArticles}
            initialCategorySlug={initialCategorySlug}
            initialArticleSlug={initialArticleSlug}
            initialPolicySlug={initialPolicySlug}
          />
        </Suspense>
      </div>
    </section>
  );
}

function HelpPageHeader() {
  return (
    <>
      <div className="help-centre-page__top-bar">
        <Link href={accountViewHref('help')} className="help-centre-page__back">
          ← Back to account help
        </Link>
        <HelpCentreTopActions />
      </div>
      <header className="help-centre-page__header">
        <p className="help-centre-page__eyebrow">Support</p>
        <h1 className="help-centre-page__title">Help centre</h1>
        <p className="help-centre-page__lede">
          Search or browse below — policies and help topics expand here without leaving this page.
        </p>
      </header>
    </>
  );
}
