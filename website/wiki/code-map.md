---
title: Code map
description: Find the owning module before making a change.
---

| Path | What to inspect |
| --- | --- |
| `package.json` | Commands, participants, tools, settings, proposals, scripts |
| `package.nls.json` | Manifest-facing localized strings |
| `assets/` | Darbot icons and other extension assets |
| `src/extension/extension/` | Activation, service registration, contributions |
| `src/extension/conversation/` | Chat participant registration and feedback |
| `src/extension/intents/` | Intent selection and agent tool loop |
| `src/extension/prompts/` | Prompt-tsx components and identity rules |
| `src/extension/tools/` | Tool schemas' runtime implementations and registration |
| `src/extension/chatSessions/` | Experimental session integrations |
| `src/extension/notebook/` | Notebook features |
| `src/platform/configuration/` | Settings contracts and defaults |
| `src/platform/parser/` | Tree-sitter/WASM structure extraction |
| `src/platform/tokenizer/` | Tokenizer resources and behavior |
| `src/util/vs/` | Reused VS Code utilities; follow upstream-copy conventions |
| `.esbuild.ts` | Extension, worker, test and simulation bundles |
| `script/postinstall.ts` | Asset preparation and pinned ZeroMQ checkout |
| `.vscode/tasks.json` | Existing build and watch tasks |
| `.vscode/launch.json` | Debug and extension-host launch configurations |
| `test/simulation/` | Simulation harness, caches, fixtures and workbench |
| `website/` | Docusaurus website, guides, wiki, agent cards and presentation |

Start with the manifest when a control is visible but does not work. Then check that its command, configuration, context key, or participant identifier matches the runtime consumer. The Darbot settings repair followed exactly this path.
