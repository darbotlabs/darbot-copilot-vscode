---
title: Build system
description: Understand postinstall, bundling, packaging, and website deployment.
---

## Postinstall prepares runtime assets

`script/postinstall.ts` compresses tokenizer data, copies WASM grammars, prepares the pinned ZeroMQ checkout and binaries, checks the simulation base cache, and copies Claude CLI assets. It is part of a complete install; a directory full of npm dependencies alone is not enough.

## esbuild produces several targets

`.esbuild.ts` bundles the desktop extension, web-worker target, simulation CLI, simulation workbench UI, extension tests, workers, and TypeScript server plugin. Development mode adds source maps; production mode minifies bundles.

The project also has three TypeScript checking targets. Bundling can succeed while a typecheck fails, so run both.

## Preserve the development manifest

The ordinary `npm run build` command must leave `package.json` usable for subsequent npm commands. Release metadata stripping is now behind `--patch-package-json`. The Azure release pipelines opt into that behavior in disposable build checkouts.

## Package the complete extension

`.vscodeignore` controls the VSIX content. Keep normal dependency collection enabled so the TypeScript server plugin is packaged. Runtime assets in `dist` and the Darbot icons must be present before invoking `vsce`.

The local review found a Node 26 packaging failure in the older JWT dependency chain. Updating `jsonwebtoken` from 9.0.2 to 9.0.3, along with its compatible transitive dependencies, allowed packaging without downgrading Node.

## Deploy this website

`website/` is an independent Docusaurus project. GitHub Actions installs from its lockfile, runs the production build, uploads the Pages artifact, and deploys it to:

```text
https://darbotlabs.github.io/darbot-copilot-vscode/
```

The repository path is intentionally retained in the URL. Docusaurus sets it as `baseUrl`, so internal routes and assets work under the GitHub Pages project path.

Generated website output and local review profiles are ignored by Git and root ESLint. Do not commit `.build` logs or profile data as part of a release.
