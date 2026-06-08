import { getClient } from '@/lib/apollo-client';
import { SitemapPosts_QueryDocument } from '@/gql/graphql';
import { Metadata } from 'next';
import { PostMetadata_Query } from '@/components/pages/ViewPostPage/queries';
import { stripReadingTime } from '@/lib/utils/stripReadingTime';

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const { data } = await getClient().query({
      query: SitemapPosts_QueryDocument,
    });

    return (
      data?.posts?.edges
        ?.map((edge) => edge?.node)
        .filter((node): node is NonNullable<typeof node> => node != null)
        .map((node) => ({ id: String(node.databaseId) })) ?? []
    );
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  try {
    const { data } = await getClient().query({
      query: PostMetadata_Query,
      variables: { id },
    });

    const title: string = data?.post?.title ?? 'Post';
    const rawExcerpt: string = data?.post?.excerpt ?? '';
    const fullDescription = rawExcerpt
      ? stripReadingTime(rawExcerpt)
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
      : undefined;
    const description =
      fullDescription && fullDescription.length > 100
        ? fullDescription.slice(0, 100).trim() + '...'
        : fullDescription;

    return {
      title,
      description,
      openGraph: {
        type: 'article',
        title,
        ...(description && { description }),
      },
      twitter: {
        card: 'summary_large_image',
        title,
        ...(description && { description }),
      },
    };
  } catch {
    return {};
  }
}

export { default } from '@/components/pages/ViewPostPage';
