---
title: Architecture
description: Host ownership, runtime boundaries, and the chat request path.
---

## Ownership boundaries

VS Code owns the workbench, editor, Chat pane, model picker, and extension host. Darbot SWE contributes feature behavior through the extension manifest and registered services. This distinction matters when investigating a UI issue: some controls are host-owned and cannot be renamed or redesigned by changing an extension asset.

```text
VS Code workbench
  Chat / editor / notebooks / terminal
                 |
  Participants and feature contributions
                 |
  Intent selection and prompt rendering
                 |
  Model request <--> tool-calling loop
                 |
  Tools, workspace services, provider integrations
```

## Three code layers

| Layer | Responsibility |
| --- | --- |
| `src/extension` | Feature behavior, contributions, prompts, intents, tools |
| `src/platform` | Shared configuration, authentication, networking, search, parsing, telemetry |
| `src/util` | Utilities and reused VS Code infrastructure |

Runtime suffixes such as `common`, `node`, `vscode`, `vscode-node`, and `vscode-worker` express where a component can run. Shared code should not acquire Node-only APIs merely for convenience.

## Entry points and registration

Desktop activation starts at `src/extension/extension/vscode-node/extension.ts`. Worker activation has its own entry point under `vscode-worker`. Contributions and services are assembled in the corresponding `contributions.ts` and `services.ts` files.

`ChatAgentService` registers participants. Request handlers route requests into intents and prompt rendering. Agent mode uses `toolCallingLoop.ts` to coordinate model responses, tool calls, and follow-up turns.

## Important external boundaries

Hosted models require provider access and authentication. Filesystem operations, terminal commands, and notebook execution are separate side-effect boundaries. The prompt context and request logs can contain workspace data. Tests use shims and fixtures to exercise many paths without a real host or provider, so passing those tests does not replace an authenticated integration check.
