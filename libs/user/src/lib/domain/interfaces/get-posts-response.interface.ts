export interface GetPostsResponse {
  data: {
    posts: {
      edges: Array<{
        cursor?: string | null;
        node: {
          databaseId: number | string;
        };
      }>;
      pageInfo: {
        endCursor?: string | null;
        hasNextPage: boolean;
      };
    };
  };
}
