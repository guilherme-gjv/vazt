import { database, DATABASE_URL, cluster } from './database';
import { wordpress } from './wordpress';
import { blogDomain, gatewayDomain, userServiceDomain, dns } from '../domain';

export const userService = new sst.aws.Service(
  'UserService',
  {
    cluster,
    link: [database],
    image: {
      context: 'apps/user-federation',
      dockerfile: 'Dockerfile',
    },
    environment: {
      BASE_URL: `https://${gatewayDomain}`,
      NEXT_PUBLIC_WEB_BASE_URL: `https://${blogDomain}`,
      WP_GRAPHQL_URL: wordpress.url.apply(
        (u) => `${u.replace(/\/$/, '')}/graphql`,
      ),
      POSTGRES_URL: DATABASE_URL,
      WP_APPLICATION_TOKEN: process.env.WP_APPLICATION_TOKEN!,
      BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET!,
      WP_DEFAULT_USER_PASSWORD: process.env.WP_DEFAULT_USER_PASSWORD!,
    },
    loadBalancer: {
      domain: {
        name: userServiceDomain,
        dns,
      },
      ports: [
        { listen: '80/http', forward: '3334/http' },
        { listen: '443/https', forward: '3334/http' },
      ],
      health: {
        '3334/http': {
          path: '/health',
          interval: '30 seconds',
          timeout: '5 seconds',
          healthyThreshold: 2,
          unhealthyThreshold: 3,
        },
      },
    },
    wait: true,
  },
  // não depende disso, ent vou comentar pra excluir dps
  // {
  //   dependsOn: [wordpress],
  // },
);
