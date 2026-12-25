import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BRAND_NAME } from '@/config/brand';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { HomePageContent } from '@/features/home/components/HomePageContent';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Shop home, furniture, electronics and more',
    description: `Discover furniture, electronics, kitchen essentials and more on ${BRAND_NAME} — enterprise-grade shopping with fast delivery.`,
    path: '/',
  });
}

function HomeLoading() {
  return (
    <div className="flex flex-col gap-6 py-4">
      <div className="h-10 animate-pulse rounded-lg bg-slate-200" />
      <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-48 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeLoading />}>
      <HomePageContent />
    </Suspense>
  );
}
