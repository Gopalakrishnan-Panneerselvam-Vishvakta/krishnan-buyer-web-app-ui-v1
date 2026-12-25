import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { BRAND_NAME } from '@/config/brand';
import { getSession } from '@/lib/bff/session/client';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildPrivatePageMetadata('Sign in', {
    description: `Sign in to your ${BRAND_NAME} account.`,
    path: '/login',
  });
}

export default async function LoginPage() {
  let alreadySignedIn = false;
  try {
    const session = await getSession();
    alreadySignedIn = session.authenticated;
  } catch {
    // Session service unavailable — still show the form.
  }

  if (alreadySignedIn) {
    redirect('/account');
  }

  return (
    <Suspense fallback={<div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}
