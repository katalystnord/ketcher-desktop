# Changelog

All notable changes to Ketcher Desktop will be documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Ketcher Desktop uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Version numbers match the bundled Ketcher release exactly — see [CONTRIBUTING.md → Versioning](CONTRIBUTING.md#versioning).

---

## [Unreleased]

### Added

- Repeating units of polymers with the S-Group tool: click two bonds and the brackets sit on them, while the atoms outside stay as drawn, as end groups. The arrow on the tool has square, round and curly brackets. Drag a bracket, with this or the select tool, and it moves from bond to bond with the mouse. Click it with another kind of brackets to change its shape, or with the same kind to open its properties. Click the n and type to change it. Atoms and selections open the S-Group dialog as before; a single bond now does so with the second click. Export to CDXML and MOL V3000 still writes all brackets as square ones.
- Weights of polymers: Calculated Values shows the formula and weight of the repeating unit and of the end groups, and the weight of the whole chain for a number of units, or the number of units for a weight.
- Salts of polymers: an ion next to an opposite charge in a repeating unit joins the unit by itself, before or after the brackets are drawn, and pointing at the brackets shows what is in them. Calculated Values names the ions that are not counted.
- Faster drawing. With the pointer over an atom or a bond, 5 to 8 grow a ring; over an atom, g grows two methyl groups. Press Enter over an atom to type its label, which can now be a group such as Ph or Boc.
- Align and distribute: select two or more molecules and use Align in the right-click menu.
- Journal styles: Settings, Manage Settings, Reset to now has RSC, Wiley and Thieme next to ACS.
- ChemSketch files: Open reads `.sk2` files, with structures, labels, repeating units, texts, lines and arrows. Colors and line widths are not taken over, and embedded objects are left out, which the program then says. Files from between 2003 and 2018 are untested, because none could be found.
- Write out a repeating unit as a chain: right-click its brackets, or the n, and choose Write out units.
- Curved arrows hold on to the atoms and bonds they start and end at, and go along when those are moved, turned or flipped. Layout and Clean Up no longer make them straight.
- More by keys: Shift+Enter gives an atom the label that was given last, and without a selection the arrow keys go from atom to atom.
- Turn a molecule until a bond is level or upright: right-click the bond and choose Turn molecule.
- Save as PDF: a page of the size of the drawing, with sharp lines and letters. With a journal style set, bonds have the length on paper that the journal asks for.

## [3.23.0-rc.1] - 2026-12-27

### Changed

- Ketcher updated to **v3.23.0-rc.1** (436 commits past v3.22.0-rc.1), with the Indigo engine at v1.51.0-rc.1. Notable changes: molecules with a repeating-unit (SRU) S-group export to MOL V2000 again instead of failing with "Unsupported cross-bonds number"; a KET file that lists an inner S-group before the outer one no longer loads with duplicated atoms; query features are kept in more molfiles; replacing a carbon with `*` no longer keeps its hydrogens; Ctrl+A works after expanding an abbreviation; Remove Grouping no longer breaks layout and valence; thin bond settings are no longer reset; the Molecules top toolbar now matches Macromolecules; monomers can be dropped onto a bond, rotated, and reverted to their default; R-groups and enhanced stereochemistry marks are shown in macromolecules mode. Much of the rest is lint cleanup, tests and tooling.

### Fixed

- Upstream now builds its app with Vite, which changed how the page refers to its files and would have left the window blank. The desktop shell now serves the standalone build as its root, and the build fails if the page refers to a file that is missing.

## [3.22.0-rc.1] - 2026-11-29

### Changed

- Ketcher updated to **v3.22.0-rc.1** (259 commits past v3.21.0-rc.1). Notable changes: memory leaks in the offline Indigo worker are fixed; canvases loaded from MOL V2000 are no longer silently exported as V3000; the editor no longer crashes when hovering a selected Data S-group; atom labels and bonds no longer break when a molecule is loaded at 20% zoom; touchpad zoom is smoother; Copy, Cut and Paste buttons in macromolecules mode, with plain-text sequences on the clipboard; molecules with R-groups export plain SMILES when SMILES is asked for; a refreshed settings window, now also available in macromolecules mode; a Spanish interface localization and a restored language selector. Much of the rest is type cleanups, CI and tooling work, and macromolecule/sequence-editing fixes.

## [3.21.0] - 2026-11-29

### Changed

- Ketcher updated to the stable **v3.21.0** release (6 commits past v3.21.0-rc.1). Fixes: monomer atomic structures are no longer affected by rotating or flipping while collapsed; bonds inside atomic structures no longer act as targets for new connections in macromolecules mode; a preview tooltip glitch is fixed.

## [3.21.0-rc.1] - 2026-11-05

### Changed

- Ketcher updated to **v3.21.0-rc.1** (150 commits past v3.20.0-rc.1). Notable changes: structures saved as MOL V3000 that previously failed to load now open; the standalone (offline) build now ships its Indigo web worker correctly; existing elements on the canvas no longer shift when adding more from a file; render options are kept when settings are applied; text, image, arrow, and plus tools switch back to the Select tool after placing; a new Chinese interface localization; invalid monomer library items are skipped instead of breaking the library. Molecules-tab settings got typo and tooltip fixes. Much of the rest is internal refactoring, lint cleanups, and macromolecule/sequence-editing polish (antisense duplex editing, monomer creation wizard, snake-mode layout).

## [3.20.0-rc.1] — 2026-09-14

### Changed

- Ketcher updated to **v3.20.0-rc.1** (491 commits past v3.19.0-rc.1). Notable fixes: microstructures in Macro mode now save as MOL V3000 instead of V2000; clipboard paste no longer chokes on molfiles ending in a few trailing carriage returns; explicit carbon labels export correctly to SVG; several "Cannot read properties of null/undefined" crashes fixed (import, event bus, reaction-plus tool, RNA builder); triple bonds no longer draw at odd angles when clicking a template or chain atom; a stuck abbreviation-lookup popup from repeated "0" presses is fixed; the atom custom-query field now has a max length instead of crashing on oversized input. A large share of the remaining commits are internal refactors, lint cleanups, and macromolecule/RNA-builder polish (attachment points, ambiguous-monomer styling, sequence editing).

## [3.19.0-rc.1] — 2026-08-18

### Changed

- Ketcher updated to **v3.19.0-rc.1** (from an untagged master commit ~110 commits past v3.18.0-rc.1). Upstream highlights: Indigo WASM engine bumped to v1.47.0-rc.1; 3D mode now preserves static objects and reaction molecules; Isotopes added to Check Structure; keyboard shortcuts change bond type while hovering; undo restored in atom mapping; a KET file with four S-groups no longer loses the last one; library search accepts three-letter amino-acid codes.
- Desktop version realigned to the upstream number. The wrapper had drifted to `3.18.0-rc.4` while the bundled Ketcher was still 3.18.0-rc.1, so the version no longer told you what was inside. From here the two always match, enforced by `npm run check-version` in the build.

### Added

- `scripts/check-version.cjs` — fails the build if `package.json` and the bundled `ketcher-react` disagree on the version.

### Included from 3.17.2

- The build-pipeline work done for the 3.17.2 stable release ships here too: `npm ci` instead of `npm install`, a TypeScript-version-aware `moduleResolution`, and the `DISABLE_ESLINT_PLUGIN` example build. The two Ketcher 3.17.x-specific patches (`fix-ketcher-jsx-namespace.cjs`, `fix-ketcher-rpt2-check.cjs`) detect that they are not needed on 3.19 and skip themselves. See the 3.17.2 entry below for why each exists.

### Included from the unreleased 3.18.0-rc.4 line

- Restored the WebGL/3D viewer by switching to SwiftShader rather than disabling the GPU outright.
- GitHub Pages landing page.
- Removed OCR from the feature lists — it was never actually supported.

## [3.17.2] — 2026-08-18

**First stable release of Ketcher Desktop.** Every release before this one was a release candidate.

### Security

- Ketcher updated to **v3.17.2**, which carries the fix for an XSS vulnerability: opening a KET file containing a crafted monomer label could execute script (upstream [#10482](https://github.com/epam/ketcher/pull/10491)). A bundled dependency vulnerability was fixed in the same change. This is the reason to move to a stable line now rather than later.

### Changed

- Indigo cheminformatics engine updated to **v1.45.1**.

### Fixed

- WebGL/3D viewer restored, by switching to SwiftShader instead of disabling the GPU outright. 3D view was broken in the 3.17.0-rc and 3.18.0-rc builds on machines without usable GPU acceleration.

### Added

- `scripts/check-version.cjs` — fails the build if `package.json` and the bundled `ketcher-react` disagree on the version, so the version can never drift from what is actually inside.
- GitHub Pages landing page.
- `scripts/fix-ketcher-jsx-namespace.cjs` — Ketcher 3.17.x pins `@types/react` 19, which removed the global `JSX` namespace, but its own source still writes `JSX.Element`, so the tag does not compile as published. Upstream fixed this after the 3.17 line and never backported it; this applies their own type-only shim when the bundled Ketcher lacks it, and skips versions that already ship it.
- `scripts/fix-ketcher-rpt2-check.cjs` — disables `rollup-plugin-typescript2`'s typecheck for the `ketcher-react` and `ketcher-macromolecules` library builds. Ketcher 3.17.x does not typecheck against its own pinned toolchain, and every compiler version in range only trades one upstream type error for another. Upstream never fixed the 3.17 line; they moved the package off this plugin entirely in 3.19. The build already worked around it by hand-writing `index.d.ts` "due to upstream TS errors in the package", so this makes the situation explicit rather than a moving target. Diagnostics only — the emitted bundle is unchanged, and the build stays on upstream's own pinned TypeScript. No-op on Ketcher 3.19+.

### Changed (build)

- `scripts/build-ketcher.sh` now installs the Ketcher submodule with `npm ci` instead of `npm install`. `npm install` re-resolved against `package.json` and could silently truncate upstream's lockfile — dropping whole workspaces, after which the build failed on a missing dev tool (`shx: not found`, `cross-env: not found`) that looked like an upstream breakage. `npm ci` installs exactly the committed lockfile and never rewrites it, so builds are reproducible and that failure mode is gone.
- `scripts/fix-ketcher-tsconfig.cjs` now picks `moduleResolution` based on the TypeScript the bundled Ketcher pins — `bundler` on TypeScript 5+, `node` on the TypeScript 4.7 that 3.17.x uses, where `bundler` is rejected outright.
- The example-app build now runs with `DISABLE_ESLINT_PLUGIN=true`. create-react-app lints as part of `build`, and upstream's config loads `eslint-plugin-jest`, which reads the installed *jest* version. Ketcher's lockfile records jest as a peer dependency, and `--legacy-peer-deps` does not install peers, so the lint step aborted the build with "Unable to detect Jest version". Packaging a release is not the place to lint upstream's example app, and the emitted bundle is identical either way.

### Removed

- OCR from the feature lists in the README and elsewhere — it was never actually supported.

### A note on the version number

If you are running the `3.18.0-rc.3` pre-release, this stable build carries an *older* Ketcher. That is deliberate, and it is not a rollback of desktop work.

Ketcher Desktop takes the exact version of the Ketcher it wraps ([CONTRIBUTING.md → Versioning](CONTRIBUTING.md#versioning)). Upstream never shipped a stable `3.18.0` — that line stopped at `3.18.0-rc.3` and the release candidates moved on to `3.19.0-rc.1`. Upstream's newest *stable* is `3.17.2`, tagged 5 August, which is actually **newer** than the `3.19.0-rc.1` tag (3 August). So `3.17.2` is the most recent Ketcher that upstream considers finished, and it is the only honest number for a first stable release.

All the desktop-side work from the unreleased `3.18.0-rc.4` line — the 3D fix above included — ships here. If you want the newest upstream features and can accept release-candidate quality, the `3.19.0-rc.1` pre-release is published alongside this one.

## [3.18.0-rc.3] — 2026-07-06

### Added

- SMILES as a fourth copy-format option, alongside PNG/SVG/Molfile — compact and widely recognized outside chemistry-aware editors (database search boxes, chat, spreadsheets), at the cost of 2D layout.

## [3.18.0-rc.2] — 2026-07-06

### Added

- Copy-format dropdown (bottom-right of the canvas): choose whether Ctrl+C copies the molecule as PNG (default), SVG, or a raw Molfile. Only one format is ever written to the clipboard at a time — some apps grab plain text over an image when both are present, so writing several formats at once isn't reliable.
- SVG copies are re-declared in physical `cm` units (geometry untouched) so vector apps like Inkscape and LibreOffice Draw import them at a real, consistent size instead of Ketcher's tiny native ~87×76 unitless canvas.

### Changed

- Default copy-to-clipboard PNG size reduced from 800px/300 DPI (~6.8cm) to 400px/300 DPI (~3.4cm) — a more compact inline size for notes and documents.

## [1.0.0] — 2026-06-06

Initial release.

### Added

- Electron wrapper around the [Ketcher](https://github.com/epam/ketcher) chemical structure editor (v3.17.0-rc.1)
- Standalone (offline) mode — full Indigo WASM engine bundled, no backend server required
- Custom `app://` protocol with `registerSchemesAsPrivileged` so the renderer is treated as a secure context (required for WASM and correct relative URL resolution)
- Linux targets: AppImage (portable) and deb (Debian/Ubuntu)
- Windows target: NSIS installer
- macOS target: DMG
- App icon — Ketcher hexagon logo with transparent background, 512×512
- AppStream metainfo (`build/com.ketcher.desktop.metainfo.xml`) for GNOME Software / KDE Discover integration
- `.desktop` file with `MimeType` entries for `.mol`, `.rxn`, `.sdf`, `.smi`, `.cml`, `.inchi` — files open in Ketcher Desktop on double-click
- deb post-install/post-remove hooks: install AppStream metainfo to `/usr/share/metainfo/` and refresh `update-desktop-database`
- Playwright REPL driver (`scripts/drive.mjs`) for automated UI testing on a live X display
- `scripts/build-ketcher.sh` — builds the Ketcher SPA with Node 24 via nvm, including workarounds for the `ButtonsConfig` type shim and `react-refresh` peer dependency
- `scripts/update-ketcher.sh` — pulls upstream Ketcher commits and stages the submodule bump

### Fixed

- `npm_config_prefix` conflict that prevented nvm from switching to Node 24 inside npm scripts
- `ButtonsConfig` missing from `ketcher-react` dist — patched by splitting `build:packages` → shim → `build:example`
- Default Electron menu removed (`Menu.setApplicationMenu(null)`)
- App was loading the remote-mode `index.html` (requires a backend); switched to `standalone/index.html`

### Notes

- Ketcher is tracked as a git submodule (`ketcher/` → `github.com/epam/ketcher`, master branch)
- The `app://` protocol serves `ketcher/example/dist/` in dev and `resources/ketcher-dist/` in packaged builds
- WASM files are excluded from the asar archive via `asarUnpack` so they can be loaded directly
