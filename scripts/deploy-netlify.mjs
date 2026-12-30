#!/usr/bin/env node
/**
 * Build the root-path site and deploy it to the Netlify production site.
 *
 * Run via pnpm (so npm_execpath points at pnpm):
 *   pnpm deploy:netlify
 *
 * Requires a one-time `netlify login` (clicking "Log in with GitHub" works)
 * and the `kehaichen` project to exist on the same Netlify account.
 */
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const pnpmCli = process.env.npm_execpath;
if (!pnpmCli) {
  console.error('Please run this through pnpm: pnpm deploy:netlify');
  process.exit(1);
}

function run(args) {
  const result = spawnSync(process.execPath, [pnpmCli, ...args], {
    stdio: 'inherit',
    env: process.env,
  });
  if (result.error) {
    console.error(result.error);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(['build']);
run([
  '--package=netlify-cli@latest',
  'dlx',
  'netlify',
  'deploy',
  '--prod',
  '--dir=dist',
  '--no-build',
  '--site=kehaichen',
]);
