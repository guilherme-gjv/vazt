const { join } = require('path');
const glob = require('glob');

/**
 * Builds the rspack `additionalEntryPoints` that bundle the tenant/system
 * migration files (sourced from `apps/migrator/src/migrations`) into an app's
 * own `dist`, so apps running the tenant interceptor/middleware can run
 * migrations at runtime (`TenantEntityManagerService.migrateSchema` globs
 * `<bundleRoot>/migrations/tenant`).
 *
 * IMPORTANT — no leading slash on `entryName`. When `splitChunks` extracts
 * shared `vendors.js` / `shared-utils.js` chunks, rspack derives each entry's
 * chunk-load prefix (`__webpack_require__.p`) from the number of `/` segments
 * in its name. A leading slash (`/migrations/tenant/X`) adds a phantom segment,
 * so a migration emitted at `dist/migrations/tenant/X.js` got
 * `require("../../../" + chunk)` — three levels up, i.e. `/var/vendors.js` in
 * the lambda — instead of the correct two (`../../vendors.js` ->
 * `dist/vendors.js`). That mismatch surfaced at runtime as
 * `Cannot find module '../../../vendors.js'` when the migrator dynamically
 * imports a migration file. Using `migrations/tenant/X` keeps the depth right.
 *
 * @param {string} appDir - the app's directory (pass `__dirname` from the config)
 */
function migrationEntryPoints(appDir) {
  const files = glob.sync(
    join(appDir, '../migrator/src/migrations/**/*.ts'),
  );

  return files.map((file) => {
    const migration = file.split('/migrations/')[1];

    return {
      entryName: 'migrations/' + migration.replace('.ts', ''),
      entryPath: file,
    };
  });
}

module.exports = { migrationEntryPoints };
