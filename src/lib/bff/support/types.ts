export type HelpCategoryView = {
  slug: string;
  title: string;
  description: string;
  articleCount: number;
};

export type HelpArticleView = {
  slug: string;
  categorySlug: string;
  title: string;
  summary: string;
  bodyMarkdown: string;
  featured: boolean;
  relatedSlugs: string[];
  updatedAt: string;
  version: number;
};

export type HelpCategoriesResponse = {
  categories: HelpCategoryView[];
};

export type HelpArticlesResponse = {
  articles: HelpArticleView[];
};

export type HelpCategoryDetailResponse = {
  category: HelpCategoryView;
  articles: HelpArticleView[];
};

export type HelpArticleDetailResponse = {
  article: HelpArticleView;
  related: HelpArticleView[];
};

export type ContactDestination = 'customer_service' | 'seller';

export type ContactRequest = {
  name: string;
  email: string;
  category: string;
  orderId?: string;
  subject: string;
  message: string;
  /** Who should receive the email. Defaults to customer_service. */
  destination?: ContactDestination;
};

export type ContactTicketResponse = {
  ticket: {
    id: string;
    referenceNumber: string;
    status: string;
    createdAt: string;
  };
};

export type PolicyView = {
  slug: string;
  title: string;
  bodyMarkdown: string;
  version: number;
  effectiveAt: string;
  updatedAt: string;
};

export type PolicyResponse = {
  policy: PolicyView;
};
