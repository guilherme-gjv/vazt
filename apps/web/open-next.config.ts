import type { OpenNextConfig } from '@opennextjs/aws/types/open-next';

// NOTE: SST's `sst.aws.Nextjs` (v4) only deploys `openNextOutput.origins.default`
// — it ignores any extra `functions: {...}` entries OpenNext builds. Splitting
// routes out of the default function therefore *orphans* them: they're excluded
// from the deployed bundle but no replacement lambda is ever created, so
// requests 500 with `Cannot find module '.../route.js'`. Keep everything in the
// default function until SST gains multi-origin support.
const config = {
  default: {
    override: {
      wrapper: 'aws-lambda-streaming',
    },
    minify: true,
  },

  imageOptimization: {
    install: {
      packages: ['sharp@0.33.5'],
      arch: 'arm64',
    },
  },

  buildCommand: 'exit 0',
  buildOutputPath: '.',
  appPath: '.',
  packageJsonPath: '../../',
} satisfies OpenNextConfig;

export default config;
