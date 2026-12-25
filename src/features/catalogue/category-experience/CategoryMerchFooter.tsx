import type { ReactNode } from 'react';

type CategoryMerchFooterProps = {
  children: ReactNode;
};

/**
 * Below-fold merchandising sections — full width below filter + grid, above site footer.
 */
export function CategoryMerchFooter({ children }: CategoryMerchFooterProps) {
  return (
    <div id="merch-footer" className="category-merch-footer">
      {children}
    </div>
  );
}
