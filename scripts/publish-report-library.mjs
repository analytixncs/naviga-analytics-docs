// Runs the vault's `publish-docs` before start/build so the Report Library
// (including the catalog intro from the vault's reports/_overview.md) is
// regenerated from current vault state. The vault owns the projection; this
// script only invokes it.
//
// Skipped when: CI/Netlify (no vault there; committed output is used),
// SKIP_REPORT_LIBRARY_PUBLISH=1, or the vault cannot be found.
// Vault location: REPORT_LIBRARY_VAULT env, else ../informer-report-library-obsidian.
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const docsRoot = process.cwd();
const vaultRoot = path.resolve(
  process.env.REPORT_LIBRARY_VAULT || path.join(docsRoot, '..', 'informer-report-library-obsidian')
);
const cli = path.join(vaultRoot, 'skill', 'informer-reports', 'cli.mjs');

if (process.env.SKIP_REPORT_LIBRARY_PUBLISH || process.env.CI || process.env.NETLIFY) {
  console.log('[report-library] publish skipped (CI or SKIP_REPORT_LIBRARY_PUBLISH set); using committed docs.');
  process.exit(0);
}
if (!existsSync(cli)) {
  console.log(`[report-library] vault not found at ${vaultRoot}; using committed docs.`);
  process.exit(0);
}

console.log(`[report-library] publishing from vault ${vaultRoot}`);
const result = spawnSync(process.execPath, [cli, 'publish-docs', '--docs-root', docsRoot], {
  cwd: vaultRoot,
  env: { ...process.env, INFORMER_VAULT_ROOT: vaultRoot },
  stdio: 'inherit'
});
process.exit(result.status ?? 1);
