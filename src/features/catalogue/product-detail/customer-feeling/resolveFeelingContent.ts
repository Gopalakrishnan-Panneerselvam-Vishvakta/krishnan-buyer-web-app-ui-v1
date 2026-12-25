import type {
  ProductCustomerFeelingView,
  ProductReviewView,
} from '@/lib/bff/catalogue/types';

export type CustomerFeelingContentInput = {
  feeling: ProductCustomerFeelingView | null;
  customerSummary: string;
  reviews: ProductReviewView[];
  galleryUrls: string[];
};

export type ResolvedCustomerFeelingContent = {
  headline: string;
  summary: string;
  chips: string[];
  images: string[];
  quote: ProductReviewView | null;
};

export function resolveFeelingContent({
  feeling,
  customerSummary,
  reviews,
  galleryUrls,
}: CustomerFeelingContentInput): ResolvedCustomerFeelingContent | null {
  const headline = feeling?.headline?.trim() ?? '';
  const summary = (feeling?.summary?.trim() || customerSummary.trim()) ?? '';
  const chips = feeling?.chips?.filter((chip) => chip.trim()) ?? [];
  const feelingImages = feeling?.imageUrls?.filter((url) => url.trim()) ?? [];
  const images = (feelingImages.length > 0 ? feelingImages : galleryUrls).slice(0, 4);
  const quote = reviews.find((review) => review.body.trim() || review.title.trim()) ?? null;

  if (!headline && !summary && chips.length === 0) {
    return null;
  }

  return { headline, summary, chips, images, quote };
}
