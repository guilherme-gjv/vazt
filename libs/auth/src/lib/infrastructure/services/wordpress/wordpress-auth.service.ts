import { Injectable } from '@nestjs/common';
import { IWordpressAuthTokenService } from '../../../domain/services/wordpress-auth-token.service';

@Injectable()
export class WordpressAuthService implements IWordpressAuthTokenService {
  async refreshToken(refreshToken: string): Promise<string> {
    const res = await fetch(`${process.env.WP_GRAPHQL_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.WP_APPLICATION_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
          mutation RefreshToken($refreshToken: String!) {
            refreshJwtAuthToken(input: { jwtRefreshToken: $refreshToken }) {
              authToken
            }
          }
        `,
        variables: { refreshToken },
      }),
    });

    const result = (await res.json()) as {
      data: { refreshJwtAuthToken: { authToken: string } };
    };

    return result.data.refreshJwtAuthToken.authToken;
  }
}
