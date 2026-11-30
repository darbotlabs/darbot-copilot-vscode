---
title: Engineering wiki
description: A source-backed guide to Darbot SWE internals.
---

The wiki is the project's engineering knowledge base. It lives alongside the source, is reviewed through Git, and is published as part of this Docusaurus website.

## Trace a question

| Question | Page |
| --- | --- |
| Where does a chat request go? | [Architecture](architecture.md) |
| Which directory owns this feature? | [Code map](code-map.md) |
| How is a prompt assembled? | [Prompt system](prompt-system.md) |
| How do I add a tool? | [Tool authoring](tool-authoring.md) |
| What does the build produce? | [Build system](build-system.md) |
| Which tests should I run? | [Testing](testing.md) |
| Why did this command fail? | [Troubleshooting](troubleshooting.md) |
| Why were these choices made? | [Engineering decisions](decisions.md) |

## Maintenance rules

Prefer exact source paths over vague descriptions. Separate observed behavior from intended architecture. When a command or configuration changes, update its guide and the relevant troubleshooting note in the same patch. Date recorded test results rather than presenting them as live status.

The original [CONTRIBUTING.md](https://github.com/darbotlabs/darbot-copilot-vscode/blob/main/CONTRIBUTING.md) and [tool guide](https://github.com/darbotlabs/darbot-copilot-vscode/blob/main/docs/tools.md) remain useful detailed references.
