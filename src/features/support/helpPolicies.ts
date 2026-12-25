export type HelpPolicyBlock = {
  slug: string;
  title: string;
  summary: string;
  bodyMarkdown: string;
};

export const HELP_POLICY_SUMMARIES: Record<string, string> = {
  'returns-policy': 'Eligibility, windows, and refund rules',
  'shipping-policy': 'Delivery timelines and shipping fees',
};
