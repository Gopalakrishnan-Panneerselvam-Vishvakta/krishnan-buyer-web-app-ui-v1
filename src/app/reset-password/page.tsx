import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ResetPasswordForm } from '@/features/auth/components/ResetPasswordForm';
import { BRAND_NAME } from '@/config/brand';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildPrivatePageMetadata('Reset password', {
    description: `Reset your ${BRAND_NAME} account password.`,
    path: '/reset-password',
  });
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">Loading…</div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
