import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const checks = [
  { name: 'djai (prepare)', script: 'djai/tools/prepare-assets.mjs' },
  { name: 'djai (verify)', script: 'djai/tools/verify.mjs' },
  { name: 'jz-bubblefresh (verify)', script: 'jz-bubblefresh/tools/verify.mjs' },
  { name: 'psmr-photography (verify)', script: 'psmr-photography/tools/verify.mjs' },
  { name: 'ressukicks (check)', script: 'ressukicks/tools/check.mjs' },
  { name: 'ressukicks (build)', script: 'ressukicks/tools/build.mjs' },
  { name: 'warlocksultimate (check)', script: 'warlocksultimate/tools/check.mjs' },
  { name: 'warlocksultimate (build)', script: 'warlocksultimate/tools/build.mjs' },
  { name: 'axa (check)', script: 'axa/tools/check.mjs' },
  { name: 'axa (build)', script: 'axa/tools/build.mjs' },
];

let failed = 0;
for (const check of checks) {
  console.log(`\n=== Running ${check.name} ===`);
  const result = spawnSync(process.execPath, [path.join(root, check.script)], {
    cwd: root,
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    console.error(`FAILED: ${check.name} (exit ${result.status})`);
    failed++;
  }
}

if (failed > 0) {
  console.error(`\nVerification failed: ${failed} of ${checks.length} checks failed.`);
  process.exit(1);
}

console.log(`\nAll ${checks.length} web build checks passed.`);
