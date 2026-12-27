import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const { missingAssets } = createRequire(import.meta.url)("../scripts/check-dist.cjs");

function site(html, files = []) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "check-dist-"));
  fs.writeFileSync(path.join(root, "index.html"), html);
  for (const file of files) {
    fs.mkdirSync(path.join(root, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), "");
  }
  return root;
}

test("accepts absolute asset URLs (Vite, Ketcher 3.23+)", () => {
  const root = site(`<script type="module" src="/static/js/index.js"></script>`, ["static/js/index.js"]);
  assert.deepEqual(missingAssets(root), []);
});

test("accepts relative asset URLs (webpack, Ketcher up to 3.22)", () => {
  const root = site(`<script src="./static/js/main.js"></script>`, ["static/js/main.js"]);
  assert.deepEqual(missingAssets(root), []);
});

test("reports scripts that are not in the site root", () => {
  const root = site(`<script src="/standalone/static/js/main.js"></script>`, ["static/js/main.js"]);
  assert.deepEqual(missingAssets(root), ["/standalone/static/js/main.js"]);
});

test("reports a page without any script, and ignores external links", () => {
  assert.equal(missingAssets(site(`<link href="https://example.org/a.css">`)).length, 1);
});
