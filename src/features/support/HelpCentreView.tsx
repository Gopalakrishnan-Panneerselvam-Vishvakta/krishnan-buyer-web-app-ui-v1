'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { renderSimpleMarkdown } from '@/lib/content/markdown';
import type { HelpArticleView, HelpCategoryView } from '@/lib/bff/support/types';
import type { HelpPolicyBlock } from '@/features/support/helpPolicies';

export type HelpCategoryBlock = {
  category: HelpCategoryView;
  articles: HelpArticleView[];
};

type HelpCentreViewProps = {
  blocks: HelpCategoryBlock[];
  policies?: HelpPolicyBlock[];
  searchQuery?: string;
  /** When searching, flat list of matches (may span categories). */
  searchArticles?: HelpArticleView[];
  initialCategorySlug?: string;
  initialArticleSlug?: string;
  initialPolicySlug?: string;
};

export function HelpCentreView({
  blocks,
  policies = [],
  searchQuery = '',
  searchArticles,
  initialCategorySlug,
  initialArticleSlug,
  initialPolicySlug,
}: HelpCentreViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [openCategory, setOpenCategory] = useState<string | null>(initialCategorySlug ?? null);
  const [openArticle, setOpenArticle] = useState<string | null>(initialArticleSlug ?? null);
  const [openPolicy, setOpenPolicy] = useState<string | null>(initialPolicySlug ?? null);
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    const cat = searchParams.get('category');
    const art = searchParams.get('article');
    const pol = searchParams.get('policy');
    if (pol) {
      setOpenPolicy(pol);
      setOpenCategory(null);
      setOpenArticle(null);
    } else if (art) {
      setOpenArticle(art);
      setOpenPolicy(null);
      const owner = blocks.find((block) => block.articles.some((a) => a.slug === art));
      if (owner) setOpenCategory(owner.category.slug);
    } else if (cat) {
      setOpenCategory(cat);
      setOpenPolicy(null);
      setOpenArticle(null);
    }
  }, [searchParams, blocks]);

  const displayBlocks = useMemo(() => {
    if (!searchQuery.trim() || !searchArticles?.length) return blocks;
    const byCategory = new Map<string, HelpArticleView[]>();
    for (const article of searchArticles) {
      const list = byCategory.get(article.categorySlug) ?? [];
      list.push(article);
      byCategory.set(article.categorySlug, list);
    }
    return blocks
      .map((block) => ({
        category: block.category,
        articles: byCategory.get(block.category.slug) ?? [],
      }))
      .filter((block) => block.articles.length > 0);
  }, [blocks, searchArticles, searchQuery]);

  function syncUrl(category: string | null, article: string | null, policy: string | null) {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (policy) params.set('policy', policy);
    else {
      if (category) params.set('category', category);
      if (article) params.set('article', article);
    }
    const qs = params.toString();
    router.replace(qs ? `/help?${qs}` : '/help', { scroll: false });
  }

  function revealArticle(categorySlug: string, articleSlug: string) {
    setOpenCategory(categorySlug);
    setOpenArticle(articleSlug);
    setOpenPolicy(null);
    syncUrl(categorySlug, articleSlug, null);
  }

  function toggleCategory(slug: string) {
    const next = openCategory === slug ? null : slug;
    setOpenCategory(next);
    if (next !== openCategory) {
      setOpenArticle(null);
      setOpenPolicy(null);
      syncUrl(next, null, null);
    }
  }

  function toggleArticle(categorySlug: string, articleSlug: string) {
    const isOpen = openArticle === articleSlug;
    const nextArticle = isOpen ? null : articleSlug;
    setOpenCategory(categorySlug);
    setOpenArticle(nextArticle);
    setOpenPolicy(null);
    syncUrl(categorySlug, nextArticle, null);
  }

  function togglePolicy(slug: string) {
    const next = openPolicy === slug ? null : slug;
    setOpenPolicy(next);
    setOpenCategory(null);
    setOpenArticle(null);
    syncUrl(null, null, next);
  }

  function onSearchSubmit(event: React.FormEvent) {
    event.preventDefault();
    const q = localQuery.trim();
    router.push(q ? `/help?q=${encodeURIComponent(q)}` : '/help');
  }

  return (
    <div className="help-centre">
      <form className="help-centre__search" onSubmit={onSearchSubmit}>
        <label className="help-centre__search-label">
          <span className="sr-only">Search help topics</span>
          <input
            value={localQuery}
            onChange={(event) => setLocalQuery(event.target.value)}
            placeholder="Search orders, returns, payments…"
            className="help-centre__search-input"
          />
        </label>
        <button type="submit" className="help-centre__search-btn">
          Search
        </button>
      </form>

      {searchQuery ? (
        <p className="help-centre__search-meta">
          {searchArticles?.length
            ? `${searchArticles.length} result${searchArticles.length === 1 ? '' : 's'} for “${searchQuery}”`
            : `No results for “${searchQuery}”`}
        </p>
      ) : null}

      {!searchQuery.trim() && policies.length > 0 ? (
        <div className="help-centre__policies">
          <h2 className="help-centre__section-title">Store policies</h2>
          <div className="help-centre__accordion" role="presentation">
            {policies.map((policy) => {
              const policyOpen = openPolicy === policy.slug;
              return (
                <section key={policy.slug} className="help-centre__category">
                  <button
                    type="button"
                    className={`help-centre__category-trigger${policyOpen ? ' is-open' : ''}`}
                    aria-expanded={policyOpen}
                    onClick={() => togglePolicy(policy.slug)}
                  >
                    <span className="help-centre__category-copy">
                      <span className="help-centre__category-title">{policy.title}</span>
                      {!policyOpen ? (
                        <span className="help-centre__category-desc">{policy.summary}</span>
                      ) : null}
                    </span>
                    <span className="help-centre__chevron" aria-hidden="true">
                      {policyOpen ? '−' : '+'}
                    </span>
                  </button>
                  {policyOpen ? (
                    <div
                      className="help-centre__policy-body prose-help"
                      dangerouslySetInnerHTML={{
                        __html: renderSimpleMarkdown(policy.bodyMarkdown),
                      }}
                    />
                  ) : null}
                </section>
              );
            })}
          </div>
        </div>
      ) : null}

      {!searchQuery.trim() && displayBlocks.length > 0 ? (
        <h2 className="help-centre__section-title">Help topics</h2>
      ) : null}

      <div className="help-centre__accordion" role="presentation">
        {displayBlocks.length === 0 ? (
          <p className="help-centre__empty">Try another search or browse all topics.</p>
        ) : (
          displayBlocks.map((block) => {
            const categoryOpen = openCategory === block.category.slug;
            return (
              <section key={block.category.slug} className="help-centre__category">
                <button
                  type="button"
                  className={`help-centre__category-trigger${categoryOpen ? ' is-open' : ''}`}
                  aria-expanded={categoryOpen}
                  onClick={() => toggleCategory(block.category.slug)}
                >
                  <span className="help-centre__category-copy">
                    <span className="help-centre__category-title">{block.category.title}</span>
                    <span className="help-centre__category-desc">{block.category.description}</span>
                  </span>
                  <span className="help-centre__chevron" aria-hidden="true">
                    {categoryOpen ? '−' : '+'}
                  </span>
                </button>

                {categoryOpen ? (
                  <div className="help-centre__category-panel">
                    {block.articles.map((article) => {
                      const articleOpen = openArticle === article.slug;
                      return (
                        <div key={article.slug} className="help-centre__article">
                          <button
                            type="button"
                            className={`help-centre__article-trigger${articleOpen ? ' is-open' : ''}`}
                            aria-expanded={articleOpen}
                            onClick={() => toggleArticle(block.category.slug, article.slug)}
                          >
                            <span>
                              <span className="help-centre__article-title">{article.title}</span>
                              {!articleOpen ? (
                                <span className="help-centre__article-summary">{article.summary}</span>
                              ) : null}
                            </span>
                            <span className="help-centre__chevron help-centre__chevron--sm" aria-hidden="true">
                              {articleOpen ? '−' : '+'}
                            </span>
                          </button>
                          {articleOpen ? (
                            <>
                              <div
                                className="help-centre__article-body prose-help"
                                dangerouslySetInnerHTML={{
                                  __html: renderSimpleMarkdown(article.bodyMarkdown),
                                }}
                              />
                              {article.relatedSlugs.length > 0 ? (
                                <div className="help-centre__related">
                                  <p className="help-centre__related-label">Related</p>
                                  <ul className="help-centre__related-list">
                                    {article.relatedSlugs.map((relatedSlug) => {
                                      const related = blocks
                                        .flatMap((b) => b.articles)
                                        .find((a) => a.slug === relatedSlug);
                                      if (!related) return null;
                                      return (
                                        <li key={relatedSlug}>
                                          <button
                                            type="button"
                                            className="help-centre__related-link"
                                            onClick={() =>
                                              revealArticle(related.categorySlug, related.slug)
                                            }
                                          >
                                            {related.title}
                                          </button>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ) : null}
                              <p className="help-centre__article-escalation">
                                Still stuck?{' '}
                                <Link href="/contact" className="help-centre__footer-link">
                                  Contact Eythal
                                </Link>
                              </p>
                            </>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            );
          })
        )}
      </div>

      <p className="help-centre__footer">
        Still need help?{' '}
        <Link href="/contact" className="help-centre__footer-link">
          Contact Eythal
        </Link>
        {' · '}
        <Link href="/contact/seller" className="help-centre__footer-link">
          Ask the seller
        </Link>
      </p>
    </div>
  );
}
