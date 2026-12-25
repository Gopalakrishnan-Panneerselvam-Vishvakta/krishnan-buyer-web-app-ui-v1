import { notFound, redirect } from 'next/navigation';
import { getHelpArticle, getHelpCategory } from '@/lib/bff/support/client';
import { buildPageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ topic: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { topic } = await params;
  const article = await getHelpArticle(topic).catch(() => null);
  if (article) {
    return buildPageMetadata({
      title: article.article.title,
      description: article.article.summary,
      path: `/help/${topic}`,
    });
  }
  const category = await getHelpCategory(topic).catch(() => null);
  if (category) {
    return buildPageMetadata({
      title: category.category.title,
      description: category.category.description,
      path: `/help/${topic}`,
    });
  }
  return buildPageMetadata({
    title: 'Help topic',
    description: 'Eythal help centre',
    path: `/help/${topic}`,
  });
}

/** Legacy /help/:topic URLs → single-page help with accordion pre-opened. */
export default async function HelpTopicPage({ params }: PageProps) {
  const { topic } = await params;

  if (topic === 'returns-policy' || topic === 'shipping-policy') {
    redirect(`/help?policy=${encodeURIComponent(topic)}`);
  }

  const articleResult = await getHelpArticle(topic).catch(() => null);
  if (articleResult) {
    redirect(`/help?article=${encodeURIComponent(topic)}`);
  }

  const categoryResult = await getHelpCategory(topic).catch(() => null);
  if (categoryResult) {
    redirect(`/help?category=${encodeURIComponent(topic)}`);
  }

  notFound();
}
