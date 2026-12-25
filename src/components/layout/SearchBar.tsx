'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BRAND_NAME } from '@/config/brand';
import { MediaImage } from '@/components/media/MediaImage';
import { buildSearchHref } from '@/features/search/search-url';
import { fetchSearchSuggestions } from '@/lib/bff/search/browser-client';
import type { SearchSuggestResponse } from '@/lib/bff/search/types';

export type SearchCategoryOption = {
  id: string;
  code: string;
  name: string;
  slug: string;
  path: string;
};

type SearchBarProps = {
  /** Fixed height to match the playful header proportion system. */
  compact?: boolean;
  /** Top-level catalogue categories for the Amazon-style scope dropdown. */
  categories?: SearchCategoryOption[];
};

const ALL_CATEGORIES_VALUE = '';
const DEBOUNCE_MS = 180;
const MIN_QUERY_LENGTH = 2;

function StarRating({ average, count }: { average: number; count: number }) {
  const rounded = Math.round(average);
  return (
    <span className="flex items-center gap-1" aria-label={`Rated ${average.toFixed(1)} out of 5 by ${count} customers`}>
      <span className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill={star <= rounded ? '#f5a623' : '#d7dbe2'}
          >
            <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
          </svg>
        ))}
      </span>
      <span className="text-[11px] font-semibold text-[var(--brand-link)]">({count})</span>
    </span>
  );
}

/** Bolds the parts of the suggestion that extend beyond the typed text. */
function HighlightedSuggestion({ text, typed }: { text: string; typed: string }) {
  const lower = text.toLowerCase();
  const needle = typed.trim().toLowerCase();
  const index = needle ? lower.indexOf(needle) : -1;
  if (index === -1) {
    return <span className="font-semibold">{text}</span>;
  }
  return (
    <span>
      {text.slice(0, index)}
      <span>{text.slice(index, index + needle.length)}</span>
      <span className="font-semibold">{text.slice(index + needle.length)}</span>
    </span>
  );
}

export function SearchBar({ compact = false, categories = [] }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [categorySlug, setCategorySlug] = useState(ALL_CATEGORIES_VALUE);
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<SearchSuggestResponse | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const selectedCategory = useMemo(
    () => categories.find((category) => category.slug === categorySlug) ?? null,
    [categories, categorySlug],
  );

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    const fromUrl = searchParams.get('category')?.trim() ?? ALL_CATEGORIES_VALUE;
    if (!fromUrl) {
      setCategorySlug(ALL_CATEGORIES_VALUE);
      return;
    }
    const match = categories.find(
      (category) => category.slug === fromUrl || category.path.includes(fromUrl),
    );
    setCategorySlug(match?.slug ?? fromUrl);
  }, [searchParams, categories]);

  const closeDropdown = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [closeDropdown]);

  const requestSuggestions = useCallback(
    (value: string, scopeSlug: string = categorySlug) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      abortRef.current?.abort();

      const trimmed = value.trim();
      if (trimmed.length < MIN_QUERY_LENGTH) {
        setResult(null);
        setOpen(false);
        return;
      }

      const scope =
        categories.find((category) => category.slug === scopeSlug) ?? null;

      debounceRef.current = setTimeout(async () => {
        const controller = new AbortController();
        abortRef.current = controller;
        try {
          const data = await fetchSearchSuggestions(
            trimmed,
            {
              categoryId: scope?.code || undefined,
              category: scope?.name || undefined,
            },
            controller.signal,
          );
          setResult(data);
          setOpen(data.suggestions.length > 0 || data.products.length > 0);
          setActiveIndex(-1);
        } catch {
          // Aborted or transient failure — keep the previous dropdown state.
        }
      }, DEBOUNCE_MS);
    },
    [categories, categorySlug],
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      abortRef.current?.abort();
    };
  }, []);

  // Re-fetch typeahead when the scoped category changes while a query is active.
  useEffect(() => {
    if (query.trim().length >= MIN_QUERY_LENGTH) {
      requestSuggestions(query, categorySlug);
    }
    // Intentionally react to category scope changes only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categorySlug]);

  const goToSearch = useCallback(
    (term: string) => {
      const trimmed = term.trim();
      closeDropdown();

      if (!trimmed && selectedCategory) {
        router.push(selectedCategory.path);
        return;
      }
      if (!trimmed) return;

      router.push(
        buildSearchHref({
          q: trimmed,
          category: selectedCategory?.name || categorySlug || undefined,
        }),
      );
    },
    [router, closeDropdown, selectedCategory, categorySlug],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeIndex >= 0 && result && activeIndex < result.suggestions.length) {
      goToSearch(result.suggestions[activeIndex]!);
      return;
    }
    goToSearch(query);
  }

  const suggestions = useMemo(() => result?.suggestions ?? [], [result]);
  const products = useMemo(() => result?.products ?? [], [result]);

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) {
      if (event.key === 'Escape') closeDropdown();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (event.key === 'Escape') {
      closeDropdown();
    }
  }

  const placeholder = selectedCategory
    ? `Search in ${selectedCategory.name}`
    : `Search ${BRAND_NAME}`;

  const showDropdown = open && (suggestions.length > 0 || products.length > 0);
  const hasCategories = categories.length > 0;

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <form
        onSubmit={onSubmit}
        className={`site-search${compact ? ' site-search--compact' : ''}${hasCategories ? ' site-search--scoped' : ''}`}
        role="search"
      >
        {hasCategories ? (
          <label className="site-search__scope">
            <span className="sr-only">Search in category</span>
            <select
              name="category"
              value={categorySlug}
              onChange={(event) => {
                const next = event.target.value;
                setCategorySlug(next);
                setResult(null);
                setOpen(false);
                if (query.trim().length >= MIN_QUERY_LENGTH) {
                  requestSuggestions(query, next);
                }
              }}
              className="site-search__scope-select"
              aria-label="Search category"
            >
              <option value={ALL_CATEGORIES_VALUE}>All</option>
              {categories.map((category) => (
                <option key={category.id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
            <span className="site-search__scope-chevron" aria-hidden>
              ▾
            </span>
          </label>
        ) : null}

        <label htmlFor="site-search" className="sr-only">
          Search {BRAND_NAME}
        </label>
        <input
          ref={inputRef}
          id="site-search"
          name="q"
          type="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls="site-search-suggestions"
          aria-activedescendant={
            activeIndex >= 0 ? `site-search-suggestion-${activeIndex}` : undefined
          }
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            requestSuggestions(event.target.value);
          }}
          onFocus={() => {
            if (result && (result.suggestions.length > 0 || result.products.length > 0)) {
              setOpen(true);
            }
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className="site-search__input"
        />
        <button type="submit" aria-label="Submit search" className="site-search__submit">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {showDropdown ? (
        <div
          id="site-search-suggestions"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl bg-white text-slate-900 shadow-2xl ring-1 ring-slate-200"
        >
          <div className="flex flex-col sm:flex-row">
            {suggestions.length > 0 ? (
              <ul
                role="listbox"
                aria-label="Search suggestions"
                className={
                  products.length > 0
                    ? 'w-full border-b border-slate-100 py-2 sm:w-[45%] sm:border-b-0 sm:border-r'
                    : 'w-full py-2'
                }
              >
                {suggestions.map((suggestion, index) => (
                  <li key={suggestion} role="option" aria-selected={index === activeIndex}>
                    <button
                      type="button"
                      id={`site-search-suggestion-${index}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => goToSearch(suggestion)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition ${
                        index === activeIndex ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <HighlightedSuggestion text={suggestion} typed={query} />
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="shrink-0 text-slate-400"
                        aria-hidden
                      >
                        <path
                          d="M17 17L7 7M7 7v8M7 7h8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {products.length > 0 ? (
              <div className="w-full p-4 sm:w-[55%]">
                <p className="text-sm font-bold text-slate-900">
                  Products for &ldquo;{result?.query}&rdquo;
                </p>
                <ul className="mt-3 space-y-3">
                  {products.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={product.href}
                        onClick={closeDropdown}
                        className="group flex items-center gap-3"
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-slate-50 ring-1 ring-slate-100">
                          {product.thumbnailUrl ? (
                            <MediaImage
                              src={product.thumbnailUrl}
                              alt={product.title}
                              fill
                              className="object-contain p-1"
                            />
                          ) : null}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm text-slate-800 group-hover:text-[var(--brand-link)] group-hover:underline">
                            {product.brand ? `${product.brand} - ` : ''}
                            {product.title}
                          </span>
                          <span className="mt-0.5 flex items-center gap-2">
                            {product.ratingAverage != null && product.ratingCount > 0 ? (
                              <StarRating
                                average={product.ratingAverage}
                                count={product.ratingCount}
                              />
                            ) : null}
                            {product.priceLabel ? (
                              <span className="text-xs font-bold text-slate-900">
                                {product.priceLabel}
                              </span>
                            ) : null}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
