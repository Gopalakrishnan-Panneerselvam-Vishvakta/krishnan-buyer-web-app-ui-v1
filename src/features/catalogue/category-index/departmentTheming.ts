/**
 * CX2 — bridge from the /categories index to the department experience theme lock.
 * Data comes from the CX0/CX1 registry; this module never hardcodes copy per code.
 */
import type { CSSProperties } from 'react';
import {
  DEPARTMENT_L1_CODES,
  getDepartmentTheme,
} from '../department-experience/themes/registry.ts';

export type DepartmentIndexTheme = {
  /** True when the code is one of the 10 locked CX0 departments. */
  themed: boolean;
  accent: string;
  accentSoft: string;
  tagline: string;
};

export function departmentIndexTheme(code: string): DepartmentIndexTheme {
  const themed = DEPARTMENT_L1_CODES.includes(code);
  const tokens = getDepartmentTheme(code);
  return {
    themed,
    accent: tokens.accent,
    accentSoft: tokens.accentSoft,
    tagline: tokens.tagline,
  };
}

/**
 * Experience tile art fallback — only for locked departments (else '').
 * Path convention matches DEPARTMENT_ASSETS.hubTileBg (kept inline so this
 * module stays runnable under the node test runner without path aliases).
 */
export function departmentThemedTileUrl(code: string): string {
  if (!DEPARTMENT_L1_CODES.includes(code)) return '';
  return `/assets/categories-experience/${code}/tile-bg.svg`;
}

/** CSS custom property bag for per-department accents on index tiles. */
export function departmentAccentStyle(code: string): CSSProperties {
  const theme = departmentIndexTheme(code);
  if (!theme.themed) return {};
  return { ['--index-accent' as string]: theme.accent } as CSSProperties;
}
