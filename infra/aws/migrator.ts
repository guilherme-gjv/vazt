import path from 'path';
import { database, DATABASE_URL, vpc } from './database';
import { userService } from './user';
import { wordpress } from './wordpress';
import { blogDomain, gatewayDomain, mcpDomain } from '../domain';

// Removed the standalone Chatwoot migrator service. Migrations are now
// performed by the Chatwoot Rails service at startup so both migration
// and server run from a single container command.

const externalDeps = [
  '@as-integrations/fastify',
  'amqp-connection-manager',
  'ioredis',
  'nats',
  'kafkajs',
  'mqtt',
  'amqplib',
  '@nestjs/platform-fastify',
  '@fastify/view',
  '@fastify/static',
  'class-transformer/storage',
  '@nestjs/websockets/socket-module',
  'utf-8-validate',
  'assert-never',
  'cpu-features',
  'mariadb',
  'mariadb/callback',
  'better-sqlite3',
  'libsql',
  'tedious',
  'mysql',
  'mysql2',
  'sqlite3',
  'pg-query-stream',
  'oracledb',
  '@apollo/gateway',
  '@apollo/subgraph',
];

const migrator = new sst.aws.Function(
  'DatabaseMigrator',
  {
    bundle: path.join(__dirname, '../../apps/migrator/dist'),
    handler: 'functions/lambda.handler',
    link: [database,],
    runtime: 'nodejs22.x',
    architecture: 'arm64',
    vpc,
    timeout: '5 minutes', // Allow enough time for migrations
    copyFiles: [
      {
        from: 'apps/migrator/dist/migrations',
        to: './migrations',
      },
    ],
    nodejs: {
      esbuild: {
        external: externalDeps,
      },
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
  },
);

if (!$dev) {
  new aws.lambda.Invocation(
    'DatabaseMigratorInvocation',
    {
      input: Date.now().toString(),
      functionName: migrator.name,
    },

  );
}
