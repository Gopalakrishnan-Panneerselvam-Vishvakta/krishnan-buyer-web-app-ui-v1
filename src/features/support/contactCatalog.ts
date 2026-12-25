import type { ContactDestination } from '@/lib/bff/support/types';

/** API-facing category (mock/BFF validation). */
export type ContactApiCategory = 'orders' | 'returns' | 'payments' | 'account' | 'product' | 'other';

export type OrderIdRequirement = 'required' | 'recommended' | 'optional';

export type ContactDetailField = {
  id: string;
  label: string;
  placeholder: string;
  maxLength: number;
  required?: boolean;
};

export type ContactIntentConfig = {
  id: string;
  apiCategory: ContactApiCategory;
  label: string;
  lede: string;
  orderId: OrderIdRequirement;
  subjectHint: string;
  messagePlaceholder: string;
  checklist: string[];
  detailField?: {
    label: string;
    placeholder: string;
    maxLength: number;
  };
  detailFields?: ContactDetailField[];
  relatedLinks?: Array<{ href: string; label: string }>;
};

export type ContactIntentGroup = {
  id: string;
  label: string;
  intentIds: string[];
};

export type ContactSubmissionContext = {
  phone?: string;
  preferredContact?: string;
  urgency?: string;
  pinCode?: string;
  attachmentNotes?: string;
  intentDetails: Record<string, string>;
};

const SERVICE_INTENTS: ContactIntentConfig[] = [
  {
    id: 'track_delivery',
    apiCategory: 'orders',
    label: 'Track order or delivery update',
    lede: 'Shipment status, delayed delivery, or courier updates.',
    orderId: 'recommended',
    subjectHint: 'Delivery update for order',
    messagePlaceholder:
      'Share your order number, what you expected, and the latest tracking status you see (if any).',
    checklist: [
      'Order number or registered email',
      'Expected delivery date',
      'Tracking ID from your order page (if available)',
    ],
    relatedLinks: [
      { href: '/account?view=orders', label: 'Open your orders' },
      { href: '/help?policy=shipping-policy', label: 'Shipping policy' },
    ],
  },
  {
    id: 'delivery_change',
    apiCategory: 'orders',
    label: 'Change address or reschedule delivery',
    lede: 'Update delivery address, instructions, or reschedule a slot.',
    orderId: 'required',
    subjectHint: 'Delivery change request',
    messagePlaceholder:
      'Tell us the new address or delivery instructions and whether the package has shipped yet.',
    detailFields: [
      {
        id: 'new_address',
        label: 'New address or PIN (if known)',
        placeholder: 'Flat, street, city, PIN',
        maxLength: 240,
      },
    ],
    checklist: ['Order number', 'New address or PIN code', 'Preferred delivery window'],
    relatedLinks: [{ href: '/account/addresses', label: 'Manage saved addresses' }],
  },
  {
    id: 'cancel_order',
    apiCategory: 'orders',
    label: 'Cancel order before dispatch',
    lede: 'Request cancellation while the order is still processing or not yet shipped.',
    orderId: 'required',
    subjectHint: 'Order cancellation request',
    messagePlaceholder:
      'Tell us why you need to cancel and whether any items have already shipped.',
    checklist: ['Order number', 'Items to cancel', 'Whether tracking is already active'],
    relatedLinks: [{ href: '/account?view=orders', label: 'View order status' }],
  },
  {
    id: 'item_issue',
    apiCategory: 'orders',
    label: 'Missing, wrong, or damaged item',
    lede: 'Item not received, incorrect product, or arrived damaged.',
    orderId: 'required',
    subjectHint: 'Problem with items received',
    messagePlaceholder:
      'Describe what was ordered vs what you received. Mention quantity and whether the outer package was damaged.',
    detailFields: [
      {
        id: 'affected_item',
        label: 'Affected item',
        placeholder: 'Product name, SKU, or quantity affected',
        maxLength: 200,
      },
    ],
    checklist: ['Order number', 'Item name and quantity', 'Photos if the item or box was damaged'],
    relatedLinks: [{ href: '/account?view=orders', label: 'View order details' }],
  },
  {
    id: 'return_refund',
    apiCategory: 'returns',
    label: 'Return, replacement, or refund',
    lede: 'Start a return, check pickup, or refund timeline.',
    orderId: 'required',
    subjectHint: 'Return or refund help',
    messagePlaceholder:
      'Tell us which items you want to return or replace and whether you already started a return online.',
    detailFields: [
      {
        id: 'return_reason',
        label: 'Return reason (optional)',
        placeholder: 'Size, damage, changed mind, etc.',
        maxLength: 120,
      },
    ],
    checklist: ['Order number', 'Items and quantities to return', 'Reason (size, damage, changed mind, etc.)'],
    relatedLinks: [
      { href: '/account/returns', label: 'Your returns' },
      { href: '/help?policy=returns-policy', label: 'Returns policy' },
    ],
  },
  {
    id: 'payment_issue',
    apiCategory: 'payments',
    label: 'Payment failed or refund not received',
    lede: 'Failed checkout, double charge, or refund still pending.',
    orderId: 'recommended',
    subjectHint: 'Payment or refund issue',
    messagePlaceholder:
      'Include payment method, amount, date of charge, and any reference from your bank or UPI app.',
    detailFields: [
      {
        id: 'payment_ref',
        label: 'Payment reference',
        placeholder: 'UPI ref, last 4 digits, or bank transaction ID',
        maxLength: 120,
      },
      {
        id: 'payment_method',
        label: 'Payment method used',
        placeholder: 'UPI, card, net banking, wallet',
        maxLength: 80,
      },
    ],
    checklist: ['Order or checkout reference', 'Payment method used', 'Amount and date of transaction'],
  },
  {
    id: 'invoice_gst',
    apiCategory: 'payments',
    label: 'Invoice, GST, or billing document',
    lede: 'Tax invoice, GST details, or billing correction.',
    orderId: 'required',
    subjectHint: 'Invoice or GST request',
    messagePlaceholder:
      'Tell us whether you need a tax invoice, corrected GSTIN, or a copy sent to a billing email.',
    detailFields: [
      {
        id: 'gstin',
        label: 'GSTIN or billing name',
        placeholder: 'GSTIN, company name, or billing email',
        maxLength: 160,
      },
    ],
    checklist: ['Order number', 'Billing name and GSTIN (if applicable)', 'Email for invoice delivery'],
  },
  {
    id: 'account_access',
    apiCategory: 'account',
    label: 'Account, login, or profile',
    lede: 'Sign-in issues, email or phone updates, or account security.',
    orderId: 'optional',
    subjectHint: 'Account help',
    messagePlaceholder:
      'Describe the issue with your account. Do not share your password — we will never ask for it.',
    checklist: ['Email on your Eythal account', 'What you tried already', 'Device or browser (optional)'],
    relatedLinks: [{ href: '/account/profile', label: 'Personal info' }],
  },
  {
    id: 'site_technical',
    apiCategory: 'other',
    label: 'Website or app issue',
    lede: 'Pages not loading, checkout errors, or broken features on Eythal.',
    orderId: 'optional',
    subjectHint: 'Technical issue on Eythal',
    messagePlaceholder:
      'Describe what you tried, the page URL if relevant, and any error message you saw.',
    detailFields: [
      {
        id: 'page_url',
        label: 'Page or feature (optional)',
        placeholder: 'e.g. Checkout payment step, product page link',
        maxLength: 200,
      },
    ],
    checklist: ['Browser or app version', 'Steps to reproduce', 'Screenshot or error text if available'],
  },
  {
    id: 'fraud_safety',
    apiCategory: 'other',
    label: 'Suspicious activity or safety concern',
    lede: 'Unauthorised orders, phishing, or account compromise.',
    orderId: 'optional',
    subjectHint: 'Safety or fraud report',
    messagePlaceholder:
      'Describe what happened and any order numbers or emails involved. Do not share passwords or OTPs.',
    checklist: ['Registered email on the account', 'Date and time noticed', 'Whether you still have account access'],
  },
  {
    id: 'general',
    apiCategory: 'other',
    label: 'Something else',
    lede: 'Any other marketplace or shopping question for Eythal support.',
    orderId: 'optional',
    subjectHint: 'Support request',
    messagePlaceholder: 'Describe how we can help. The more detail you share, the faster we can assist.',
    checklist: ['Clear summary of the issue', 'Order number if relevant', 'Screenshots or refs if applicable'],
  },
];

export const SERVICE_INTENT_GROUPS: ContactIntentGroup[] = [
  {
    id: 'fulfillment',
    label: 'Orders & delivery',
    intentIds: ['track_delivery', 'delivery_change', 'cancel_order', 'item_issue'],
  },
  {
    id: 'post_purchase',
    label: 'Returns & billing',
    intentIds: ['return_refund', 'payment_issue', 'invoice_gst'],
  },
  {
    id: 'account_other',
    label: 'Account & platform',
    intentIds: ['account_access', 'site_technical', 'fraud_safety', 'general'],
  },
];

const SELLER_INTENTS: ContactIntentConfig[] = [
  {
    id: 'product_specs',
    apiCategory: 'product',
    label: 'Product details or compatibility',
    lede: 'Specs, sizing, ingredients, compatibility, or how to use the product.',
    orderId: 'required',
    subjectHint: 'Question about this product',
    messagePlaceholder:
      'Ask the seller about specifications, compatibility, or usage — they know this listing best.',
    checklist: ['Order number for this item', 'Exact product name from your order', 'Your question in detail'],
  },
  {
    id: 'stock_lead_time',
    apiCategory: 'product',
    label: 'Availability or dispatch time',
    lede: 'When the seller can ship, restock dates, or variant availability.',
    orderId: 'required',
    subjectHint: 'Availability question',
    messagePlaceholder: 'Ask about stock, colour/size options, or when the seller can dispatch.',
    detailFields: [
      {
        id: 'variant',
        label: 'Variant needed',
        placeholder: 'Size, colour, model',
        maxLength: 120,
      },
    ],
    checklist: ['Order number', 'Variant you need (size, colour, model)', 'Your location (city/PIN) if relevant'],
  },
  {
    id: 'seller_warranty',
    apiCategory: 'orders',
    label: 'Warranty, installation, or service',
    lede: 'Seller-provided warranty, installation, or post-delivery service.',
    orderId: 'required',
    subjectHint: 'Seller service or warranty',
    messagePlaceholder:
      'Explain the service or warranty you need and any dates or documentation from the seller.',
    checklist: ['Order number', 'Issue since delivery', 'Warranty card or seller promise (if any)'],
  },
  {
    id: 'seller_feedback',
    apiCategory: 'orders',
    label: 'Feedback about the seller',
    lede: 'Share experience with packaging, communication, or fulfilment.',
    orderId: 'required',
    subjectHint: 'Seller feedback',
    messagePlaceholder: 'Share constructive feedback about the seller for this order.',
    checklist: ['Order number', 'What went well or could improve'],
  },
];

export function getContactIntents(destination: ContactDestination): ContactIntentConfig[] {
  return destination === 'seller' ? SELLER_INTENTS : SERVICE_INTENTS;
}

export function getContactIntentGroups(
  destination: ContactDestination,
): ContactIntentGroup[] | null {
  return destination === 'customer_service' ? SERVICE_INTENT_GROUPS : null;
}

export function resolveContactIntent(
  destination: ContactDestination,
  intentId: string | null | undefined,
): ContactIntentConfig {
  const intents = getContactIntents(destination);
  const match = intents.find((item) => item.id === intentId);
  if (match) return match;
  return intents[0]!;
}

export function getIntentDetailFields(intent: ContactIntentConfig): ContactDetailField[] {
  if (intent.detailFields?.length) return intent.detailFields;
  if (intent.detailField) {
    return [
      {
        id: 'detail',
        label: intent.detailField.label,
        placeholder: intent.detailField.placeholder,
        maxLength: intent.detailField.maxLength,
      },
    ];
  }
  return [];
}

/** Map legacy ?category= API values from order action links. */
export function intentFromLegacyCategory(
  destination: ContactDestination,
  category: string | null,
): string | null {
  if (!category) return null;
  const intents = getContactIntents(destination);
  const byApi = intents.find((item) => item.apiCategory === category);
  return byApi?.id ?? null;
}

export function buildStructuredMessage(
  intent: ContactIntentConfig,
  message: string,
  context: ContactSubmissionContext,
): string {
  const parts = [message.trim()];

  for (const field of getIntentDetailFields(intent)) {
    const value = context.intentDetails[field.id]?.trim();
    if (value) {
      parts.push('');
      parts.push(`[${field.label}]`);
      parts.push(value);
    }
  }

  const metaLines: string[] = [];
  if (context.phone?.trim()) metaLines.push(`Phone: ${context.phone.trim()}`);
  if (context.preferredContact?.trim()) {
    metaLines.push(`Preferred contact: ${context.preferredContact.trim()}`);
  }
  if (context.urgency?.trim()) metaLines.push(`Priority: ${context.urgency.trim()}`);
  if (context.pinCode?.trim()) metaLines.push(`Delivery PIN: ${context.pinCode.trim()}`);
  if (context.attachmentNotes?.trim()) {
    metaLines.push(`Attachment / links: ${context.attachmentNotes.trim()}`);
  }

  if (metaLines.length > 0) {
    parts.push('');
    parts.push('[Contact & case metadata]');
    parts.push(...metaLines);
  }

  parts.push('');
  parts.push(`[Intent: ${intent.label}]`);
  parts.push(`[Request category: ${intent.apiCategory}]`);

  return parts.join('\n').trim();
}
