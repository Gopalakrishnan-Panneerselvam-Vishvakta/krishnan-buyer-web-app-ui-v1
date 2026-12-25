'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import type {
  ProductReplacementPolicyView,
  ProductServiceSupportView,
} from '@/lib/bff/catalogue/types';

type ProductSupportStripProps = {
  service: ProductServiceSupportView | null;
  replacement: ProductReplacementPolicyView | null;
  packageContents: string[];
  reportIssueHref: string;
};

/**
 * Premium support & delivery band — calm logistics feel, clear next steps.
 */
export function ProductSupportStrip({
  service,
  replacement,
  packageContents,
  reportIssueHref,
}: ProductSupportStripProps) {
  const [policyOpen, setPolicyOpen] = useState(false);
  const hasPackage = packageContents.length > 0 || Boolean(reportIssueHref);
  if (!service && !replacement && !hasPackage) return null;

  const columns = [service, replacement, hasPackage].filter(Boolean).length;

  return (
    <section
      id="pdp-service-support"
      aria-labelledby="pdp-service-title"
      className="scroll-mt-28"
    >
      <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-slate-900 via-[var(--brand-blue)] to-[#0c4a6e] shadow-md ring-1 ring-slate-900/10">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <span className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[var(--brand-accent)]/20 blur-3xl" />
          <span className="absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <span
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(135deg, transparent 40%, white 41%, white 42%, transparent 43%), linear-gradient(45deg, transparent 48%, white 49%, white 50%, transparent 51%)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        <div className="relative z-10 px-4 py-6 sm:px-5 sm:py-7 lg:px-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-r-full bg-[var(--brand-accent)] py-1 pl-3.5 pr-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-sm">
                  Doorstep care
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  Install · replace · unpack
                </span>
              </div>
              <h2
                id="pdp-service-title"
                className="mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                Support &amp; delivery care
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-white/75">
                Installation help, replacement cover, and what arrives with your order — so delivery
                day feels handled.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/90 backdrop-blur-sm">
              <TruckMiniIcon />
              Tracked to your door
            </div>
          </div>

          <div
            className={`grid gap-3 ${
              columns >= 3
                ? 'lg:grid-cols-3'
                : columns === 2
                  ? 'lg:grid-cols-2'
                  : 'lg:grid-cols-1'
            }`}
          >
            {service ? (
              <SupportCard
                icon={<WrenchIcon />}
                iconTone="bg-sky-100 text-sky-800"
                title={service.title}
                badge={
                  service.installationAvailable ? 'Installation available' : 'Support available'
                }
                badgeTone={
                  service.installationAvailable
                    ? 'bg-emerald-50 text-emerald-800 ring-emerald-200/80'
                    : 'bg-slate-50 text-slate-600 ring-slate-200'
                }
              >
                <p className="text-sm leading-relaxed text-slate-600">{service.summary}</p>
                {service.items.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {service.items.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                        <span
                          aria-hidden
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[10px] font-bold text-sky-700 ring-1 ring-sky-100"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </SupportCard>
            ) : null}

            {replacement ? (
              <SupportCard
                icon={<ShieldReplaceIcon />}
                iconTone="bg-emerald-100 text-emerald-800"
                title={replacement.title}
                badge={replacement.periodLabel}
                badgeTone="bg-emerald-50 text-emerald-800 ring-emerald-200/80"
                titleId="pdp-replacement-title"
              >
                {replacement.rows[0] ? (
                  <p className="text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">{replacement.rows[0].reason}</span>
                    {' · '}
                    {replacement.rows[0].periodLabel}
                  </p>
                ) : (
                  <p className="text-sm leading-relaxed text-slate-600">
                    Easy replacement support when something arrives wrong or defective.
                  </p>
                )}
                <button
                  type="button"
                  aria-expanded={policyOpen}
                  onClick={() => setPolicyOpen((prev) => !prev)}
                  className="mt-3 text-xs font-bold text-[var(--brand-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
                >
                  {policyOpen ? 'Hide replacement policy' : 'See full replacement policy'}
                </button>
              </SupportCard>
            ) : null}

            {hasPackage ? (
              <SupportCard
                icon={<PackageIcon />}
                iconTone="bg-amber-100 text-amber-900"
                title="What's in the box"
                titleId="pdp-package-title"
              >
                {packageContents.length > 0 ? (
                  <ul className="space-y-2">
                    {packageContents.slice(0, 4).map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-600">
                    Package contents will be listed after dispatch.
                  </p>
                )}
                {reportIssueHref ? (
                  <Link
                    href={reportIssueHref}
                    className="mt-3 inline-block text-xs font-bold text-[var(--brand-link)] hover:underline"
                  >
                    Report an issue with this product
                  </Link>
                ) : null}
              </SupportCard>
            ) : null}
          </div>

          {policyOpen && replacement ? (
            <div className="mt-3 space-y-4 rounded-xl border border-white/15 bg-white/95 p-5 shadow-sm backdrop-blur-sm">
              {replacement.rows.length > 0 ? (
                <div className="overflow-hidden rounded-xl ring-1 ring-slate-200/80">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-4 py-3 font-bold">Reason</th>
                        <th className="px-4 py-3 font-bold">Period</th>
                        <th className="hidden px-4 py-3 font-bold md:table-cell">Policy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {replacement.rows.map((row) => (
                        <tr key={row.reason}>
                          <td className="px-4 py-3 font-semibold text-slate-900">{row.reason}</td>
                          <td className="px-4 py-3 text-slate-600">{row.periodLabel}</td>
                          <td className="hidden px-4 py-3 text-slate-600 md:table-cell">
                            {row.policy}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              <div className="grid gap-3 text-sm leading-6 text-slate-600 md:grid-cols-2">
                {replacement.verification ? (
                  <p className="rounded-xl bg-amber-50/80 p-4 ring-1 ring-amber-100">
                    <span className="block font-bold text-slate-900">Verification</span>
                    {replacement.verification}
                  </p>
                ) : null}
                {replacement.instructions ? (
                  <p className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
                    <span className="block font-bold text-slate-900">Before pickup</span>
                    {replacement.instructions}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function SupportCard({
  icon,
  iconTone,
  title,
  titleId,
  badge,
  badgeTone,
  children,
}: {
  icon: ReactNode;
  iconTone: string;
  title: string;
  titleId?: string;
  badge?: string;
  badgeTone?: string;
  children: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl bg-white p-5 shadow-[0_10px_28px_rgba(2,16,36,0.18)] ring-1 ring-white/40">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconTone}`}
          >
            {icon}
          </span>
          <h3 id={titleId} className="pt-1.5 text-sm font-bold leading-snug text-slate-950">
            {title}
          </h3>
        </div>
        {badge ? (
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${badgeTone ?? 'bg-slate-50 text-slate-600 ring-slate-200'}`}
          >
            {badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
    </article>
  );
}

function TruckMiniIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5">
      <path d="M2.5 12.5h8.5V6H2.5v6.5z" strokeLinejoin="round" />
      <path d="M11 9h3.2l2.3 2.3V12.5H11V9z" strokeLinejoin="round" />
      <circle cx="5.5" cy="14.2" r="1.3" />
      <circle cx="14.2" cy="14.2" r="1.3" />
    </svg>
  );
}

function WrenchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
      <path
        d="M14.7 6.3a4 4 0 0 0-5.6 5.6L4 17l3 3 5.1-5.1a4 4 0 0 0 5.6-5.6l-2.5 2.5-2.5-2.5 2.5-2.5z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldReplaceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
      <path
        d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5">
      <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" strokeLinejoin="round" />
      <path d="M3.5 8.5L12 13l8.5-4.5M12 13v9" strokeLinecap="round" />
    </svg>
  );
}
