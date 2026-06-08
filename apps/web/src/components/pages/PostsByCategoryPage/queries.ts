import { graphql } from '@/gql';

export const GetPostsByCategory = graphql(`
  query GetPostsByCategory($id: ID!, $first: Int!, $after: String) {
    category(id: $id, idType: DATABASE_ID) {
      ...CategoryTemplate_CategoryFragment
      posts(first: $first, after: $after) {
        ...CategoryTemplate_PostsFragment
      }
    }
  }
`);
