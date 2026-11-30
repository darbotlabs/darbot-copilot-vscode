const config = {
  title: 'Darbot SWE',
  tagline: 'A coding companion. An open workshop.',
  favicon: 'img/darbot.ico',
  url: 'https://darbotlabs.github.io',
  baseUrl: '/darbot-copilot-vscode/',
  organizationName: 'darbotlabs',
  projectName: 'darbot-copilot-vscode',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [['classic', {
    docs: { sidebarPath: './sidebars.js', editUrl: 'https://github.com/darbotlabs/darbot-copilot-vscode/edit/main/website/' },
    blog: false,
    theme: { customCss: './src/css/custom.css' },
  }]],
  plugins: [['@docusaurus/plugin-content-docs', {
    id: 'wiki', path: 'wiki', routeBasePath: 'wiki', sidebarPath: './wiki-sidebars.js',
    editUrl: 'https://github.com/darbotlabs/darbot-copilot-vscode/edit/main/website/',
  }]],
  themeConfig: {
    image: 'img/social.png',
    colorMode: { defaultMode: 'dark', disableSwitch: false, respectPrefersColorScheme: false },
    navbar: {
      title: 'Darbot SWE', logo: { alt: 'Darbot ghost logo', src: 'img/darbot.png' },
      items: [
        { to: '/docs/intro', label: 'Docs', position: 'left' },
        { to: '/wiki/overview', label: 'Wiki', position: 'left' },
        { to: '/agents', label: 'Agent cards', position: 'left' },
        { to: '/present', label: 'Present', position: 'left' },
        { to: '/search', label: 'Search', position: 'right' },
        { href: 'https://github.com/darbotlabs/darbot-copilot-vscode', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        { title: 'Build with Darbot', items: [{ label: 'Get started', to: '/docs/getting-started' }, { label: 'Agent cards', to: '/agents' }, { label: 'Downloads', to: '/docs/releases' }] },
        { title: 'Understand the code', items: [{ label: 'Architecture', to: '/wiki/architecture' }, { label: 'Build and test', to: '/docs/development' }, { label: 'Known limitations', to: '/docs/status' }] },
        { title: 'Make it better', items: [{ label: 'Contribute', to: '/docs/contributing' }, { label: 'Report an issue', href: 'https://github.com/darbotlabs/darbot-copilot-vscode/issues' }, { label: 'Source', href: 'https://github.com/darbotlabs/darbot-copilot-vscode' }] },
      ],
      copyright: 'DarbotLabs · Darbot SWE · MIT licensed. A community fork of GitHub Copilot Chat for VS Code. Not affiliated with or endorsed by GitHub or Microsoft.',
    },
    prism: { additionalLanguages: ['powershell', 'bash', 'json', 'yaml'] },
  },
};
module.exports = config;
