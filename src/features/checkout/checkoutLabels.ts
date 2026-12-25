const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cod: 'Cash on delivery',
  upi: 'UPI',
  card: 'Credit or debit card',
  netbanking: 'Net banking',
};

export function formatCheckoutPaymentLabel(paymentMethodId: string | null | undefined): string {
  if (!paymentMethodId) return 'Confirmed';
  return PAYMENT_METHOD_LABELS[paymentMethodId] ?? paymentMethodId.replace(/_/g, ' ');
}
