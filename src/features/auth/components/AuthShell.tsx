import { BrandLogo } from '@/components/brand/BrandLogo';

/** Bare full-page shell shared by /login and /reset-password. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-amber-50/60 to-rose-50">
      <AuthBackdrop />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:gap-12 lg:px-8">
        {/* Brand panel — big logo with the scene centered beneath it */}
        <div className="flex w-full max-w-xl flex-col items-center text-center lg:max-w-4xl">
          {/* Transparent logo sits directly on the gradient — no white backdrop */}
          <BrandLogo variant="light" className="h-auto w-full max-w-[36rem] sm:max-w-[44rem] lg:max-w-[56rem]" priority />
          <div className="-mt-2 hidden lg:block">
            <AuthHomeIllustration />
          </div>
          <p className="mt-2 hidden text-lg font-semibold text-slate-700 sm:block lg:text-xl">
            Made for homes you love
          </p>
          <p className="mt-1.5 hidden max-w-sm text-sm text-slate-500 lg:block">
            Sign in to pick up where you left off — your wishlist, orders, and cozy finds are waiting.
          </p>
        </div>

        <div className="w-full max-w-md shrink-0">{children}</div>
      </div>
    </div>
  );
}

/** Soft feel-good backdrop aligned with the home page palette. */
function AuthBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <span className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      <span className="absolute -right-20 top-1/4 h-64 w-64 rounded-full bg-rose-200/40 blur-3xl" />
      <span className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />

      <svg
        className="absolute bottom-0 left-0 w-full text-sky-100/80"
        viewBox="0 0 1440 180"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 120 C240 60 480 180 720 120 C960 60 1200 160 1440 100 L1440 180 L0 180 Z"
          fill="currentColor"
        />
      </svg>

      {/* Scattered sparkles */}
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <circle cx="12%" cy="20%" r="4" fill="#fbbf24" opacity="0.5" />
        <circle cx="86%" cy="14%" r="3" fill="#fb7185" opacity="0.45" />
        <circle cx="70%" cy="8%" r="2.5" fill="#27bdbb" opacity="0.5" />
        <circle cx="30%" cy="10%" r="2.5" fill="#0a5aa8" opacity="0.3" />
        <circle cx="92%" cy="60%" r="3.5" fill="#fbbf24" opacity="0.4" />
        <circle cx="6%" cy="70%" r="3" fill="#27bdbb" opacity="0.4" />
      </svg>
    </div>
  );
}

/** Cozy home scene matching the footer illustration style. */
function AuthHomeIllustration() {
  return (
    <div className="relative" aria-hidden>
      <span className="absolute -left-4 top-2 h-14 w-14 rounded-full bg-rose-200/50" />
      <span className="absolute -right-2 top-8 h-12 w-12 rounded-full bg-sky-200/60" />
      <span className="absolute bottom-4 left-10 h-10 w-10 rounded-full bg-amber-200/60" />

      <svg
        className="relative z-[1] h-[190px] w-auto"
        viewBox="0 0 220 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="48" y="78" width="124" height="72" rx="6" fill="#fff" stroke="#0a5aa8" strokeWidth="2.5" />
        <path d="M40 82 L110 28 L180 82 Z" fill="#27bdbb" stroke="#1fa8a6" strokeWidth="2" strokeLinejoin="round" />
        <rect x="148" y="38" width="16" height="28" rx="2" fill="#0a5aa8" />
        <rect x="96" y="108" width="28" height="42" rx="3" fill="#0a5aa8" />
        <circle cx="118" cy="130" r="2.2" fill="#fbbf24" />
        <rect x="60" y="96" width="24" height="22" rx="2" fill="#e0f2fe" stroke="#0a5aa8" strokeWidth="1.8" />
        <path d="M72 96v22M60 107h24" stroke="#0a5aa8" strokeWidth="1.2" />
        <rect x="136" y="96" width="24" height="22" rx="2" fill="#e0f2fe" stroke="#0a5aa8" strokeWidth="1.8" />
        <path d="M148 96v22M136 107h24" stroke="#0a5aa8" strokeWidth="1.2" />
        <ellipse cx="34" cy="142" rx="10" ry="4" fill="#86efac" opacity="0.7" />
        <path d="M28 142h12l-2 12h-8z" fill="#f59e0b" />
        <path d="M34 128c-4 4-6 10-4 14 4-2 8-2 10 0 2-4 0-10-4-14z" fill="#22c55e" />
        <rect x="178" y="118" width="28" height="22" rx="2" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
        <path d="M178 126h28M192 118v22" stroke="#d97706" strokeWidth="1.5" />
        <circle cx="52" cy="48" r="3" fill="#fbbf24" />
        <circle cx="172" cy="52" r="2.5" fill="#fb7185" />
        <circle cx="110" cy="18" r="2" fill="#27bdbb" />
      </svg>
    </div>
  );
}
