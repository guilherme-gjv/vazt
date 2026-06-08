import { Injectable } from '@nestjs/common';
import { GetPostsResponse } from '../../../domain/interfaces/get-posts-response.interface';
import { IPostsByUserIdRequestService } from '../../../domain/services/posts-by-user-id-request.service';
import { PostConnection } from '../../../domain/interfaces/post-connection';

@Injectable()
export class PostsByUserIdRequestWordpressService
  implements IPostsByUserIdRequestService
{
  async getByUserId(userId: string): Promise<PostConnection> {
    const res = await fetch(`${process.env.WP_GRAPHQL_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.WP_APPLICATION_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
              query GetPosts($userId: ID!) {
                posts (where: { saveduserid: $userId }) {
                    edges {
                      cursor
                      node {
                        databaseId
                      }
                    }
                    pageInfo {
                      endCursor
                      hasNextPage
                    }
                  }
              }`,
        variables: {
          userId,
        },
      }),
    });

    const resJson = (await res.json()) as GetPostsResponse;

    return {
      edges: resJson.data.posts.edges.map((edge) => ({
        cursor: edge.cursor,
        node: { databaseId: Number(edge.node.databaseId) },
      })),
      nodes: resJson.data.posts.edges.map((edge) => ({
        databaseId: Number(edge.node.databaseId),
      })),
      pageInfo: {
        endCursor: resJson.data.posts.pageInfo.endCursor,
        hasNextPage: resJson.data.posts.pageInfo.hasNextPage,
      },
    };
  }
}
