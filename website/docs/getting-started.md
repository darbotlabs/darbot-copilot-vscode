---
title: Install and launch
description: Install a Darbot SWE VSIX and launch it in an isolated VS Code profile.
---

## Choose a package

Download the `.vsix` asset from the [GitHub releases page](https://github.com/darbotlabs/darbot-copilot-vscode/releases). The initial Darbot SWE release is a development preview. See the release notes for the exact validation performed.

You need a current desktop VS Code installation. The manifest declares `^1.105.0-20251001`, but the extension uses proposed APIs that can change independently of that minimum version. The local review exercised VS Code 1.147.0 and visually checked branding in 1.148.0. Neither observation guarantees full compatibility with every host version.

## Install in an isolated profile

From the folder containing the downloaded package, run:

```powershell
code --extensions-dir .darbot/extensions --user-data-dir .darbot/profile --install-extension ./darbot-swe-0.33.1.vsix
code --new-window --extensions-dir .darbot/extensions --user-data-dir .darbot/profile --enable-proposed-api darbotlabs.copilot-chat
```

The separate directories keep this preview's settings and installed extensions away from your everyday VS Code profile. Use the same directories on subsequent launches.

The proposed-API flag is required for this development preview. It enables the declared proposals; it does not restore APIs that a newer VS Code release has removed.

## Verify the installation

1. Open the Extensions view and find **Darbot SWE** by publisher `darbotlabs`.
2. Open the Welcome page and select the **Darbot SWE** walkthrough.
3. Select **Meet Darbot SWE** to see the Darbot ghost logo and introduction.
4. Open Chat and inspect the available modes and model controls.
5. Check the **Darbot SWE Chat** output channel and extension-host logs if activation fails.

VS Code may hide walkthrough artwork when the editor pane is narrow. Widen the editor or temporarily hide the Chat sidebar to see the full introduction image.

## Connect model access

Hosted Copilot features use GitHub authentication and the applicable GitHub Copilot service entitlement. Complete sign-in yourself through VS Code. Never paste an access token into an issue, screenshot, or chat transcript.

The repository also contains provider integrations and model configuration surfaces. Their availability varies with host version and configuration; this release's review did not validate every provider or an authenticated hosted response.

## Build instead of downloading

Use the [development guide](development.md). Building and running offline unit tests do not require generating an OAuth token.
