import type { ComponentType } from 'react';
import type { CheckoutIconProps } from '@/features/checkout/components/icons';
import {
  CheckoutPromiseReturnsIcon,
  CheckoutPromiseSecureIcon,
  CheckoutPromiseTrackingIcon,
} from '@/features/checkout/components/icons';

type PromiseCard = {
  Icon: ComponentType<CheckoutIconProps>;
  title: string;
  body: string;
  tone: 'sky' | 'rose' | 'teal';
};

const PROMISES: PromiseCard[] = [
  {
    Icon: CheckoutPromiseTrackingIcon,
    title: 'Free tracked delivery',
    body: 'Follow your package from our warehouse to your door.',
    tone: 'sky',
  },
  {
    Icon: CheckoutPromiseReturnsIcon,
    title: 'Easy returns',
    body: 'Changed your mind? Hassle-free returns on eligible items.',
    tone: 'rose',
  },
  {
    Icon: CheckoutPromiseSecureIcon,
    title: 'Secure payment',
    body: 'Bank-grade encryption keeps your payment details protected.',
    tone: 'teal',
  },
];

export function CheckoutDeliveryPromises() {
  return (
    <section
      className="checkout-feel-good-promises"
      aria-labelledby="checkout-promises-title"
    >
      <div className="checkout-feel-good-promises__inner">
        <header className="checkout-feel-good-promises__header">
          <p className="checkout-feel-good-promises__eyebrow">Before you tap</p>
          <h2 id="checkout-promises-title" className="checkout-feel-good-promises__title">
            Delivering with care
          </h2>
        </header>
        <ul className="checkout-feel-good-promises__grid">
          {PROMISES.map(({ Icon, title, body, tone }) => (
            <li key={title}>
              <article
                className={`checkout-feel-good-promise checkout-feel-good-promise--${tone}`}
              >
                <span className="checkout-feel-good-promise__icon">
                  <Icon size={44} />
                </span>
                <h3 className="checkout-feel-good-promise__title">{title}</h3>
                <p className="checkout-feel-good-promise__body">{body}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
