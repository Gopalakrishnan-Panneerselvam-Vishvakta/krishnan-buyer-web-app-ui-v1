import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPolicy } from '@/lib/bff/support/client';
import { renderSimpleMarkdown } from '@/lib/content/markdown';
import { buildPageMetadata } from '@/lib/seo/metadata';

const POLICY_META: Record<string, { title: string; path: string }> = {
  'privacy': { title: 'Privacy Policy', path: '/privacy' },
  terms: { title: 'Terms of Service', path: '/terms' },
  'shipping-policy': { title: 'Shipping Policy', path: '/help?policy=shipping-policy' },
  'returns-policy': { title: 'Returns & Refund Policy', path: '/help?policy=returns-policy' },
};

export async function PolicyPage({ slug }: { slug: string }) {
  const meta = POLICY_META[slug];
  if (!meta) notFound();

  const result = await getPolicy(slug).catch(() => null);
  if (!result) {
    return (
      <section className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">{meta.title}</h1>
        <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
          This policy is temporarily unavailable. Please check again soon or{' '}
          <Link href="/contact" className="font-semibold underline">
            contact support
          </Link>
          .
        </p>
      </section>
    );
  }

  const { policy } = result;
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{policy.title}</h1>
      <p className="mt-2 text-xs text-slate-500">
        Version {policy.version} · Effective{' '}
        {new Date(policy.effectiveAt).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </p>
      <div
        className="mt-8 space-y-4 text-sm leading-7 text-slate-700 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:text-lg [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
        dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(policy.bodyMarkdown) }}
      />
    </article>
  );
}

export function policyMetadata(slug: string) {
  const meta = POLICY_META[slug];
  return buildPageMetadata({
    title: meta?.title ?? 'Policy',
    description: `${meta?.title ?? 'Policy'} for Eythal shoppers.`,
    path: meta?.path ?? `/${slug}`,
  });
}
