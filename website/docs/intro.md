---
title: Welcome to Darbot SWE
description: An open coding companion inside Visual Studio Code.
---

**Darbot SWE** brings conversational coding, workspace context, and agent workflows into Visual Studio Code. This repository is a community fork of GitHub Copilot Chat, with Darbot branding and improvements to its local development workflow.

It is a **VS Code extension**, not a standalone editor distribution. The workbench, Chat pane, settings UI, and much of the interaction model belong to VS Code. The extension supplies participants, prompts, tools, services, and feature contributions.

## Start with your task

| You want to… | Start here |
| --- | --- |
| Install the packaged extension | [Getting started](getting-started.md) |
| Understand chat, agent mode, and edits | [Everyday workflows](workflows.md) |
| Choose a capability | [Agent cards](/agents) |
| Build or change the extension | [Development](development.md) |
| Trace the internals | [Engineering wiki](/wiki/overview) |
| Explain the project to a team | [Presentation mode](/present) |

## What is included

- Conversational and workspace-oriented chat participants.
- Agent workflows built around enabled tools and a tool-calling loop.
- Inline and multi-file editing, notebook integration, and code review surfaces.
- A TypeScript codebase with Node and worker entry points, prompt-tsx, and WASM parsing.
- Unit, integration, and simulation test infrastructure.

Feature availability depends on the VS Code host, configuration, model access, and authentication. [Read the validation status](status.md) before treating a demo or a visible control as evidence of an end-to-end working feature.

## Project identity

The displayed name is **Darbot SWE**. The compatibility identifier remains `darbotlabs.copilot-chat`, and many settings retain `github.copilot.*` keys. These are technical contracts, not the product name. The original upstream license and attribution remain in the repository.

DarbotLabs is not affiliated with or endorsed by GitHub or Microsoft. Hosted service accounts, subscriptions, and terms are supplied by their respective providers.
