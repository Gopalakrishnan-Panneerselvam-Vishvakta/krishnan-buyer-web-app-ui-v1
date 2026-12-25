import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailView } from '@/features/catalogue/product-detail/ProductDetailView';
import { ProductJsonLd } from '@/features/catalogue/product-detail/ProductJsonLd';
import { getProductPage } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { isIndexableSite } from '@/lib/seo/indexing';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const page = await getProductPage(slug);
    const primaryMedia =
      page.product.media.find((item) => item.primary) ?? page.product.media[0];
    return buildPageMetadata({
      title: `${page.product.title} — ${page.product.brand}`,
      description: page.product.description,
      path: `/products/${page.product.slug}`,
      image: primaryMedia?.url,
      noIndex: !isIndexableSite(),
    });
  } catch {
    return buildPageMetadata({
      title: 'Product',
      description: 'Product details on Eythal.',
      path: `/products/${slug}`,
    });
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;

  try {
    const page = await getProductPage(slug);
    return (
      <>
        <ProductJsonLd page={page} />
        <ProductDetailView page={page} />
      </>
    );
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    throw error;
  }
}
