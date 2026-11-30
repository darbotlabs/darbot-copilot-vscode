---
title: Agents, context, and tools
description: Understand the distinction between chat participants, modes, tools, and catalog cards.
---

## Modes are not the same as participants

**Ask**, **Agent**, and **Edit** describe ways to work in Chat. Participants such as Workspace, VS Code, and Terminal specialize the context and handling of a request. Custom agents supplied by your local setup may also appear in the host's picker; their presence does not mean they are bundled with this repository.

The [capability catalog](/agents) documents eight source-backed paths. Each card includes a sample prompt, inputs, outputs, constraints, and an implementation link. JSON exports are versioned documentation metadata, not A2A Agent Cards or callable remote endpoints.

## Context matters

Context can include selected code, open files, workspace search results, terminal output, and notebook cells. Select only material relevant to your task. Hosted model calls are subject to your provider configuration and policies.

## Tools extend the conversation

Tools are described in `package.json`, mapped through `toolNames.ts`, and implemented under `src/extension/tools`. The host's tool picker supplies a set of enabled tools. The agent's intent and model configuration further determine which are offered to the model.

Tools can also come from other VS Code extensions and configured MCP servers. This website does not install or connect MCP servers on your behalf.

## Review side effects

Tool calls that modify files, run commands, or perform other consequential actions should give you enough context to understand the operation. The existing tool framework supports confirmation messages. Do not accept a vague action merely because it appears in a chat transcript.

## Experimental sessions

The Claude Code session integration is present in source. The local UI review recorded an undeclared `claude-code` participant error. It remains experimental and is not represented as a verified hosted workflow.

For implementation details, read [tool authoring](/wiki/tool-authoring) and the [prompt system](/wiki/prompt-system).
