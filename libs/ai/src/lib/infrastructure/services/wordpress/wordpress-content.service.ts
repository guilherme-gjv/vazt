import { Injectable, Logger } from '@nestjs/common';
import type { IWordpressContentService } from '../../../domain/services/wordpress-content.service';

@Injectable()
export class WordpressContentService implements IWordpressContentService {
  private readonly logger = new Logger(WordpressContentService.name);

  private async gql(
    query: string,
    variables: Record<string, unknown>,
  ): Promise<void> {
    const url = process.env['WP_GRAPHQL_URL'];
    const token = process.env['WP_APPLICATION_TOKEN'];

    if (!url || !token) {
      this.logger.warn(
        'WP_GRAPHQL_URL or WP_APPLICATION_TOKEN not set — skipping deletion',
      );
      return;
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${token}`,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) {
      this.logger.error(`WordPress GraphQL request failed: ${res.status}`);
    }
  }

  async deletePost(id: string): Promise<void> {
    await this.gql(
      `mutation DeletePost($id: ID!) {
         deletePost(input: { id: $id, forceDelete: true }) { deletedId }
       }`,
      { id },
    );
  }

  async deleteCategory(id: string): Promise<void> {
    await this.gql(
      `mutation DeleteCategory($id: ID!) {
         deleteCategory(input: { id: $id }) { deletedId }
       }`,
      { id },
    );
  }
}
