---
title: Tool authoring
description: Add a tool through the existing manifest and runtime registry.
---

Read the repository's [detailed tool guide](https://github.com/darbotlabs/darbot-copilot-vscode/blob/main/docs/tools.md) before adding a tool.

## Decide whether it belongs here

A built-in tool should support a core editor workflow or the search/edit/terminal loop. A capability that already exists in another extension or MCP server may be better configured there than duplicated in this codebase.

## Wire the contract

1. Add the tool's description and input schema under `contributes.languageModelTools` in `package.json`.
2. Add the matching tool-name mapping in `src/extension/tools/common/toolNames.ts`.
3. Implement the behavior under `src/extension/tools/node` or the appropriate runtime layer.
4. Register it through the tool registry and include its import in the relevant aggregate registration file.
5. Add meaningful tests for inputs, outputs, errors, and side effects.

Use the existing path-representation service for model-facing paths. Keep the runtime input interface aligned with the manifest schema. Return actionable errors that explain what failed and what the caller can do next.

## Confirm consequential work

Tools with side effects must use the existing confirmation mechanism where appropriate. A confirmation should describe the operation clearly enough to support an informed decision. Avoid prompts that merely say “continue” without naming the action.

## Validate in the right environments

Unit tests can exercise the implementation and result shape. Extension-host tests cover editor APIs. Simulations can exercise model/tool interactions, but require the documented cache and authentication setup. Keep these claims separate when reporting results.
