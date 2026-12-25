'use client';

import { useEffect, useId, useRef, useState } from 'react';
import {
  formatOrderDateLong,
  formatOrderShortId,
  getOrderMoneySummary,
  type OrderView,
} from '@/lib/bff/orders/types';

type OrderInvoiceMenuProps = {
  order: OrderView;
};

type InvoiceDocKind = 'summary' | 'invoice' | 'warranty';

const MENU_ITEMS: Array<{ kind: InvoiceDocKind; label: string }> = [
  { kind: 'summary', label: 'Printable Order Summary' },
  { kind: 'invoice', label: 'Invoice' },
  { kind: 'warranty', label: 'Warranty / Pslip' },
];

export function OrderInvoiceMenu({ order }: OrderInvoiceMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function openDocument(kind: InvoiceDocKind) {
    setOpen(false);
    printOrderDocument(order, kind);
  }

  return (
    <div className="account-order-invoice" ref={rootRef}>
      <button
        type="button"
        className="account-order-detail__invoice"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        Invoice
        <span className="account-order-invoice__chevron" aria-hidden="true">
          ▾
        </span>
      </button>

      {open ? (
        <div id={menuId} className="account-order-invoice__menu" role="menu" aria-label="Invoice options">
          <button
            type="button"
            className="account-order-invoice__close"
            aria-label="Close invoice menu"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          <ul className="account-order-invoice__list">
            {MENU_ITEMS.map((item) => (
              <li key={item.kind}>
                <button
                  type="button"
                  role="menuitem"
                  className="account-order-invoice__item"
                  onClick={() => openDocument(item.kind)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function printOrderDocument(order: OrderView, kind: InvoiceDocKind) {
  const money = getOrderMoneySummary(order);
  const title =
    kind === 'summary'
      ? 'Printable Order Summary'
      : kind === 'invoice'
        ? 'Tax Invoice'
        : 'Warranty / Packing slip';
  const orderNumber = formatOrderShortId(order.id);
  const placed = formatOrderDateLong(order.placedAt);
  const itemsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(item.productTitle)}</td>
        <td style="text-align:center">${item.quantity}</td>
        <td style="text-align:right">₹${item.unitPrice.toFixed(2)}</td>
        <td style="text-align:right">₹${(item.unitPrice * item.quantity).toFixed(2)}</td>
      </tr>`,
    )
    .join('');

  const extraNote =
    kind === 'warranty'
      ? '<p class="note">Keep this slip for warranty claims. Present it with the product and original invoice if support is required.</p>'
      : kind === 'invoice'
        ? '<p class="note">This is a customer copy of your Eythal tax invoice for this order.</p>'
        : '<p class="note">Printable summary of your Eythal order for your records.</p>';

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)} · ${escapeHtml(orderNumber)}</title>
  <style>
    body { font-family: Georgia, "Times New Roman", serif; color: #111; margin: 2rem; }
    h1 { font-size: 1.4rem; margin: 0 0 0.35rem; }
    .meta { color: #444; margin-bottom: 1.25rem; font-size: 0.95rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { border-bottom: 1px solid #ddd; padding: 0.55rem 0.35rem; font-size: 0.92rem; text-align: left; vertical-align: top; }
    th { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.04em; color: #555; }
    .totals { margin-top: 1rem; width: 16rem; margin-left: auto; }
    .totals div { display: flex; justify-content: space-between; gap: 1rem; padding: 0.2rem 0; }
    .grand { font-weight: 700; border-top: 1px solid #111; margin-top: 0.35rem; padding-top: 0.45rem; }
    .note { margin-top: 1.5rem; color: #444; font-size: 0.9rem; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <p class="meta">Order number ${escapeHtml(orderNumber)} · Placed ${escapeHtml(placed)}</p>
  <table>
    <thead>
      <tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>
    </thead>
    <tbody>${itemsHtml}</tbody>
  </table>
  <div class="totals">
    <div><span>Item(s) Subtotal</span><span>${escapeHtml(money.itemsSubtotalLabel)}</span></div>
    <div><span>Shipping</span><span>${escapeHtml(money.shippingLabel)}</span></div>
    ${money.feeLabel ? `<div><span>Other charges</span><span>${escapeHtml(money.feeLabel)}</span></div>` : ''}
    <div class="grand"><span>Grand Total</span><span>${escapeHtml(money.grandTotalLabel)}</span></div>
  </div>
  ${extraNote}
  <script>window.onload = function () { window.focus(); window.print(); };</script>
</body>
</html>`;

  const popup = window.open('', '_blank', 'noopener,noreferrer,width=840,height=900');
  if (!popup) return;
  popup.document.open();
  popup.document.write(html);
  popup.document.close();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
