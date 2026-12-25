'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type CategorySectionVariant = 'default' | 'plp-footer';

const CategorySectionVariantContext = createContext<CategorySectionVariant>('default');

export function CategorySectionVariantProvider({
  variant,
  children,
}: {
  variant: CategorySectionVariant;
  children: ReactNode;
}) {
  return (
    <CategorySectionVariantContext.Provider value={variant}>
      {children}
    </CategorySectionVariantContext.Provider>
  );
}

export function useCategorySectionVariant(): CategorySectionVariant {
  return useContext(CategorySectionVariantContext);
}
