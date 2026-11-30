---
title: Everyday workflows
description: Use workspace context, chat, edits, and validation together.
---

## Understand before editing

Open the relevant files and ask a bounded question in Chat:

> Explain this module's public contract. Identify its callers and the assumptions that should stay unchanged.

Use file context, selections, and `@workspace` where available. Check the cited files yourself. An answer without the right source context can sound plausible while missing the actual behavior.

## Make a focused change

For a known change, provide the desired outcome and constraints:

> Refactor this parser to separate validation from conversion. Preserve the exported API and existing error messages. Show the diff before adding unrelated cleanup.

Edit mode and inline editing are implemented in the source, but host releases can change how these surfaces appear. Inline chat is normally opened with `Ctrl+I` on Windows or Linux, or `Cmd+I` on macOS.

## Use Agent for a multi-step task

Agent mode runs a tool-calling loop. Describe the acceptance criteria, the allowed scope, and the checks that should be run:

> Reproduce the failing test, identify the cause, make the smallest fix, and run the relevant test file. Report any checks that could not run.

Review the enabled tools and confirmation prompts. Terminal commands and file edits can affect your workspace. Inspect the final diff and test output before committing.

## Work with notebooks and terminal output

Notebook features operate on notebook cells and context; executing cells also needs the appropriate kernel and dependencies. For terminal diagnosis, supply the actual command, working directory, and error output. Do not substitute a screenshot of a successful build for the exit status and logs.

## Close the loop

Before accepting a result, record:

- What changed and why.
- Which commands ran and their outcomes.
- Any skipped, pending, or unavailable checks.
- Whether authentication or a service dependency limited validation.

The [agent cards](/agents) make the intended inputs, outputs, and limitations of each capability easy to compare.
