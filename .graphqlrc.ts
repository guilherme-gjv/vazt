import type { IGraphQLConfig } from 'graphql-config';
import 'dotenv/config';

/**
 * graphql-config — single source of truth for GraphQL tooling
 * (VSCode "GraphQL: Language Feature Support" extension, graphql-codegen, etc.).
 *
 * The schema is the federated gateway's published API. We prefer the live
 * endpoint (so autocomplete/validation always match what the gateway serves)
 * and fall back to the committed supergraph SDL for offline editing.
 */
const GATEWAY_URL =
  process.env.NEXT_PUBLIC_GRAPHQL_GATEWAY_URL ??
  'http://localhost:3333/graphql';

const config: IGraphQLConfig = {
  schema: [GATEWAY_URL, './schema.graphql'],
  documents: ['apps/web/src/**/*.{ts,tsx}', '!apps/web/src/gql/**/*'],
  extensions: {
    // Consumed by graphql-codegen when run via the graphql-config integration.
    codegen: {
      generates: {
        './apps/web/src/gql/': {
          preset: 'client',
          plugins: [],
        },
      },
    },
  },
};

export default config;
