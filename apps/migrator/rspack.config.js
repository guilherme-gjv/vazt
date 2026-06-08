const { NxAppRspackPlugin } = require('@nx/rspack/app-plugin');
const { join } = require('path');
const glob = require('glob');

const externalDependencies = [
  '@as-integrations/express5',
  'amqp-connection-manager',
  'ioredis',
  'nats',
  'kafkajs',
  'mqtt',
  'amqplib',
  '@nestjs/platform-express',
  '@fastify/view',
  '@fastify/static',
  'class-transformer/storage',
  '@nestjs/websockets',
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
  '@nestjs/microservices',
  '@nestjs/microservices/microservices-module',
  'file-type',
];
/**
 *
 * @param {string} globPattern
 * @param {string} baseDir
 * @returns {import("@nx/rspack/src/plugins/utils/models.d.ts").AdditionalEntryPoint[]}
 */
function getEntrypoints(globPattern, baseDir) {
  const fileGlob = glob.sync(join(__dirname, globPattern));
  const dir = '/' + baseDir + '/';
  return fileGlob.map((file) => {
    const migration = file.split(dir)[1];

    /**
     * @type {import("@nx/rspack/src/plugins/utils/models.d.ts").AdditionalEntryPoint[]}
     */
    return {
      entryName: dir + migration.replace('.ts', ''),
      entryPath: file,
    };
  });
}
const migrationEntryPoints = getEntrypoints(
  './src/migrations/**/*.ts',
  'migrations',
);

const seedersEntryPoints = getEntrypoints('./src/seeders/**/*.ts', 'seeders');

/**
 * @type {import('webpack').Configuration}
 */
module.exports = {
  output: {
    path: join(__dirname, 'dist'),
    ...(process.env.NODE_ENV !== 'production'
      ? {
          devtoolModuleFilenameTemplate: '[absolute-resource-path]',
        }
      : {}),
    library: {
      type: 'commonjs2', // Keep CommonJS for Node
    },
  },
  module: {
    rules: [
      {
        test: /\.node$/,
        type: 'asset/resource',
      },
    ],
  },
  plugins: [
    new NxAppRspackPlugin({
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      skipTypeChecking: true,
      assets: ['./src/functions'],
      optimization: false,
      outputHashing: 'none',
      sourceMap: true,
      additionalEntryPoints: [...migrationEntryPoints, ...seedersEntryPoints],
      optimization: {
        splitChunks: {
          // Aplica o code splitting para chunks síncronos e assíncronos
          chunks: 'all',

          cacheGroups: {
            // Extrai todas as dependências do node_modules para um chunk de 'vendors'
            defaultVendors: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
              // Prioridade maior para garantir que os módulos npm fiquem aqui
              priority: -10,
            },
            // Extrai código interno do seu projeto que é compartilhado entre os entrypoints
            shared: {
              name: 'shared-utils',
              // Só separa em chunk se o código for usado em pelo menos 2 entrypoints
              minChunks: 2,
              chunks: 'all',
              priority: -20,
              // Evita criar chunks muito pequenos que não compensam o overhead
              minSize: 10000,
            },
          },
        },
      },
      generatePackageJson: false,
      ...(process.env.NODE_ENV === 'production'
        ? {
            externalDependencies,
          }
        : {}),
    }),
  ],
};
