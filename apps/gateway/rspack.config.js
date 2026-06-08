const { NxAppRspackPlugin } = require('@nx/rspack/app-plugin');
const { join } = require('path');

const externalDependencies = [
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
  '@nestjs/microservices',
  '@nestjs/microservices/microservices-module',
  'file-type',
  // 'sharp',
];

module.exports = {
  node: {
    __dirname: false,
    __filename: false,
  },
  output: {
    library: {
      type: 'commonjs2',
    },
    path: join(__dirname, 'dist'),
    clean: true,
    ...(process.env.NODE_ENV !== 'production' && {
      devtoolModuleFilenameTemplate: '[absolute-resource-path]',
    }),
  },
  plugins: [
    new NxAppRspackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets', './src/functions'],
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: true,
      sourceMap: true,
      externalDependencies,
      additionalEntryPoints: ['./src/server.ts'],
    }),
  ],
  resolve: {
    alias: {
      express: require.resolve('express'),
      graphql$: require.resolve('graphql'),
    },
  },
  module: {
    rules: [
      {
        test: /node_modules[\\/]@josephg[\\/]resolvable[\\/]index\.ts$/,
        type: 'javascript/auto',
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: {
              syntax: 'typescript',
            },
          },
          module: {
            type: 'commonjs',
          },
        },
      },
      {
        test: /\.node$/,
        type: 'asset/resource',
        generator: {
          filename: '[name][ext]',
        },
      },
    ],
  },
};
