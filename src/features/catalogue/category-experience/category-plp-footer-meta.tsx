'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { PlpFooterMeta } from './plp-footer-sections';

const defaultMeta: PlpFooterMeta = {
  usedFallbackIntro: true,
  usedFallbackSections: true,
};

const CategoryPlpFooterMetaContext = createContext<PlpFooterMeta>(defaultMeta);

export function CategoryPlpFooterMetaProvider({
  meta,
  children,
}: {
  meta: PlpFooterMeta;
  children: ReactNode;
}) {
  return (
    <CategoryPlpFooterMetaContext.Provider value={meta}>{children}</CategoryPlpFooterMetaContext.Provider>
  );
}

export function useCategoryPlpFooterMeta(): PlpFooterMeta {
  return useContext(CategoryPlpFooterMetaContext);
}
