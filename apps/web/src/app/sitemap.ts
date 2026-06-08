import type { MetadataRoute } from 'next';
import { getClient } from '@/lib/apollo-client';
import { graphql } from '@/gql';

const SitemapPosts_Query = graphql(/* GraphQL */ `
  query SitemapPosts_Query {
    posts(first: 1000) {
      edges {
        node {
          databaseId
          modified
        }
      }
    }
  }
`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000';

  let posts: { databaseId: number; modified: string | null }[] = [];

  try {
    const { data } = await getClient().query({ query: SitemapPosts_Query });

    posts =
      data?.posts?.edges
        ?.map((edge) => edge?.node)
        .filter((node): node is NonNullable<typeof node> => node != null) ?? [];
  } catch {
    // silently degrade — sitemap still serves static routes
  }

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/posts/${post.databaseId}`,
    lastModified: post.modified ? new Date(post.modified) : undefined,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...postEntries,
  ];
}
