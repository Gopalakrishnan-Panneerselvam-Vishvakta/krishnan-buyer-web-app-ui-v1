import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';

export type CategorySuggestion = {
  id: string;
  name: string;
  path: string;
  kind: 'department' | 'collection';
  /** Parent department name for collection suggestions. */
  context: string;
};

/**
 * Client-side typeahead suggestions across departments and their child
 * collections. Departments rank first, then collections; name-prefix
 * matches rank before mid-word matches. Purely data-driven.
 */
export function buildSearchSuggestions(
  departments: CategoryIndexDepartmentView[],
  query: string,
  limit = 8,
): CategorySuggestion[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  const scored: Array<CategorySuggestion & { score: number }> = [];

  for (const department of departments) {
    const deptName = department.name.toLowerCase();
    if (deptName.includes(needle)) {
      scored.push({
        id: department.id,
        name: department.name,
        path: department.path,
        kind: 'department',
        context: '',
        score: deptName.startsWith(needle) ? 0 : 1,
      });
    }
    for (const child of department.children) {
      const childName = child.name.toLowerCase();
      if (childName.includes(needle)) {
        scored.push({
          id: child.id,
          name: child.name,
          path: child.path,
          kind: 'collection',
          context: department.name,
          score: childName.startsWith(needle) ? 2 : 3,
        });
      }
    }
  }

  return scored
    .sort((a, b) => a.score - b.score || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map(({ score: _score, ...suggestion }) => suggestion);
}
