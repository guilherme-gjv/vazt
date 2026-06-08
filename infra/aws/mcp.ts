import { cluster } from './database';
import { userService } from './user';
import { wordpress } from './wordpress';
import { dns, gatewayDomain, mcpDomain } from '../domain';

export const mcpService = new sst.aws.Service('McpService', {
  cluster,
  image: {
    context: 'apps/mcp',
    dockerfile: 'mcp.production.Dockerfile',
  },
  environment: {
    APOLLO_KEY: process.env.APOLLO_KEY,
    APOLLO_GRAPH_REF: process.env.APOLLO_GRAPH_REF,
    PROJECT_NAME: process.env.PROJECT_NAME,
    MCP_ENABLE: process.env.MCP_ENABLE,
    MCP_PORT: process.env.MCP_PORT,
    LOG_LEVEL: process.env.LOG_LEVEL,
    APOLLO_MCP_TRANSPORT__TYPE: process.env.APOLLO_MCP_TRANSPORT__TYPE,
    APOLLO_MCP_TRANSPORT__ADDRESS: process.env.APOLLO_MCP_TRANSPORT__ADDRESS,
    APOLLO_MCP_TRANSPORT__PORT: process.env.APOLLO_MCP_TRANSPORT__PORT,
    APOLLO_MCP_TRANSPORT__HOST_VALIDATION__ENABLED: 'false',
    USER_FEDERATIONS_GRAPHQL_URL: userService.url.apply(
      (u) => `${u.replace(/\/$/, '')}/graphql`,
    ),
    POSTS_FEDERATIONS_GRAPHQL_URL: wordpress.url.apply(
      (u) => `${u.replace(/\/$/, '')}/graphql`,
    ),
    MCP_SERVER_URL: `https://${mcpDomain}/mcp`,
    GATEWAY_URL: `https://${gatewayDomain}`,
  },
  loadBalancer: {
    domain: {
      name: mcpDomain,
      dns,
    },
    ports: [
      {
        listen: '443/https',
        forward: '8000/http',
      },
    ],
    health: {
      '8000/http': {
        path: '/health',
      },
    },
  },
});
