import { graphql } from '@/gql';

export const GetPostsQuery = graphql(`
  query GetPosts($first: Int!, $after: String) {
    ...PostsFeedContent_QueryFragment
  }
`);
