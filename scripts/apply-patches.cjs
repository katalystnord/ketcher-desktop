#!/usr/bin/env node
// Applies our own changes to Ketcher (patches/*.patch) to the submodule, which
// itself always points at an official Ketcher release. The changes are made on
// branches of github.com/katalystnord/ketcher; see CONTRIBUTING.md.
//
// A patch that is in already is skipped, so this can run before every build. One
// that no longer fits stops the build: a release must never lack a feature
// silently because upstream changed the same lines.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const ketcherDir = path.join(root, 'ketcher');
const patchesDir = path.join(root, 'patches');

const git = (...args) => spawnSync('git', ['apply', ...args], { cwd: ketcherDir, encoding: 'utf8' });

const patches = fs.existsSync(patchesDir)
  ? fs.readdirSync(patchesDir).filter(name => name.endsWith('.patch')).sort()
  : [];

for (const name of patches) {
  const file = path.join(patchesDir, name);
  if (git('--reverse', '--check', file).status === 0) {
    console.log(`→ ${name}: already applied`);
    continue;
  }
  const result = git('--whitespace=nowarn', file);
  if (result.status !== 0) {
    console.error(`\nERROR: ${name} does not fit this version of Ketcher.\n\n${result.stderr}`);
    console.error('Rebase its branch on the new release and export it again; see CONTRIBUTING.md.');
    process.exit(1);
  }
  console.log(`→ ${name}: applied`);
}
