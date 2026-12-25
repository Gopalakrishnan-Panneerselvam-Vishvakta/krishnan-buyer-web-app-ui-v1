import Link from 'next/link';
import { BrandLogo } from '@/components/brand/BrandLogo';
import {
  BRAND_DOMAIN,
  BRAND_NAME,
  COMPANY_CIN,
  COMPANY_LEGAL_NAME,
  SUPPORT_EMAIL,
} from '@/config/brand';
import { BackToTopButton } from './BackToTopButton';

type FooterVariant = 'default' | 'full-blue';

const TRUST_ITEMS = [
  {
    title: '14-Day Returns',
    subtitle: 'Risk-free shopping with easy returns.',
    icon: <ReturnsIcon />,
    accent: 'from-rose-400 to-pink-500',
    bg: 'bg-rose-50/70 ring-rose-100',
  },
  {
    title: 'Member Discounts',
    subtitle: 'Special prices for loyal customers.',
    icon: <GiftIcon />,
    accent: 'from-[var(--brand-accent)] to-teal-500',
    bg: 'bg-teal-50/70 ring-teal-100',
  },
  {
    title: '100% Authentic',
    subtitle: 'We guarantee authentic products.',
    icon: <ShieldIcon />,
    accent: 'from-amber-400 to-orange-400',
    bg: 'bg-amber-50/70 ring-amber-100',
  },
] as const;

const LINK_GROUPS = [
  {
    title: 'Customer Service',
    links: [
      { href: '/help', label: 'Help & FAQs' },
      { href: '/contact', label: 'Contact Eythal Support' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/terms', label: 'Terms of Service' },
      { href: '/privacy', label: 'Privacy Policy' },
    ],
  },
  {
    title: 'Help Center',
    links: [
      { href: '/account/orders', label: 'Order Information' },
      { href: '/account', label: 'Your Account' },
    ],
  },
] as const;

const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy notice' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Do not sell or share my personal information' },
] as const;

const SOCIAL_LINKS = [
  { href: 'https://facebook.com', label: 'Facebook', icon: <FacebookIcon /> },
  { href: 'https://x.com', label: 'X', icon: <XIcon /> },
  { href: 'https://instagram.com', label: 'Instagram', icon: <InstagramIcon /> },
  { href: 'https://youtube.com', label: 'YouTube', icon: <YouTubeIcon /> },
] as const;

const PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'UPI', 'RuPay'] as const;

export function Footer({ variant = 'default' }: { variant?: FooterVariant }) {
  const year = new Date().getFullYear();
  const isBlue = variant === 'full-blue';

  return (
    <footer
      className={`relative mt-auto overflow-hidden ${
        isBlue ? 'bg-[var(--brand-blue)] text-black' : 'bg-white text-slate-700'
      }`}
    >
      {!isBlue ? (
        <>
          <div className="footer-white-rainbow pointer-events-none absolute inset-0" aria-hidden />
          <FooterFloatingShapes />
        </>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_85%_70%,rgba(39,189,187,0.18),transparent_40%)]"
          aria-hidden
        />
      )}

      <section
        className={`relative z-10 border-b ${
          isBlue
            ? 'border-white/15 bg-[var(--brand-blue-dark)]/55'
            : 'border-sky-100/80 bg-[#dceef8]'
        }`}
      >
        <BackToTopButton
          className={`flex w-full items-center justify-center gap-2 py-3.5 text-sm font-bold text-black transition ${
            isBlue ? 'hover:bg-black/5' : 'hover:bg-[#d0e8f5]'
          }`}
        />
      </section>

      <section
        aria-label="Platform security"
        className={`relative z-10 border-y ${
          isBlue
            ? 'border-white/15 bg-white/10'
            : 'border-sky-100 bg-gradient-to-r from-sky-50 via-[#e8f3fb] to-sky-50'
        }`}
      >
        <div className="page-shell flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:gap-12 lg:gap-16">
          <div className="flex shrink-0 items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center ${
                isBlue ? 'text-black' : 'text-[var(--brand-blue)]'
              }`}
              aria-hidden
            >
              <MtlsShieldIcon checkFill={isBlue ? '#ffffff' : '#e8f3fb'} />
            </span>
            <div className="leading-tight">
              <p className={`text-base font-bold ${isBlue ? 'text-black' : 'text-slate-900'}`}>mTLS</p>
              <p
                className={`text-sm font-medium ${
                  isBlue ? 'text-black' : 'text-[var(--brand-accent-dark)]'
                }`}
              >
                End-to-end encrypted
              </p>
            </div>
          </div>
          <div className="min-w-0">
            <h3 className={`text-base font-bold ${isBlue ? 'text-black' : 'text-slate-900'}`}>
              mTLS — Service mesh encryption
            </h3>
            <p
              className={`mt-1.5 max-w-4xl text-sm leading-relaxed ${
                isBlue ? 'text-black/80' : 'text-slate-600'
              }`}
            >
              All internal service-to-service communication inside the Vishvakta platform is secured
              with mutual TLS. Every microservice presents a client certificate signed by
              Vishvakta&apos;s private certificate authority. Browser traffic to vishvakta.com is
              encrypted with TLS 1.3.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Shopping guarantees"
        className={`relative z-10 border-b ${isBlue ? 'border-white/15' : 'border-slate-100'}`}
      >
        <div className="page-shell grid gap-3 py-5 sm:grid-cols-3 sm:gap-4">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className={`flex items-center gap-3 rounded-2xl p-4 ring-1 ${
                isBlue ? 'bg-white/10 ring-white/20' : item.bg
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.accent} text-white shadow-sm`}
              >
                {item.icon}
              </span>
              <div className="min-w-0">
                <p className={`text-sm font-bold ${isBlue ? 'text-black' : 'text-slate-900'}`}>
                  {item.title}
                </p>
                <p className={`mt-0.5 text-xs ${isBlue ? 'text-black/75' : 'text-slate-600'}`}>
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10">
        <div className="page-shell py-10">
          <div className="grid gap-8 sm:p-1 lg:grid-cols-[1.1fr_1.4fr_0.9fr] lg:gap-0">
            <div className={`lg:pr-8 ${isBlue ? 'lg:border-r lg:border-white/15' : 'lg:border-r lg:border-slate-100'}`}>
              <div className="inline-flex items-center">
                <BrandLogo variant={isBlue ? 'dark' : 'default'} className="h-24 w-auto sm:h-28" />
              </div>
              <p
                className={`mt-4 max-w-xs text-sm leading-6 ${
                  isBlue ? 'text-black/80' : 'text-slate-600'
                }`}
              >
                Quality products at clear prices — secure checkout and fast delivery across India.{' '}
                {BRAND_DOMAIN} is a brand owned and operated by {COMPANY_LEGAL_NAME}.
              </p>
              <ul
                className={`mt-4 space-y-2.5 text-sm ${isBlue ? 'text-black/85' : 'text-slate-700'}`}
              >
                <li className="flex gap-2.5">
                  <PinIcon />
                  <span>
                    No.872, 1st Floor Nellikuppam Road, Guduvancherry, Chennai - 603202
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PhoneIcon />
                  <a
                    href="tel:+919600391200"
                    className={`font-medium ${
                      isBlue
                        ? 'text-black hover:text-black/70'
                        : 'text-slate-900 hover:text-[var(--brand-blue)]'
                    }`}
                  >
                    +91 96003 91200
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MailIcon />
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className={`font-medium ${
                      isBlue
                        ? 'text-black hover:text-black/70'
                        : 'text-slate-900 hover:text-[var(--brand-blue)]'
                    }`}
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <AppStoreBadge />
                <PlayStoreBadge />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PAYMENTS.map((label) => (
                  <span
                    key={label}
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                      isBlue
                        ? 'border-black/20 bg-white/25 text-black'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-3 lg:px-8">
              {LINK_GROUPS.map((group) => (
                <div key={group.title}>
                  <h2
                    className={`text-sm font-bold uppercase tracking-wide ${
                      isBlue ? 'text-black' : 'text-[var(--brand-blue)]'
                    }`}
                  >
                    {group.title}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className={`inline-flex items-center gap-1.5 text-sm transition ${
                            isBlue
                              ? 'text-black/85 hover:text-black'
                              : 'text-slate-700 hover:text-[var(--brand-accent-dark)]'
                          }`}
                        >
                          <ChevronIcon />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {group.title === 'Help Center' ? (
                    <div className="mt-5 flex gap-2">
                      {SOCIAL_LINKS.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition ${
                            isBlue
                              ? 'border-black/25 bg-white/30 text-black hover:border-black/40 hover:bg-white/50'
                              : 'border-slate-200 bg-white text-[var(--brand-blue)] hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white'
                          }`}
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <div
              className={`relative min-h-[240px] overflow-hidden rounded-2xl ring-1 lg:ml-0 ${
                isBlue
                  ? 'bg-white/10 ring-white/20'
                  : 'bg-gradient-to-br from-sky-50 via-amber-50 to-rose-50 ring-slate-200/80'
              }`}
            >
              <FooterHomeIllustration />
              <p
                className={`pointer-events-none absolute bottom-4 left-1/2 z-10 w-[88%] -translate-x-1/2 rounded-full px-3 py-2.5 text-center text-xs font-semibold shadow-sm backdrop-blur-sm ${
                  isBlue
                    ? 'bg-white/90 text-black'
                    : 'bg-white/95 text-slate-700'
                }`}
              >
                Made for homes you love
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`relative z-10 border-t ${
          isBlue ? 'border-white/15 bg-[var(--brand-blue-dark)]/40' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="page-shell flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
          <div
            className={`text-center text-xs leading-relaxed sm:max-w-xl sm:text-left ${
              isBlue ? 'text-black/75' : 'text-slate-600'
            }`}
          >
            <p>
              &copy; {year} {COMPANY_LEGAL_NAME} · CIN {COMPANY_CIN}
            </p>
            <p className="mt-1">
              {BRAND_DOMAIN} is a brand owned and operated by {COMPANY_LEGAL_NAME}.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:items-end">
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-end">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-xs ${
                      isBlue
                        ? 'text-black/75 hover:text-black'
                        : 'text-slate-600 hover:text-[var(--brand-blue)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p
              className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:justify-end ${
                isBlue ? 'text-black/75' : 'text-slate-600'
              }`}
            >
              <span>
                Country{' '}
                <span className={`font-semibold ${isBlue ? 'text-black' : 'text-slate-800'}`}>
                  India
                </span>
              </span>
              <span className={isBlue ? 'text-black/40' : 'text-slate-300'} aria-hidden>
                ·
              </span>
              <span>
                Language{' '}
                <span className={`font-semibold ${isBlue ? 'text-black' : 'text-slate-800'}`}>
                  English
                </span>
              </span>
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}

function MtlsShieldIcon({ checkFill }: { checkFill: string }) {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2.5l7 3v5.8c0 4.4-2.9 8.4-7 9.7-4.1-1.3-7-5.3-7-9.7V5.5l7-3z"
        fill="currentColor"
      />
      <path
        d="M10.2 12.1l-1.7-1.7-1.1 1.1 2.8 2.8 5.2-5.2-1.1-1.1-4.1 4.1z"
        fill={checkFill}
      />
    </svg>
  );
}

function FooterFloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <span className="footer-float absolute left-[5%] top-[16%] h-24 w-24 rounded-full bg-rose-200/25 blur-2xl" />
      <span className="footer-float-delay absolute right-[7%] top-[20%] h-20 w-20 rounded-full bg-sky-200/30 blur-2xl" />
      <span className="footer-float absolute bottom-[28%] left-[18%] h-16 w-16 rounded-full bg-amber-200/30 blur-2xl" />
      <span className="footer-float-delay absolute bottom-[22%] right-[14%] h-28 w-28 rounded-full bg-violet-200/20 blur-2xl" />
    </div>
  );
}

function FooterHomeIllustration() {
  return (
    <div className="relative mx-auto flex h-full min-h-[200px] w-full items-center justify-center p-5" aria-hidden>
      {/* Soft backdrop blobs */}
      <span className="absolute left-[10%] top-[12%] h-16 w-16 rounded-full bg-rose-200/45" />
      <span className="absolute right-[8%] top-[18%] h-14 w-14 rounded-full bg-sky-200/50" />
      <span className="absolute bottom-[22%] left-[18%] h-12 w-12 rounded-full bg-amber-200/50" />

      {/* Cozy home scene — no signup messaging */}
      <svg
        className="relative z-[1] h-[168px] w-full max-w-[220px]"
        viewBox="0 0 220 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* House body */}
        <rect x="48" y="78" width="124" height="72" rx="6" fill="#fff" stroke="#0a5aa8" strokeWidth="2.5" />
        {/* Roof */}
        <path d="M40 82 L110 28 L180 82 Z" fill="#27bdbb" stroke="#1fa8a6" strokeWidth="2" strokeLinejoin="round" />
        {/* Chimney */}
        <rect x="148" y="38" width="16" height="28" rx="2" fill="#0a5aa8" />
        {/* Door */}
        <rect x="96" y="108" width="28" height="42" rx="3" fill="#0a5aa8" />
        <circle cx="118" cy="130" r="2.2" fill="#fbbf24" />
        {/* Windows */}
        <rect x="60" y="96" width="24" height="22" rx="2" fill="#e0f2fe" stroke="#0a5aa8" strokeWidth="1.8" />
        <path d="M72 96v22M60 107h24" stroke="#0a5aa8" strokeWidth="1.2" />
        <rect x="136" y="96" width="24" height="22" rx="2" fill="#e0f2fe" stroke="#0a5aa8" strokeWidth="1.8" />
        <path d="M148 96v22M136 107h24" stroke="#0a5aa8" strokeWidth="1.2" />
        {/* Plant pot left */}
        <ellipse cx="34" cy="142" rx="10" ry="4" fill="#86efac" opacity="0.7" />
        <path d="M28 142h12l-2 12h-8z" fill="#f59e0b" />
        <path d="M34 128c-4 4-6 10-4 14 4-2 8-2 10 0 2-4 0-10-4-14z" fill="#22c55e" />
        {/* Package / delivered box */}
        <rect x="178" y="118" width="28" height="22" rx="2" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
        <path d="M178 126h28M192 118v22" stroke="#d97706" strokeWidth="1.5" />
        {/* Sparkles */}
        <circle cx="52" cy="48" r="3" fill="#fbbf24" />
        <circle cx="172" cy="52" r="2.5" fill="#fb7185" />
        <circle cx="110" cy="18" r="2" fill="#27bdbb" />
      </svg>
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden className="opacity-70">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ReturnsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 14L4 9l5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 20v-7a4 4 0 00-4-4H4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="8" width="18" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v13M3 12h18" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden>
      <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <path
        d="M6.5 3.5l2.8 2.8a1 1 0 010 1.4L7.8 9.2a12 12 0 007 7l1.5-1.5a1 1 0 011.4 0l2.8 2.8a1 1 0 010 1.4l-1.6 1.6c-.7.7-1.8.9-2.7.5A18 18 0 013.5 7.1c-.4-.9-.2-2 .5-2.7L5.1 3.5a1 1 0 011.4 0z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.2 3H21l-6.6 7.5L22 21h-6.2l-4.3-5.4L6 21H3.2l7-8L2 3h6.3l3.9 5L18.2 3zm-1.1 16h1.7L7 4.9H5.2L17.1 19z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23 12.2s0-3.4-.4-5c-.2-1-.9-1.7-1.8-1.9C18.9 5 12 5 12 5s-6.9 0-8.8.3c-.9.2-1.6.9-1.8 1.9C1 8.8 1 12.2 1 12.2s0 3.4.4 5c.2 1 .9 1.7 1.8 1.9 1.9.3 8.8.3 8.8.3s6.9 0 8.8-.3c.9-.2 1.6-.9 1.8-1.9.4-1.6.4-5 .4-5zM9.8 15.5v-6.6l5.8 3.3-5.8 3.3z" />
    </svg>
  );
}

function AppStoreBadge() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-2.5 py-1.5 text-white shadow-sm"
      aria-label="Download on the App Store"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1-.1 1.5-.7 2.8-.7s1.6.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.1 0-2.3-.9-2.3-3.7zM14.8 6.3c.6-.7 1-1.7.9-2.7-.9.1-1.9.6-2.5 1.3-.6.6-1.1 1.6-1 2.6 1 .1 1.9-.5 2.6-1.2z" />
      </svg>
      <span className="leading-tight">
        <span className="block text-[8px] uppercase text-white/70">Download on the</span>
        <span className="block text-[11px] font-semibold">App Store</span>
      </span>
    </a>
  );
}

function PlayStoreBadge() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-2.5 py-1.5 text-white shadow-sm"
      aria-label="Get it on Google Play"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M3.6 2.3l11.2 8.1-2.7 2.7L3.6 2.3zm0 19.4l8.5-8.8 2.7 2.7L3.6 21.7zM14.3 11.5L20.4 7c.5-.3 1.1.1 1.1.7v8.6c0 .6-.6 1-1.1.7l-6.1-4.5z" />
      </svg>
      <span className="leading-tight">
        <span className="block text-[8px] uppercase text-white/70">Get it on</span>
        <span className="block text-[11px] font-semibold">Google Play</span>
      </span>
    </a>
  );
}
