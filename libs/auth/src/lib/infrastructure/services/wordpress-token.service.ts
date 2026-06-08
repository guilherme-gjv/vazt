import { Inject, Injectable } from '@nestjs/common';
import {
  InjectEntityManager,
  RequestContext,
  SqlEntityManager,
} from '@desafiov3/database';
import { AccountEntity } from '../database/entities/account.entity';
import {
  type IWordpressAuthTokenService,
  WORDPRESS_AUTH_TOKEN,
} from '../../domain/services/wordpress-auth-token.service';

@Injectable()
export class WordpressTokenService {
  constructor(
    @InjectEntityManager('pg')
    private readonly em: SqlEntityManager,
    @Inject(WORDPRESS_AUTH_TOKEN)
    private readonly wordpressAuth: IWordpressAuthTokenService,
  ) {}

  async getToken(userId: string): Promise<string | null> {
    return RequestContext.create(this.em, async () => {
      const account = await this.em.findOne(AccountEntity, {
        providerId: 'wordpress',
        user: { id: userId },
      });

      if (!account?.accessToken) return null;

      const isExpired =
        !account.accessTokenExpiresAt ||
        account.accessTokenExpiresAt.getTime() <= Date.now();

      if (!isExpired) return account.accessToken;

      if (!account.refreshToken) return null;

      const newToken = await this.wordpressAuth.refreshToken(account.refreshToken);

      // Decode JWT exp claim to persist the new expiry
      const [, payload] = newToken.split('.');
      const { exp } = JSON.parse(
        Buffer.from(payload, 'base64').toString('utf-8'),
      ) as { exp: number };

      account.accessToken = newToken;
      account.accessTokenExpiresAt = new Date(exp * 1000);
      await this.em.flush();

      return newToken;
    });
  }
}
