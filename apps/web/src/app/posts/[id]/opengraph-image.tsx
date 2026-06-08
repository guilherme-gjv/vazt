import { ImageResponse } from 'next/og';
import { graphql } from '@/gql';
import { getClient } from '@/lib/apollo-client';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

const OgImage_Query = graphql(/* GraphQL */ `
  query OgImage_Query($id: ID!) {
    post(id: $id, idType: DATABASE_ID) {
      title
      featuredImage {
        node {
          sourceUrl
        }
      }
    }
  }
`);

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let imageUrl: string | null = null;

  try {
    const { data } = await getClient().query({
      query: OgImage_Query,
      variables: { id },
    });
    imageUrl = data?.post?.featuredImage?.node?.sourceUrl ?? null;
  } catch {
    // fall through to default
  }

  const src =
    imageUrl ?? 'https://blog.juncosoft.com/images/default_featured_image.png';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundImage: `url(${src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
    ),
    { ...size },
  );
}
