# Darbot SWE

<img src="assets/darbot.png" alt="Darbot ghost logo" width="128" />

**A coding companion. An open workshop.**

Darbot SWE is a community fork of GitHub Copilot Chat for Visual Studio Code. It brings workspace questions, tool-assisted coding, inline edits, and notebook workflows into the editor. This repository contains the extension source and its documentation website.

[Documentation](https://darbotlabs.github.io/darbot-copilot-vscode/) · [Engineering wiki](https://darbotlabs.github.io/darbot-copilot-vscode/wiki/overview/) · [Agent cards](https://darbotlabs.github.io/darbot-copilot-vscode/agents/) · [Presentation](https://darbotlabs.github.io/darbot-copilot-vscode/present/) · [Releases](https://github.com/darbotlabs/darbot-copilot-vscode/releases)

## Install the preview

Download `darbot-swe-0.33.1.vsix` from [GitHub Releases](https://github.com/darbotlabs/darbot-copilot-vscode/releases). Use a separate VS Code profile for this development preview:

```powershell
code --extensions-dir .darbot/extensions --user-data-dir .darbot/profile --install-extension ./darbot-swe-0.33.1.vsix --force
code --extensions-dir .darbot/extensions --user-data-dir .darbot/profile --enable-proposed-api darbotlabs.copilot-chat .
```

The visible product name is **Darbot SWE**. The extension identifier remains `darbotlabs.copilot-chat` for compatibility. This is a VS Code extension; VS Code supplies the surrounding workbench. Hosted features require the applicable provider authentication and access, including a GitHub Copilot plan for Copilot-hosted services. Darbot SWE does not provide a separate subscription or hosted model service.

See the [quickstart](https://darbotlabs.github.io/darbot-copilot-vscode/docs/getting-started/) for compatibility and setup details.

## Build from source

Follow the runtime requirements in `.nvmrc` and `package.json`, then use the existing build scripts:

```powershell
npm ci
npm run build
npm run typecheck
npm run test:unit -- --run
npm run package -- --allow-package-secrets sendgrid --out .build/darbot-swe-0.33.1.vsix
```

The narrow `sendgrid` packaging exception matches the existing release pipeline's false positive handling. Keep normal dependency collection enabled so the TypeScript server plugin is included. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [development guide](https://darbotlabs.github.io/darbot-copilot-vscode/docs/development/) for integration tests, native dependencies, and launch configurations.

## Documentation and wiki

The Docusaurus website lives in `website/`. Guides, the engineering wiki, eight capability cards, topic search, and a keyboard-driven presentation are versioned alongside the code.

```powershell
cd website
npm ci
npm run build
npm start
```

GitHub Actions deploys the site to [GitHub Pages](https://darbotlabs.github.io/darbot-copilot-vscode/) on changes to `website/` on `main`. See [website/README.md](website/README.md) for content ownership and deployment details.

## Preview status

The November 29, 2026 local review recorded 3,485 passing unit tests (79 skipped), 92 passing extension integration tests (7 pending), three passing typecheck targets, and successful packaging, isolated installation, and UI launch. These are recorded results, not live CI badges.

Authenticated hosted responses remain unverified. Full lint has an existing formatting backlog, and Claude sessions have a known participant-registration issue. Read the [validation status and limitations](https://darbotlabs.github.io/darbot-copilot-vscode/docs/status/) before relying on the preview.

## Contribute and license

Start with [CONTRIBUTING.md](CONTRIBUTING.md), keep patches focused, and include the commands and results used to validate them. Report reproducible issues in the [issue tracker](https://github.com/darbotlabs/darbot-copilot-vscode/issues).

Licensed under [MIT](LICENSE.txt). Upstream copyrights and third-party notices are retained. Darbot SWE is not affiliated with or endorsed by GitHub or Microsoft.
