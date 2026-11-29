// The site address is set by the GitHub Pages workflow, so nothing here names an account.
module.exports = {
  title: 'AEMaaCS Log Investigator',
  tagline: 'Find what went wrong, from the logs, in minutes',
  url: process.env.DOCS_URL || 'http://localhost:3000',
  baseUrl: process.env.DOCS_BASE || '/',
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [['classic', { docs: { routeBasePath: '/', sidebarPath: require.resolve('./sidebars.js') }, blog: false, theme: { customCss: require.resolve('./src/css/custom.css') } }]],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: { title: 'Log Investigator Guide', items: [{ to: '/use-the-app/investigate', label: 'How to use', position: 'left' }, { to: '/examples', label: 'Examples', position: 'left' }, { to: '/faq', label: 'Questions', position: 'left' }] },
    footer: { style: 'light', copyright: 'Screenshots use demo data.' }
  }
}
