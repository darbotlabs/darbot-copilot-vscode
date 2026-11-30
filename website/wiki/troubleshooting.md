---
title: Troubleshooting
description: Resolve observed build and runtime problems using existing scripts.
---

## npm scripts disappear after a build

Older build behavior stripped scripts and dependencies from the source manifest. Normal builds now preserve it. If you intentionally ran `--patch-package-json`, recover the manifest from your source checkout while preserving any unrelated local changes. That flag is for disposable release checkouts.

## Cannot find module zeromq

The project prepares a pinned ZeroMQ checkout through postinstall. Some npm operations can prune it because it is managed outside the ordinary dependency graph.

```powershell
npm run postinstall
npm run typecheck
```

Inspect the postinstall log if its clone or binary preparation fails. Do not lower Node or substitute an arbitrary ZeroMQ version as the first response.

## Proposed API registration fails

Launch with `--enable-proposed-api darbotlabs.copilot-chat`. If the proposal no longer exists or has changed, this flag is insufficient: inspect the owning VS Code API and update the integration deliberately. The extension's minimum engine range is not a guarantee of proposed-API stability.

## Chat appears but models do not work

Inspect the output channel and extension-host logs. Confirm GitHub sign-in, model access, provider configuration, and companion integration. The local review recorded missing authentication and a missing companion extension. A visible composer is not a successful model call.

## Claude session registration fails

The local review found `chatParticipant must be declared in package.json: claude-code`. This integration remains experimental. Follow `src/extension/chatSessions/vscode-node/chatSessions.ts` and the manifest before changing it.

## Packaging reports SendGrid keys

The existing release pipeline uses a narrow exception for minified `SG.prototype` false positives. Inspect the matching strings, then use the documented `--allow-package-secrets sendgrid` option. Do not suppress all secret checks.

## ESLint runs out of memory

Generated `.build` content is now excluded. If lint completes but reports the existing formatting backlog, separate those findings from your patch. Do not mass-format unrelated source to make a small feature pass.

## Pages assets or routes return 404

Check the Docusaurus `url` and project `baseUrl`, the Pages deployment workflow, and whether the latest artifact deployed successfully. Test the direct published URL as well as client-side navigation. Review the live site after the deployment completes.
