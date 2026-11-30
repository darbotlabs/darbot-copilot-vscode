---
title: Validation and known limitations
description: The observed local baseline and remaining work for Darbot SWE.
---

This is a **recorded local review from November 29, 2026**, not a continuously updated CI status dashboard.

## Verified locally

| Check | Observed outcome |
| --- | --- |
| Clean dependency install | Passed with Node 26.13.1 / npm 11.20.0 |
| Fresh build after archiving old output | Passed |
| Typecheck, all three targets | Passed |
| Full unit suite | 3,485 passed, 79 skipped |
| Extension integration suite on installed VS Code 1.147.0 | 92 passed, 7 pending |
| Focused identity/configuration tests after renaming | 37 passed |
| VSIX package, isolated install, launch | Passed |
| Darbot logo and product-name UI review | Visually checked in VS Code 1.148.0 |
| Dependency versions | No downgrades in the reviewed lockfile changes |

## Remaining limitations

- **Full lint is not green:** 4,777 existing formatting errors were reported after excluding generated `.build` files. Changed build/test files and the targeted branding files were linted separately.
- **Hosted model responses remain unverified:** the review did not complete GitHub authentication or exercise paid model simulations.
- **Proposed APIs can change:** an explicit enablement flag solves permission to use proposals, not incompatibility with a changed host API.
- **Claude sessions are experimental:** runtime logs reported an undeclared `claude-code` chat participant.
- **Companion integration:** the isolated profile reported the companion Copilot extension was not found.
- **Branding contracts need more review:** remaining command, participant, and context-key identifiers do not all follow the visible Darbot naming.
- **Walkthrough layout:** VS Code hides media in narrow editor panes. Expand the editor to inspect the logo artwork.

## What these results do not prove

A visible Chat pane does not prove successful hosted requests. Passing unit tests does not prove all proposed APIs work in a newer editor. Successful packaging does not prove every optional provider is configured. Skipped and pending tests are not counted as passes.

When reporting a new result, include the source commit, editor version, runtime versions, commands, exit statuses, and any authentication constraints. That makes future comparisons useful.
