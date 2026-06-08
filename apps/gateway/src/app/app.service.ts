import { Inject, Injectable } from '@nestjs/common';
import {
  GraphQLDataSource,
  RemoteGraphQLDataSource,
  ServiceEndpointDefinition,
} from '@apollo/gateway';
import {
  AuthService,
  type IRequestIdentityService,
  REQUEST_IDENTITY_TOKEN,
} from '@desafiov3/auth';
import {
  oauthProviderAuthServerMetadata,
  oauthProviderOpenIdConfigMetadata,
} from '@better-auth/oauth-provider';
import {
  SUBGRAPH_CREDENTIALS_TOKEN,
  type ISubgraphCredentialsService,
} from './services/subgraph-credentials.interface';
import {
  SUBGRAPH_ROOT_TYPE_RENAMES,
  invertRenames,
  normalizeRootTypenames,
  rewriteRootTypeConditions,
} from '../helpers/rewrite-root-type-conditions';

@Injectable()
export class AppService {
  constructor(
    @Inject(AuthService)
    private readonly authService: AuthService,
    @Inject(REQUEST_IDENTITY_TOKEN)
    private readonly requestIdentity: IRequestIdentityService,
    @Inject(SUBGRAPH_CREDENTIALS_TOKEN)
    private readonly subgraphCredentials: ISubgraphCredentialsService,
  ) {}

  getData(): { message: string } {
    return { message: 'Hello API' };
  }

  async getOAuthServerConfig() {
    const handler = oauthProviderAuthServerMetadata(
      this.authService.instance as any,
    );
    const response = await handler(
      new Request(
        `${process.env.BASE_URL}/api/auth/.well-known/oauth-authorization-server`,
      ),
    );
    return response.json();
  }

  async getOpenIdConfig() {
    const handler = oauthProviderOpenIdConfigMetadata(
      this.authService.instance as any,
    );
    const response = await handler(
      new Request(
        `${process.env.BASE_URL}/api/auth/.well-known/openid-configuration`,
      ),
    );
    return response.json();
  }

  buildService({ name, url }: ServiceEndpointDefinition): GraphQLDataSource {
    // Subgraphs (e.g. WPGraphQL) whose real root operation type names differ
    // from the spec-default `Query`/`Mutation`. Federation composes them as
    // `Query`, so the planner dispatches `... on Query` conditions the subgraph
    // can't resolve — we translate them back to the subgraph's real names here.
    const rootTypeRenames = SUBGRAPH_ROOT_TYPE_RENAMES[name];
    const inverseRootTypeRenames = rootTypeRenames
      ? invertRenames(rootTypeRenames)
      : undefined;

    return new RemoteGraphQLDataSource({
      url,
      willSendRequest: async ({ request, context }) => {
        if (rootTypeRenames && typeof request.query === 'string') {
          // Outgoing: translate `... on Query` type conditions to the
          // subgraph's real root type name (e.g. `RootQuery`).
          request.query = rewriteRootTypeConditions(
            request.query,
            rootTypeRenames,
          );
        }

        const headers = context?.req?.headers as
          | Record<string, string>
          | undefined;

        if (!headers) return;

        const userId = await this.requestIdentity.resolve(headers);
        await this.subgraphCredentials.apply(
          name,
          userId,
          headers,
          request.http?.headers,
        );
      },
      didReceiveResponse: ({ response }) => {
        if (inverseRootTypeRenames && response.data) {
          // Incoming: translate the subgraph's real root `__typename`
          // (e.g. `RootQuery`) back to `Query` so Apollo's fragment matching
          // against `... on Query` succeeds instead of dropping the selection.
          normalizeRootTypenames(response.data, inverseRootTypeRenames);
        }
        return response;
      },
    });
  }

  getDocs() {
    return `
    <!doctype html>
    <html>
      <head>
        <title>My Client</title>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="https://orpc.unnoq.com/icon.svg" />
      </head>
      <body>
        <div id="app"></div>

        <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
        <script>
          Scalar.createApiReference('#app', {
            sources: [
              {
                url: "/auth-api/openapi",
                title: "Auth"
              },
            ],
            swaggerOptions: {
              persistAuthorization: true,
            },
            authentication: {
              securitySchemes: {
                bearerAuth: {
                  token: 'default-token',
                },
              },
            },
          })
        </script>
      </body>
    </html>
  `;
  }
}
