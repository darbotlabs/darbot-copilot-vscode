---
title: Releases and downloads
description: Find packaged previews, release notes, and checksums.
---

## Download Darbot SWE

Use the [GitHub releases page](https://github.com/darbotlabs/darbot-copilot-vscode/releases) for the current packaged preview and its exact commit. Releases include the VSIX, notes describing validation and limitations, and a checksum file.

The initial Darbot SWE preview is **0.33.1**. It includes the Darbot name and icon, local build fixes, configuration alignment, and this documentation site. It remains a preview because authenticated workflows and all host compatibility paths have not been validated.

## Verify a download

Compare the VSIX's SHA-256 hash with the published checksum file:

```powershell
Get-FileHash .\darbot-swe-0.33.1.vsix -Algorithm SHA256
```

A checksum detects corruption or a mismatch with the listed asset. It is not a publisher signature.

## Install or update

```powershell
code --extensions-dir .darbot/extensions --user-data-dir .darbot/profile --install-extension ./darbot-swe-0.33.1.vsix --force
```

Reload the Darbot window after updating. The extension keeps its existing compatibility identifier, so installing the new package updates the same extension rather than creating a second product entry.

## Release checklist

1. Run relevant tests, typecheck, and the production build.
2. Package with normal dependency collection and inspect the VSIX contents.
3. Commit the source, tag the exact release commit, and attach the package and checksum.
4. Publish limitations and skipped checks in the release notes.
5. Verify the installed UI and the live documentation site.

See [validation status](status.md) for the recorded local baseline and outstanding work.
