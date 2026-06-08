# GitHub Actions - Reusable Actions

Composite actions for the deploy pipeline.

| Action         | Purpose                                            |
| -------------- | -------------------------------------------------- |
| `setup`        | Install Node.js + pnpm with built-in pnpm cache    |
| `install-deps` | `pnpm install --frozen-lockfile`                   |
| `build-apps`   | Run `pnpm predeploy` (NX build of all apps)        |
| `deploy-sst`   | `sst deploy` + record GitHub deployment URL        |

## Caching strategy

- **pnpm store** — handled by `actions/setup-node@v4`'s `cache: 'pnpm'`. Keyed on `pnpm-lock.yaml`. Restored automatically.
- **NX task cache** — intentionally **not** cached via `actions/cache`. The full predeploy build of all apps takes ~40s; downloading and extracting a multi-hundred-MB `.nx/cache` was slower than rebuilding and frequently produced "Unrecognized Cache Artifacts" warnings that made it unusable.
- **Docker layers** — cached via SST's BuildKit `cache_from`/`cache_to` to ECR (`sst-asset:<container>-cache`). No `actions/cache` step is needed for Docker; the `ScribeMD/docker-cache` action was previously layered on top but was failing with HTTP 400 and added no value.

## Workflow

```yaml
- uses: actions/checkout@v4
- uses: aws-actions/configure-aws-credentials@v3
  with: { ... }
- uses: ./tools/github/setup
- uses: ./tools/github/install-deps
- uses: ./tools/github/build-apps
- uses: ./tools/github/deploy-sst
  with:
    stage: develop
```
