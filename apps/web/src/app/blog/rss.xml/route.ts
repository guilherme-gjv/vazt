import { NextResponse } from 'next/server';
import { getClient } from '@/lib/apollo-client';
import { graphql } from '@/gql';

export const revalidate = 3600; // regenerate every hour

const RssPosts_Query = graphql(/* GraphQL */ `
  query RssPosts_Query {
    posts(first: 1000) {
      edges {
        node {
          databaseId
          title
          date
          modified
          excerpt
          content
          author {
            node {
              name
              email
            }
          }
        }
      }
    }
  }
`);

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const baseUrl =
    process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000';

  type Post = {
    databaseId: number;
    title: string | null;
    date: string | null;
    modified: string | null;
    excerpt: string | null;
    content: string | null;
    author: { node: { name: string | null; email: string | null } } | null;
  };

  let posts: Post[] = [];

  try {
    const { data } = await getClient().query({ query: RssPosts_Query });

    posts =
      data?.posts?.edges
        ?.map((edge) => edge?.node)
        .filter((node): node is NonNullable<typeof node> => node != null) ?? [];
  } catch {
    // silently degrade — feed still serves with empty entries
  }

  const feedUpdated =
    posts[0]?.modified ?? posts[0]?.date ?? new Date().toISOString();

  const entries = posts
    .map((post) => {
      const url = `${baseUrl}/posts/${post.databaseId}`;
      const updated = post.modified ?? post.date ?? new Date().toISOString();
      const author = post.author?.node;

      return `
    <entry>
      <id>${url}</id>
      <title type="html"><![CDATA[${post.title ?? ''}]]></title>
      <link href="${escapeXml(url)}"/>
      <updated>${new Date(updated).toISOString()}</updated>
      ${post.date ? `<published>${new Date(post.date).toISOString()}</published>` : ''}
      ${
        author?.name
          ? `<author>
        <name>${escapeXml(author.name)}</name>
        ${author.email ? `<email>${escapeXml(author.email)}</email>` : ''}
      </author>`
          : ''
      }
      ${
        post.excerpt
          ? `<summary type="html"><![CDATA[${post.excerpt}]]></summary>`
          : ''
      }
      ${
        post.content
          ? `<content type="html"><![CDATA[${post.content}]]></content>`
          : ''
      }
    </entry>`;
    })
    .join('');

  const feed = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${baseUrl}/</id>
  <title>JuncoSoft Blog</title>
  <subtitle>O Blog oficial da JuncoSoft.</subtitle>
  <updated>${new Date(feedUpdated).toISOString()}</updated>
  <link rel="alternate" href="${escapeXml(baseUrl)}/"/>
  <link rel="self" href="${escapeXml(baseUrl)}/blog/rss.xml"/>
  <icon>${escapeXml(baseUrl)}/favicon.ico</icon>
  <rights>JuncoSoft</rights>
  ${entries}
</feed>`;

  return new NextResponse(feed, {
    headers: {
      'Content-Type': 'application/atom+xml; charset=utf-8',
    },
  });
}
