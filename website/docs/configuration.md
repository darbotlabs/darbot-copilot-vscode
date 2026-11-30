---
title: Configuration and identity
description: Configure Darbot SWE while preserving the extension's compatibility contracts.
---

## Find settings

Open VS Code Settings and search for `@ext:darbotlabs.copilot-chat`. The extension contributes stable, preview, and experimental settings. Check a setting's description and default before changing it.

Public configuration keys retain the `github.copilot.*` prefix. The configuration service reads those keys, and the existing configuration tests check them against the manifest. Renaming a visible product label is safe; changing a key without updating its consumers disconnects the UI from runtime behavior.

## Instructions

The codebase supports instruction files and settings-based instructions. Use concise instructions that describe the project, its conventions, and meaningful checks. Avoid duplicating the entire repository documentation in every prompt.

The conventional `.github/copilot-instructions.md` path remains part of the compatibility surface. The file name does not determine the displayed product name.

## Models and authentication

Use the model selector and provider setup offered by your VS Code host. GitHub-backed features need sign-in and service entitlement. Other provider paths may require their own configuration. The release does not bundle credentials.

## Telemetry and logs

The upstream extension integrates telemetry and respects VS Code's `telemetry.telemetryLevel` setting. Review the repository README and provider terms for context. Request logs can contain file contents, prompts, and terminal output; redact them before sharing.

## Naming boundaries

| Surface | Name or identifier |
| --- | --- |
| Product display name | Darbot SWE |
| Publisher | `darbotlabs` |
| Extension identifier | `darbotlabs.copilot-chat` |
| Package name | `copilot-chat` |
| Public setting prefix | `github.copilot.*` |
| Output channel | Darbot SWE Chat |

The remaining command, participant, and context-key branding differences need a separate compatibility audit. See [known limitations](status.md).
