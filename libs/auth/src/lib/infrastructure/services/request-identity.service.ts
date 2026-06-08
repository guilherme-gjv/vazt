import { Inject, Injectable } from '@nestjs/common';
import { AuthService } from '@thallesp/nestjs-better-auth';
import { verifyAccessToken } from 'better-auth/oauth2';
import { IRequestIdentityService } from '../../domain/services/request-identity.service';

@Injectable()
export class RequestIdentityService implements IRequestIdentityService {
  constructor(
    @Inject(AuthService)
    private readonly authService: AuthService,
  ) {}

  async resolve(headers: Record<string, string>): Promise<string | null> {
    // 1. Resolve user from session cookie (browser)
    const session = await this.authService.api.getSession({ headers });
    if (session?.user?.id) {
      return session.user.id;
    }

    // 2. Fall back to OAuth2 Bearer token (MCP clients)
    return this.resolveFromBearer(headers?.authorization ?? '');
  }

  private async resolveFromBearer(authHeader: string): Promise<string | null> {
    if (!authHeader.startsWith('Bearer ')) return null;

    const token = authHeader.slice(7);
    const mcpUrl = process.env.MCP_SERVER_URL;
    const mcpOrigin = mcpUrl ? new URL(mcpUrl).origin : undefined;
    const audience = [
      process.env.BASE_URL ?? '',
      ...(mcpOrigin ? [mcpOrigin] : []),
      ...(mcpUrl ? [mcpUrl] : []),
    ];

    try {
      const payload = await verifyAccessToken(token, {
        jwksUrl: `${process.env.BASE_URL}/api/auth/jwks`,
        verifyOptions: {
          issuer: `${process.env.BASE_URL}/api/auth`,
          audience,
        },
      });
      return (payload.sub as string) ?? null;
    } catch (err) {
      console.error(
        'verifyAccessToken failed:',
        (err as Error)?.name,
        (err as Error)?.message,
      );
      return null;
    }
  }
}
