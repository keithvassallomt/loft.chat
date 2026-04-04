import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Loft',
  description: 'Desktop integration for messaging apps on Linux',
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
          { text: 'Supported Services', link: '/guide/services' },
          { text: 'Tray Icons', link: '/guide/tray-icons' },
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
          { text: 'Autostart', link: '/guide/autostart' },
          { text: 'Chrome Detection', link: '/guide/chrome' },
        ],
      },
      {
        text: 'Advanced',
        items: [
          { text: 'D-Bus Interface', link: '/guide/dbus' },
          { text: 'Flatpak', link: '/guide/flatpak' },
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
