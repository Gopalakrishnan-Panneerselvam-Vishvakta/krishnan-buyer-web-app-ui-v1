import type { CategoryIndexDepartmentView } from '@/lib/bff/catalogue/types';

/**
 * Match departments by name or any child collection name.
 * Empty / whitespace query returns the full list (no truncation).
 */
export function filterDepartments(
  departments: CategoryIndexDepartmentView[],
  query: string,
): CategoryIndexDepartmentView[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return departments;
  return departments.filter(
    (department) =>
      department.name.toLowerCase().includes(needle) ||
      department.children.some((child) => child.name.toLowerCase().includes(needle)),
  );
}

/** Stable mosaic / directory anchor id — template only, driven by API id. */
export function departmentAnchorId(id: string): string {
  return `department-${id}`;
}
