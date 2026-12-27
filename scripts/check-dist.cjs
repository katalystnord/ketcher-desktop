#!/usr/bin/env node
// Fails the build if the page we ship refers to files that are not there.
//
// electron/main.js serves dist/standalone as the site root. When upstream moved
// the example app to Vite (3.23), its asset URLs changed from ./static/... to
// /static/..., every script failed to load, and the app opened to a blank window
// while the build and all tests stayed green. This resolves each local src/href
// in index.html the way the app does.
const fs = require("fs");
const path = require("path");

function missingAssets(root) {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const refs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((ref) => !/^(?:[a-z]+:|\/\/|#)/i.test(ref));
  if (!refs.some((ref) => /\.js(?:$|\?)/.test(ref))) return ["(no script tag at all)"];
  return refs.filter((ref) => {
    const { pathname } = new URL(ref, "app://localhost/index.html");
    return !fs.existsSync(path.join(root, decodeURIComponent(pathname)));
  });
}

module.exports = { missingAssets };

if (require.main === module) {
  const root = path.join(__dirname, "..", "ketcher", "example", "dist", "standalone");
  const missing = missingAssets(root);
  if (missing.length > 0) {
    console.error("ERROR: standalone/index.html refers to missing files:");
    for (const ref of missing) console.error("  " + ref);
    process.exit(1);
  }
  console.log("→ index.html: every script and stylesheet is present");
}
