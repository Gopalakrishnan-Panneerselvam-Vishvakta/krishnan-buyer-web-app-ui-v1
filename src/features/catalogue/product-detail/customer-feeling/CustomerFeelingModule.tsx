import type {
  ProductCustomerFeelingView,
  ProductRatingView,
  ProductReviewView,
} from '@/lib/bff/catalogue/types';
import {
  getCustomerFeelingLayoutComponent,
  resolveFeelingLayoutVariant,
} from './feelingLayoutRegistry';
import { resolveFeelingContent } from './resolveFeelingContent';

export type CustomerFeelingModuleProps = {
  feeling: ProductCustomerFeelingView | null;
  customerSummary: string;
  rating: ProductRatingView | null;
  reviews: ProductReviewView[];
  galleryUrls: string[];
};

/**
 * PDP “Living with it” band — layout chosen from `feeling.layoutVariant`.
 */
export function CustomerFeelingModule({
  feeling,
  customerSummary,
  rating,
  reviews,
  galleryUrls,
}: CustomerFeelingModuleProps) {
  const content = resolveFeelingContent({
    feeling,
    customerSummary,
    reviews,
    galleryUrls,
  });
  if (!content) {
    return null;
  }

  const variant = resolveFeelingLayoutVariant(feeling);
  const Layout = getCustomerFeelingLayoutComponent(variant);
  return <Layout content={content} rating={rating} />;
}
