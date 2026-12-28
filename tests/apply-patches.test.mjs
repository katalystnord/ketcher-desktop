import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeFixture, write, read, run } from './helpers.mjs';

const SCRIPT = 'apply-patches.cjs';
const PATCH = `diff --git a/a.txt b/a.txt
--- a/a.txt
+++ b/a.txt
@@ -1,3 +1,3 @@
 one
-two
+TWO
 three
`;

function fixture(contents) {
  const root = makeFixture(SCRIPT);
  write(root, 'ketcher/a.txt', contents);
  write(root, 'patches/0001-test.patch', PATCH);
  return root;
}

test('applies a patch once, however often it runs', () => {
  const root = fixture('one\ntwo\nthree\n');
  assert.equal(run(root, SCRIPT).status, 0);
  assert.equal(read(root, 'ketcher/a.txt'), 'one\nTWO\nthree\n');
  const again = run(root, SCRIPT);
  assert.equal(again.status, 0);
  assert.match(again.stdout, /already applied/);
  assert.equal(read(root, 'ketcher/a.txt'), 'one\nTWO\nthree\n');
});

test('stops the build when a patch no longer fits', () => {
  const root = fixture('one\nchanged upstream\nthree\n');
  const result = run(root, SCRIPT);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /0001-test\.patch does not fit/);
});

test('does nothing without patches', () => {
  assert.equal(run(makeFixture(SCRIPT), SCRIPT).status, 0);
});
