import { database, DATABASE_URL, cluster } from './database';
import { wordpress } from './wordpress';
import { userService } from './user';
import { gatewayDomain, blogDomain, mcpDomain, dns } from '../domain';

export const gatewayService = new sst.aws.Service(
  'GatewayService',
  {
    cluster,
    link: [database],
    image: {
      context: 'apps/gateway',
      dockerfile: 'Dockerfile',
    },
    environment: {
      USER_SERVICE_URL: userService.url.apply(
        (u) => `${u.replace(/\/$/, '')}/graphql`,
      ),
      WP_GRAPHQL_URL: wordpress.url.apply(
        (u) => `${u.replace(/\/$/, '')}/graphql`,
      ),
      WP_URL: wordpress.url.apply((u) => u.replace(/\/$/, '')),
      BASE_URL: `https://${gatewayDomain}`,
      NEXT_PUBLIC_WEB_BASE_URL: `https://${blogDomain}`,
      POSTGRES_URL: DATABASE_URL,
      MCP_SERVER_URL: `https://${mcpDomain}/mcp`,
      CORS_EXTRA_ORIGINS: process.env.CORS_EXTRA_ORIGINS ?? '',
      WP_APPLICATION_TOKEN: process.env.WP_APPLICATION_TOKEN!,
      BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET!,
      WP_DEFAULT_USER_PASSWORD: process.env.WP_DEFAULT_USER_PASSWORD!,
      GOOGLE_API_KEY: process.env.GOOGLE_API_KEY!,
    },
    loadBalancer: {
      domain: {
        name: gatewayDomain,
        dns,
      },
      ports: [
        { listen: '80/http', forward: '3333/http' },
        { listen: '443/https', forward: '3333/http' },
      ],
      health: {
        '3333/http': {
          path: '/health',
          interval: '30 seconds',
          timeout: '5 seconds',
          healthyThreshold: 2,
          unhealthyThreshold: 3,
        },
      },
    },
    wait: true,
    transform: {
      loadBalancer: (args: any) => {
        // AI image generation (Gemini) can take 2-3 minutes; raise ALB idle
        // timeout above the default 60 s so the SSE stream survives the wait.
        args.idleTimeout = 300;
      },
    },
  },
  {
    dependsOn: [wordpress, userService],
  },
);
