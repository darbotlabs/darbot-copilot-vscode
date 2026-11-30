---
title: Engineering decisions
description: Decisions made during the Darbot SWE review and documentation launch.
---

## Display identity is separate from compatibility identity

**Decision:** use Darbot SWE in product labels, the walkthrough, assistant identity, and review/log labels while retaining technical identifiers that the code and VS Code consume.

**Reason:** a blanket rename of settings, commands, or participants can disconnect the manifest from runtime consumers. The settings mismatch was repaired by aligning declarations with the existing configuration service.

**Follow-up:** audit remaining participant, command, and context-key parity as a distinct engineering task.

## Normal builds are repeatable

**Decision:** the normal build preserves the source manifest. Release-only metadata stripping requires an explicit flag.

**Reason:** the previous build made subsequent documented npm commands unavailable. A local build should not destroy the workflow that produced it.

## Upgrade to resolve incompatibility

**Decision:** update the JWT dependency chain for the observed Node 26 packaging failure rather than lowering the runtime.

**Reason:** the task required no package downgrades, and a compatible patch release resolved the observed failure. The lockfile comparison found no downgraded entries in the reviewed change.

## Documentation is part of the source

**Decision:** host the Docusaurus site, engineering wiki, agent-card data, and presentation in `website/`, with an independent lockfile and GitHub Pages workflow.

**Reason:** product guidance and engineering knowledge can be reviewed with code changes, built reproducibly, and linked to the implementation. The wiki is a section of the published site, not a separate mutable store.

## Demonstrations keep limitations visible

**Decision:** label experimental paths, date validation results, and distinguish local tests from authenticated workflows.

**Reason:** a polished UI should not imply stronger evidence than the project has. Presentation mode includes speaker notes that preserve these qualifications.
