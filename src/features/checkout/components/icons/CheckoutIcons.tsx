import Image from 'next/image';
import { checkoutAssetUrl } from '@/features/checkout/checkoutAssets';
import type { CheckoutIconProps } from './types';
import { checkoutIconProps } from './types';

export function CheckoutAddressHomeIcon(props: CheckoutIconProps) {
  return (
    <svg {...checkoutIconProps(props)}>
      <defs>
        <linearGradient id="checkout-house" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#0a5aa8" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="38" fill="#ecfeff" />
      <path
        d="M40 16 L58 32 V58 H22 V32 Z"
        fill="url(#checkout-house)"
        stroke="#0369a1"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="34" y="42" width="12" height="16" rx="2" fill="#fff" />
      <path
        d="M40 52 C36 58 32 62 32 62 C32 62 48 62 48 62 C48 62 44 58 40 52 Z"
        fill="#27bdbb"
        stroke="#0f766e"
        strokeWidth="1.5"
      />
      <circle cx="40" cy="48" r="4" fill="#fff" />
    </svg>
  );
}

export function CheckoutPaymentShieldIcon(props: CheckoutIconProps) {
  return (
    <svg {...checkoutIconProps(props)}>
      <defs>
        <linearGradient id="checkout-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="100%" stopColor="#27bdbb" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="38" fill="#f0fdfa" />
      <path
        d="M40 14 L58 22 V38 C58 52 50 62 40 66 C30 62 22 52 22 38 V22 Z"
        fill="url(#checkout-shield)"
        stroke="#0f766e"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 40 L38 46 L50 32"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckoutOrderBoxIcon(props: CheckoutIconProps) {
  return (
    <svg {...checkoutIconProps(props)}>
      <defs>
        <linearGradient id="checkout-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="38" fill="#fffbeb" />
      <path
        d="M18 34 L40 22 L62 34 V54 C62 54 40 66 40 66 C40 66 18 54 18 54 Z"
        fill="url(#checkout-box)"
        stroke="#d97706"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M18 34 L40 46 L62 34" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M40 22 V46" stroke="#fff" strokeWidth="2" />
      <circle cx="58" cy="20" r="3" fill="#27bdbb" />
      <path d="M62 14 l3 0 l1.5 3 l-1.5-3 l3 0 l-3 0 l-1.5-3 l1.5 3z" fill="#0ea5e9" />
    </svg>
  );
}

export function CheckoutPromiseTrackingIcon(props: CheckoutIconProps) {
  return (
    <svg {...checkoutIconProps(props)}>
      <circle cx="40" cy="40" r="38" fill="#e0f2fe" />
      <rect x="14" y="28" width="36" height="24" rx="6" fill="#0a5aa8" />
      <rect x="38" y="22" width="18" height="14" rx="4" fill="#38bdf8" />
      <circle cx="22" cy="56" r="6" fill="#334155" />
      <circle cx="44" cy="56" r="6" fill="#334155" />
      <path
        d="M52 40 H68"
        stroke="#27bdbb"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
      <circle cx="72" cy="40" r="4" fill="#27bdbb" />
      <circle cx="60" cy="40" r="3" fill="#94a3b8" />
    </svg>
  );
}

export function CheckoutPromiseReturnsIcon(props: CheckoutIconProps) {
  return (
    <svg {...checkoutIconProps(props)}>
      <circle cx="40" cy="40" r="38" fill="#fce7f3" />
      <path
        d="M48 24 A18 18 0 1 0 52 46"
        fill="none"
        stroke="#fb7185"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M44 20 L52 24 L48 32"
        fill="none"
        stroke="#fb7185"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 46 C36 52 34 56 34 58 C34 60 46 60 46 58 C46 54 42 50 40 46 Z"
        fill="#f43f5e"
      />
    </svg>
  );
}

export function CheckoutPromiseSecureIcon(props: CheckoutIconProps) {
  return (
    <svg {...checkoutIconProps(props)}>
      <circle cx="40" cy="40" r="38" fill="#ecfdf5" />
      <rect x="28" y="36" width="24" height="20" rx="4" fill="#27bdbb" stroke="#0f766e" strokeWidth="2" />
      <path
        d="M32 36 V30 A8 8 0 0 1 48 30 V36"
        fill="none"
        stroke="#0f766e"
        strokeWidth="2"
      />
      <circle cx="40" cy="46" r="3" fill="#fff" />
      <path
        d="M52 28 L58 22 V36 C58 44 54 50 48 52"
        fill="none"
        stroke="#0a5aa8"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

type CheckoutHeroIllustrationProps = {
  className?: string;
  priority?: boolean;
};

/** Hero scene — file-based SVG for richer detail (Phase 1+ layout). */
export function CheckoutHeroIllustration({
  className,
  priority = false,
}: CheckoutHeroIllustrationProps) {
  const src = checkoutAssetUrl('reviewHeroDelivery');
  return (
    <Image
      src={src}
      alt=""
      width={960}
      height={540}
      priority={priority}
      className={className}
      aria-hidden
    />
  );
}

type CheckoutLoadingWatermarkProps = {
  className?: string;
};

export function CheckoutLoadingWatermark({ className }: CheckoutLoadingWatermarkProps) {
  const src = checkoutAssetUrl('stateReviewLoading');
  return (
    <Image
      src={src}
      alt=""
      width={960}
      height={540}
      className={className}
      aria-hidden
    />
  );
}
