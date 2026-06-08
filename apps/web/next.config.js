//@ts-check

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { composePlugins, withNx } = require('@nx/next');
const path = require('path');
const monorepoRoot = path.resolve(__dirname, '..', '..');
/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  // Use this to set Nx-specific options
  // See: https://nx.dev/recipes/next/next-config-setup
  nx: {},
  outputFileTracingRoot: monorepoRoot,
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/dashboard/posts/my-posts',
        permanent: false,
      },
    ];
  },
  staticPageGenerationTimeout: 180,
  transpilePackages: ['@puckeditor/core'],
  images: {
    dangerouslyAllowSVG: true,
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080',
      },
      {
        protocol: 'https',
        hostname: 'wp.juncosoft.com',
      },
    ],
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

if (process.env.INFRA_PROVIDER === 'aws') {
  nextConfig.output = 'standalone';
}

module.exports = composePlugins(...plugins)(nextConfig);
