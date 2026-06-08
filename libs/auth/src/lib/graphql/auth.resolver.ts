import { Resolver, Query, Context } from '@nestjs/graphql';
import { UnauthorizedException } from '@nestjs/common';
import {
  OptionalAuth,
  Session,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import type { BetterAuthInstance } from '../infrastructure/factories/better-auth.factory';

@Resolver()
export class AuthResolver {
  // The global better-auth AuthGuard only accepts a session cookie, but the
  // OAuth/MCP flow reaches this internal subgraph through the gateway with no
  // cookie. @OptionalAuth() skips the guard so the request gets through, and we
  // enforce identity here from one of two sources:
  //   - browser: the better-auth session cookie, exposed via @Session()
  //   - OAuth/MCP: the gateway-verified `x-user-id` header (it verifies the
  //     Bearer access token, then forwards the resolved user id).
  // `me` returns the `User` federation entity, which only needs its `id` key —
  // other subgraphs resolve the remaining fields (e.g. `posts`) by reference.
  @OptionalAuth()
  @Query('me')
  async me(
    @Session() session: UserSession<BetterAuthInstance>,
    @Context() ctx: { req: { headers: Record<string, string | undefined> } },
  ) {
    if (session?.user) {
      return session.user;
    }

    const userId = ctx.req.headers['x-user-id'];
    if (userId) {
      return { id: userId };
    }

    throw new UnauthorizedException('Invalid session');
  }
}
