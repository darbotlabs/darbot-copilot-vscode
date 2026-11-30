---
title: Testing strategy
description: Choose the test layer that supports the claim you want to make.
---

## Unit tests

Vitest runs the `*.spec.ts` and `*.spec.tsx` suites, using a VS Code shim where appropriate. It covers configuration contracts, parser behavior, prompts, utilities, tools, and many service paths.

```powershell
npm run test:unit -- --maxWorkers=4
npm run test:unit -- src/extension/test/node/configurations.spec.ts
```

Configuration tests compare code-defined settings with the manifest and validate localization references. They caught the Darbot fork's disconnected settings identifiers.

## Extension-host tests

`npm run test:extension` uses the existing VS Code test CLI and bundled Mocha tests. Set `VSCODE_TEST_EXECUTABLE` to an installed editor to avoid a download when appropriate. Record that editor's version with the result.

## Simulations

Simulations can call hosted models and use repository-backed caches and baselines. Read the root contributor guide before running `simulate`, `simulate-require-cache`, or baseline-update commands. Do not refresh an expensive or stochastic baseline as a routine substitute for understanding a failure.

## Visual review

Check the installed extension, not just a mockup. Inspect the walkthrough, Chat pane, mode picker, settings, and extension-host logs. For this documentation site, inspect the live github.io deployment, including direct routes, navigation, search, cards, and presentation controls.

## Snapshot discipline

Read the difference first. Confirm whether it represents intended behavior, fixture drift, or a regression. Update only the affected snapshots and rerun the relevant tests. A snapshot records output; it does not prove the output is useful or correct.

See the dated [validation status](/docs/status) for the current recorded baseline.
