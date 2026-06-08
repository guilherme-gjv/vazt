import { Inject, Injectable } from '@nestjs/common';
import { WordpressTokenService } from '@desafiov3/auth';
import {
  type ISubgraphCredentialsService,
  type MutableHeaders,
} from './subgraph-credentials.interface';

/**
 * Decides which outbound credentials/headers each subgraph receives.
 * Transport policy — lives in the gateway, not the auth domain.
 */
@Injectable()
export class SubgraphCredentialsService implements ISubgraphCredentialsService {
  constructor(
    @Inject(WordpressTokenService)
    private readonly wordpressTokenService: WordpressTokenService,
  ) {}

  async apply(
    subgraph: string,
    userId: string | null,
    headers: Record<string, string>,
    outbound: MutableHeaders | undefined,
  ): Promise<void> {
    if (!outbound) {
      return;
    }

    if (subgraph === 'posts') {
      // Exchange resolved user for a WordPress JWT
      const wpToken = userId
        ? await this.wordpressTokenService.getToken(userId)
        : null;

      if (wpToken) {
        outbound.set('Authorization', `Bearer ${wpToken}`);
        if (headers.cookie) outbound.set('cookie', headers.cookie);
        return;
      }
      // No token → WordPress handles as anonymous (public reads)
    }

    // Forward user identity and session cookie to all other subgraphs
    if (userId) {
      outbound.set('x-user-id', userId);
    }
    if (headers.cookie) {
      outbound.set('cookie', headers.cookie);
    }
  }
}
