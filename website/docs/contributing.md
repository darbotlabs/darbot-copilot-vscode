---
title: Contribute a focused improvement
description: Report issues and submit reviewable changes to Darbot SWE.
---

## Report a reproducible issue

Open an [issue](https://github.com/darbotlabs/darbot-copilot-vscode/issues) with the extension version, VS Code version, operating system, steps, expected behavior, and actual result. For model-related issues, include the selected model and whether authentication succeeded.

Attach only relevant, redacted logs. Chat debug output can contain source files, prompts, terminal output, and other private context.

## Make a change

1. Read the [development guide](development.md) and relevant [wiki page](/wiki/overview).
2. Keep the change scoped to a concrete problem.
3. Reuse the existing scripts and services before adding new infrastructure.
4. Run checks that validate the changed behavior and inspect the resulting UI where relevant.
5. Explain what changed, why, how it was checked, and what remains unverified.

Do not update snapshots solely to make a failure disappear. Compare the old and new output and explain why the new expectation is correct.

## Improve the documentation

The site source lives in `website/`. Product guides are in `website/docs`; engineering knowledge lives in `website/wiki`. Agent cards share a data source with JSON export. Presentation mode is a React page with keyboard and fullscreen support.

Use the edit link on a documentation page to propose a change. Run `npm run build` from `website` to check links and MDX before publishing.

## Keep compatibility explicit

Brand labels and technical identifiers serve different purposes. If a setting, command, participant, or context key changes, trace every consumer and add the relevant contract checks. See [engineering decisions](/wiki/decisions).
