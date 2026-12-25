type ContactHrefParams = {
  orderId?: string;
  /** Legacy API category — mapped to a request type on the form. */
  category?: string;
  /** Preferred: specific request type id from contactCatalog. */
  intent?: string;
  subject?: string;
};

/** Eythal customer service contact form. */
export function customerServiceContactHref(params: ContactHrefParams = {}): string {
  return buildContactHref('/contact', params);
}

/** Seller product-question / seller-feedback form. */
export function sellerContactHref(params: ContactHrefParams = {}): string {
  return buildContactHref('/contact/seller', params);
}

function buildContactHref(path: string, params: ContactHrefParams): string {
  const search = new URLSearchParams();
  if (params.orderId) search.set('orderId', params.orderId);
  if (params.intent) search.set('intent', params.intent);
  else if (params.category) search.set('category', params.category);
  if (params.subject) search.set('subject', params.subject);
  const query = search.toString();
  return query ? `${path}?${query}` : path;
}
