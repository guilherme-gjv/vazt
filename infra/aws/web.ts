import { dns, blogDomain, gatewayDomain, mcpDomain } from '../domain';
import { gatewayService } from './gateway';

export const web = new sst.aws.Nextjs(
  'Web',
  {
    path: 'apps/web',
    domain: {
      name: blogDomain,
      dns,
    },
    buildCommand: 'npx -y nx run web:open-next-build', // again, we want to get Nx to handle building
    server: {
      timeout: '60 seconds',
    },
    environment: {
      NEXT_PUBLIC_GRAPHQL_GATEWAY_URL: `https://${gatewayDomain}/graphql`,
      NEXT_PUBLIC_WEB_BASE_URL: `https://${blogDomain}`,
      NEXT_PUBLIC_BETTER_AUTH_URL: `https://${blogDomain}`,
      NEXT_PUBLIC_BASE_URL: `https://${gatewayDomain}`,
      NEXT_PUBLIC_AI_BASE_URL: `https://${gatewayDomain}`,
      NEXT_PUBLIC_MCP_SERVER_URL: `https://${mcpDomain}/mcp`,
      NEXT_PUBLIC_CHAT_OAUTH_CLIENT_ID:
        process.env.NEXT_PUBLIC_CHAT_OAUTH_CLIENT_ID,
      BASE_URL: `https://${gatewayDomain}`,
      INFRA_PROVIDER: 'aws',
    },
  },
  {
    dependsOn: [gatewayService],
  },
);
