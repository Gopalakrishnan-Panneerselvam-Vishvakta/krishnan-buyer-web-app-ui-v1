'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';
import { buildSearchSuggestions } from './search-suggestions';

type CategorySearchBoxProps = {
  departments: CategoryIndexDepartmentView[];
  query: string;
  onQueryChange: (value: string) => void;
};

/**
 * "Find a category" combobox. Typing live-filters the page (via
 * onQueryChange) and shows typeahead suggestions that deep-link straight
 * into departments and collections. WAI-ARIA combobox pattern.
 */
export function CategorySearchBox({ departments, query, onQueryChange }: CategorySearchBoxProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const suggestions = useMemo(
    () => buildSearchSuggestions(departments, query),
    [departments, query],
  );
  const showList = open && suggestions.length > 0;

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!showList && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? suggestions.length - 1 : index - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0 && suggestions[activeIndex]) {
      event.preventDefault();
      setOpen(false);
      router.push(suggestions[activeIndex].path);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor="category-index-search" className="sr-only">
        Find a category
      </label>
      <span
        aria-hidden
        className="pointer-events-none absolute left-3.5 top-1/2 z-[1] -translate-y-1/2 text-slate-600"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" />
        </svg>
      </span>
      <input
        id="category-index-search"
        type="search"
        role="combobox"
        aria-expanded={showList}
        aria-controls="category-search-listbox"
        aria-activedescendant={
          activeIndex >= 0 && suggestions[activeIndex]
            ? `category-suggestion-${suggestions[activeIndex].id}`
            : undefined
        }
        aria-autocomplete="list"
        value={query}
        onChange={(event) => {
          onQueryChange(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder="Find a category…"
        autoComplete="off"
        className="w-full rounded-full border border-slate-200 bg-white/95 py-2 pl-10 pr-3.5 text-sm text-slate-950 shadow-sm transition placeholder:text-slate-600 focus:border-[var(--index-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--index-accent)]/25"
      />

      {showList ? (
        <ul
          id="category-search-listbox"
          role="listbox"
          aria-label="Category suggestions"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-lg"
        >
          {suggestions.map((suggestion, index) => (
            <li key={`${suggestion.kind}-${suggestion.id}`} role="presentation">
              <Link
                id={`category-suggestion-${suggestion.id}`}
                role="option"
                aria-selected={index === activeIndex}
                href={suggestion.path}
                onClick={() => setOpen(false)}
                onPointerEnter={() => setActiveIndex(index)}
                className={`flex min-h-11 items-center gap-3 px-4 py-2 text-sm outline-none transition ${
                  index === activeIndex ? 'bg-slate-50 text-[var(--index-accent)]' : 'text-slate-900'
                }`}
              >
                <span
                  aria-hidden
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[0.625rem] font-bold uppercase ${
                    suggestion.kind === 'department'
                      ? 'bg-[var(--index-accent)]/10 text-[var(--index-accent)]'
                      : 'bg-teal-500/10 text-teal-700'
                  }`}
                >
                  {suggestion.kind === 'department' ? 'D' : 'C'}
                </span>
                <span className="min-w-0 flex-1 truncate font-semibold">{suggestion.name}</span>
                {suggestion.context ? (
                  <span className="max-w-[45%] truncate text-xs text-slate-600">
                    in {suggestion.context}
                  </span>
                ) : (
                  <span className="text-xs text-slate-600">Department</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
