export type ReviewItemView = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  createdAt: string;
  timeAgoLabel: string;
  /** Optional customer media; may be empty when create-review has no upload yet. */
  media?: Array<{
    url: string;
    kind: 'image' | 'video' | string;
    posterUrl: string;
    alt: string;
  }>;
};

export type ProductReviewsResponse = {
  productId: string;
  items: ReviewItemView[];
};

export type CreateReviewRequest = {
  productId: string;
  rating: number;
  title?: string;
  body: string;
};

export type CreateReviewResponse = {
  review: ReviewItemView;
};
