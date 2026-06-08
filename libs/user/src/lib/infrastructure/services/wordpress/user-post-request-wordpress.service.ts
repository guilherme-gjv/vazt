import { Injectable } from '@nestjs/common';
import { IUserPostRequestService } from '../../../domain/services/user-post-request.service';

@Injectable()
export class UserPostRequestWordpressService
  implements IUserPostRequestService
{
  async sync(input: {
    id: string;
    email: string;
    username: string;
  }): Promise<void> {
    const response = await fetch(`${process.env.WP_GRAPHQL_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.WP_APPLICATION_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
              mutation CreateUser($input: CreateUserInput!) {
                createUser(input: $input) {
                  user { email }
                }
              }
            `,
        variables: {
          input: {
            username: input.username,
            email: input.email,
            password: process.env.WP_DEFAULT_USER_PASSWORD,
            saveduserid: input.id,
            roles: ['author'],
          },
        },
      }),
    });

    if (!response.ok) {
      throw new Error(
        `WordPress user sync failed [HTTP ${response.status}]: ${await response.text()}`,
      );
    }

    const json = (await response.json()) as { errors?: unknown[] };
    if (json.errors?.length) {
      throw new Error(
        `WordPress user sync GraphQL error: ${JSON.stringify(json.errors)}`,
      );
    }
  }
}
