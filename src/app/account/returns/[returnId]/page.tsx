import type { Metadata } from 'next';
import { ReturnDetailPageContent } from '@/features/returns/ReturnDetailPageContent';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ returnId: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { returnId } = await params;
  return buildPrivatePageMetadata('Return details', {
    description: 'View return pickup and refund progress.',
    path: `/account/returns/${returnId}`,
  });
}

export default async function ReturnDetailPage({ params }: PageProps) {
  const { returnId } = await params;
  return (
    <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <ReturnDetailPageContent returnId={returnId} />
    </main>
  );
}
