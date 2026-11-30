# Darbot SWE website

Docusaurus documentation, engineering wiki, agent cards, and presentation mode.

```sh
npm ci
npm run start
npm run build
```

The independent `package-lock.json` makes the site install reproducible. The production build validates internal links. `.github/workflows/pages.yml` publishes `website/build` to https://darbotlabs.github.io/darbot-copilot-vscode/.

- `docs/`: product and contributor guides
- `wiki/`: engineering knowledge base
- `src/data/agents.js`: capability catalog and downloadable card data
- `src/data/catalog.js`: page-title/topic search index
- `src/pages/present.jsx`: presentation controls and slide content
- `src/css/custom.css`: visual system and responsive layouts

Review changes on the live GitHub Pages deployment after publication. Do not add credentials, local profiles, or generated extension logs to the website.

The website uses upward overrides for `serialize-javascript` 7.1.4, `tinypool` 2.2.0, and `uuid` 11.1.1 to resolve advisories in Docusaurus's build-tool dependencies without downgrading Docusaurus. Reassess these overrides when upgrading Docusaurus; validate with a clean `npm ci`, `npm audit`, and a production build.
