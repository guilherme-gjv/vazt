import { graphql } from '@/gql';

export const ViewPostTemplate_Query = graphql(/* GraphQL */ `
  query ViewPostTemplate_Query($id: ID!) {
    post(id: $id, idType: DATABASE_ID) {
      ...ViewPostSection_PostFragment
    }
  }
`);

export const PostMetadata_Query = graphql(/* GraphQL */ `
  query PostMetadata_Query($id: ID!) {
    post(id: $id, idType: DATABASE_ID) {
      title
      excerpt
    }
  }
`);
