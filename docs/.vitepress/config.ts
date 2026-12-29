import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Loft',
  description: 'Desktop integration for messaging apps on Linux, macOS and Windows',
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Loft Docs',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'loft.chat', link: 'https://loft.chat' },
    ],
    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'What is Loft?', link: '/guide/what-is-loft' },
          { text: 'Getting Started', link: '/guide/getting-started' },
        ],
      },
      {
        text: 'Features',
        items: [
          { text: 'Unified View & Grid', link: '/guide/unified-view-grid' },
          { text: 'Pinned Conversations', link: '/guide/pinned-conversations' },
          { text: 'Multiple Accounts', link: '/guide/multiple-accounts' },
          { text: 'Supported Services', link: '/guide/services' },
          { text: 'Tray Icon', link: '/guide/tray-icons' },
          { text: 'Notifications & Badges', link: '/guide/notifications' },
          { text: 'Window Behaviour', link: '/guide/window-behaviour' },
          { text: 'Desktop Environment Integration', link: '/guide/desktop-environments' },
        ],
      },
      {
        text: 'Configuration',
        items: [
          { text: 'Global Settings', link: '/guide/global-config' },
          { text: 'Per-Service Settings', link: '/guide/service-config' },
          { text: 'Auto Open & Autostart', link: '/guide/autostart' },
        ],
      },
      {
        text: 'Advanced',
        items: [
          { text: 'D-Bus Interface (Linux)', link: '/guide/dbus' },
          { text: 'Flatpak', link: '/guide/flatpak' },
          { text: 'Developer Mode', link: '/guide/developer-mode' },
          { text: 'Troubleshooting', link: '/guide/troubleshooting' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/keithvassallomt/loft' },
    ],
    footer: {
      message: 'Released under the GPL-3.0 License.',
      copyright: 'Copyright © 2025-present Keith Vassallo',
    },
    search: {
      provider: 'local',
    },
  },
})
