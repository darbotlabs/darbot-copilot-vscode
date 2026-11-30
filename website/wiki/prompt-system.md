---
title: Prompt system
description: Composable, token-aware prompts and identity behavior.
---

Prompts are composed with `@vscode/prompt-tsx`. A prompt is a tree of components, not one large string. Components can provide system, user, and assistant messages, incorporate context, and use priorities to fit the available token budget.

## Follow the request

1. A participant handler receives the request and context.
2. The intent determines the appropriate prompt and behavior.
3. Prompt rendering collects the message tree and relevant context.
4. The renderer fits the result to the model's token budget.
5. A model response may trigger tool execution and another prompt turn.

The main agent prompt lives in `src/extension/prompts/node/agent/agentPrompt.tsx`. Identity rules live in `src/extension/prompts/node/base/copilotIdentity.tsx`; the displayed assistant identity is Darbot SWE.

## Validate prompt changes

Inspect the rendered prompt, not just the TSX source. A lower-priority component can be pruned, and a seemingly small wording change may alter snapshots or behavior. The debug view can help inspect requests, but its output may contain private workspace content.

Run the relevant prompt tests. During the branding review, identity snapshots were changed only after confirming that the output differed in the intended Darbot name and already-existing fixture formatting.

Do not interpret a passing snapshot as evidence that a model follows the instructions reliably. Service-backed evaluations are a different test layer with separate costs, credentials, and caches.
