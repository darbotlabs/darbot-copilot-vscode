---
title: Build and develop
description: Reproduce the local install, build, test and packaging workflow.
---

## Prerequisites

- Git and Git LFS for simulation cache assets.
- Node satisfying the root manifest (`>=22.14.0`) and npm `>=9`.
- For native builds on Windows: Visual Studio Build Tools and a Python version supported by the relevant native build tooling.
- VS Code for extension-host integration tests and UI review.

The upstream contributor guide targets Node 22 and Python 3.10–3.12. The local review used Node 26.13.1 and npm 11.20.0 successfully for install/build after a JWT dependency patch update. No runtime or package downgrade was used. This is an observed environment, not a guarantee that every native dependency supports every newer runtime.

## Install and build

```powershell
git clone https://github.com/darbotlabs/darbot-copilot-vscode.git
cd darbot-copilot-vscode
git lfs pull
npm ci
npm run typecheck
npm run build
```

On Windows, `npm.cmd` can be used without changing the machine's PowerShell execution policy. `npm ci` runs the project postinstall step, which prepares tokenizers, WASM assets, the pinned ZeroMQ source/prebuilds, and Claude CLI assets.

If an npm operation prunes the postinstall-managed ZeroMQ directory, run `npm run postinstall` again. Do not install an arbitrary replacement version merely to silence a typecheck error.

## Run checks

```powershell
npm run test:unit -- --maxWorkers=4
npm run typecheck
npm run lint
```

The current full lint baseline is not clean. Consult [validation status](status.md) before comparing your result.

Integration tests can use an installed editor instead of downloading Insiders:

```powershell
$env:VSCODE_TEST_EXECUTABLE = 'C:\Path\To\Microsoft VS Code\Code.exe'
npm run test:extension
```

Without this environment variable, the existing test configuration resolves a VS Code build automatically. Simulation tests are a separate path with caches, authentication, and potentially costly model calls. Read the root contributor guide before running them.

## Launch from source

Open the repository in VS Code and choose **Launch Darbot SWE Extension – Watch Mode** from Run and Debug. The launch configuration starts the existing watch tasks and enables the extension's proposed APIs. The non-watch launch configuration is available when you already have a built bundle.

## Package

```powershell
npm run build
npm run package -- --allow-package-secrets sendgrid --out .build/darbot-swe.vsix
```

The narrowly scoped `sendgrid` exception matches the release pipeline's known false positives from minified `SG.prototype` symbols. Review package-scan output rather than suppressing all secret checks. Keep dependency collection enabled: `--no-dependencies` omits the TypeScript server plugin.

Normal `build` preserves the source manifest. `--patch-package-json` is reserved for release pipelines in disposable checkouts because it strips development metadata.

## Work on this website

```powershell
cd website
npm ci
npm run start
npm run build
```

The website has an independent lockfile and Docusaurus dependency set. A successful production build checks internal links. Publishing is handled by `.github/workflows/pages.yml`; public-site iterations are reviewed on the deployed github.io URL.
