import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ILoginResponse } from '../../../domain/interfaces/login-response.interface';
import { ILoginRequestService } from '../../../domain/services/login-request.service';

@Injectable()
export class LoginRequestWordpressService implements ILoginRequestService {
  constructor(@Inject(JwtService) private readonly jwtService: JwtService) {}

  async login(username: string): Promise<ILoginResponse> {
    const res = await fetch(`${process.env.WP_GRAPHQL_URL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${process.env.WP_APPLICATION_TOKEN}`,
      },
      body: JSON.stringify({
        query: `
          mutation Login($input: LoginInput!) {
            login(input: $input) {
              authToken
              refreshToken
            }
          }
        `,
        variables: {
          input: {
            username,
            password: process.env.WP_DEFAULT_USER_PASSWORD,
          },
        },
      }),
    });

    const result = (await res.json()) as {
      data: { login: { authToken: string; refreshToken: string } };
    };

    const decodedToken = this.jwtService.decode(result.data.login.authToken) as {
      exp: number;
    };

    return { ...result.data.login, expiresAt: decodedToken.exp * 1000 };
  }
}
