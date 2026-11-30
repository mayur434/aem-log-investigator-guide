// The site address is set by the GitHub Pages workflow, so nothing here names an account.
module.exports = {
  title: 'AEMaaCS Log Investigator',
  tagline: 'Find what went wrong, from the logs, in minutes',
  favicon: 'img/logo.svg',
  url: process.env.DOCS_URL || 'http://localhost:3000',
  baseUrl: process.env.DOCS_BASE || '/',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  clientModules: [require.resolve('@fontsource-variable/inter')],
  presets: [['classic', { docs: { routeBasePath: '/', sidebarPath: require.resolve('./sidebars.js') }, blog: false, theme: { customCss: require.resolve('./src/css/custom.css') } }]],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    docs: { sidebar: { hideable: true } },
    navbar: {
      title: 'Log Investigator',
      logo: { alt: '', src: 'img/logo.svg' },
      hideOnScroll: false,
      items: [
        { to: '/overview', label: 'Overview', position: 'left' },
        { to: '/use-the-app/investigate', label: 'How to use', position: 'left' },
        { to: '/examples', label: 'Examples', position: 'left' },
        { to: '/how-it-is-built', label: 'How it is built', position: 'left' },
        { to: '/faq', label: 'Questions', position: 'left' }
      ]
    },
    footer: {
      style: 'light',
      links: [
        { title: 'Use the app', items: [{ label: 'Investigate a problem', to: '/use-the-app/investigate' }, { label: 'Reading the results', to: '/use-the-app/results' }, { label: 'Log files', to: '/use-the-app/log-files' }] },
        { title: 'Learn', items: [{ label: 'What this app does', to: '/overview' }, { label: 'Words you will see', to: '/words' }, { label: 'Examples', to: '/examples' }, { label: 'How it is built', to: '/how-it-is-built' }] },
        { title: 'For your role', items: [{ label: 'Accounts and clients', to: '/roles/accounts-clients' }, { label: 'Management', to: '/roles/management' }, { label: 'Architects', to: '/roles/architects' }, { label: 'Developers', to: '/roles/developers' }] }
      ],
      copyright: 'Screenshots use demo data.'
    }
  }
}
