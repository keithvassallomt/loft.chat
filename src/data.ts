import { Book, Download, Shield, LayoutGrid, Info } from 'lucide-react';

export const navigationItems = [
  { id: 'intro', icon: Info, label: 'What is Loft?', excerpt: 'Loft is a free, open-source desktop app...' },
  { id: 'features', icon: LayoutGrid, label: 'Features', excerpt: 'We\'ve built Loft to feel entirely like it belongs...' },
  { id: 'download', icon: Download, label: 'Download', excerpt: 'Loft is available for Linux, macOS and Windows.' },
  { id: 'privacy', icon: Shield, label: 'Privacy Policy', excerpt: 'Loft is 100% open-source and does not track you.', href: '/privacy.html' },
  { id: 'docs', icon: Book, label: 'Docs', excerpt: 'User documentation', href: 'https://docs.loft.chat' },
];

const now = new Date();
const loadTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export const messages = [
  // INTRO SECTION
  {
    id: 'intro',
    author: 'You',
    time: loadTime,
    content: "Hey! I keep hearing about Loft. What exactly is it?",
    isUser: true,
  },
  {
    id: 'intro-bot',
    author: 'Loft Bot',
    time: loadTime,
    content: `### Welcome to Loft! 🚀
Loft is a free, open-source desktop app for Linux, macOS and Windows that turns web-based messaging services into **proper desktop applications** with full functionality!

Loft currently supports the following services:`,
    serviceIcons: [
      { name: 'Facebook Messenger', src: '/services/messenger.svg' },
      { name: 'WhatsApp', src: '/services/whatsapp.svg' },
      { name: 'Slack', src: '/services/slack.svg' },
      { name: 'Telegram', src: '/services/telegram.svg' },
      { name: 'NextCloud Talk', src: '/services/talk.svg' },
      { name: 'Element (Matrix)', src: '/services/element.svg' },
    ],
    footer: `> Loft is a single **self-contained Electron app** that bundles Chromium directly — no separate browser to install — so you get a real browser tab's full functionality (voice, video, screen-share all work flawlessly) *plus* native desktop integration: a combined tray icon, unread badge counts, native notifications, and close-to-tray!`,
    isUser: false,
  },
  {
    id: 'intro-bot-2',
    author: 'Loft Bot',
    time: loadTime,
    content: "Here is a quick look at the interface:",
    carousel: [
      { src: '/screenshots/hub_light.webp', darkSrc: '/screenshots/hub_dark.webp', caption: 'The hub: install services and manage settings in one place' },
      { src: '/screenshots/unified_window.webp', caption: 'Every service lives in one unified window with a service rail' },
      { src: '/screenshots/grid.webp', caption: 'Grid view tiles several services at once, side by side' },
      { src: '/screenshots/multiple_accounts.webp', caption: 'Add multiple accounts of the same service' },
      { src: '/screenshots/service_settings.webp', caption: 'Per-service settings, including Auto Open on login or launch' },
      { src: '/screenshots/video_call.webp', caption: 'Native voice and video calling, working entirely in-process' },
      { src: '/screenshots/tray_menu.webp', caption: 'One combined tray icon for every service on GNOME' },
      { src: '/screenshots/tray_menu_kde.webp', caption: 'One combined tray icon for every service on KDE Plasma' },
      { src: '/screenshots/tray_menu_macos.webp', caption: 'The same menu in the macOS menu bar' },
      { src: '/screenshots/tray_menu_windows.webp', caption: 'The same menu on Windows 11' }
    ],
    isUser: false,
  },
  
  // FEATURES SECTION
  {
    id: 'features',
    author: 'You',
    time: loadTime,
    content: "That sounds awesome. What features does it have?",
    isUser: true,
  },
  {
    id: 'features-bot',
    author: 'Loft Bot',
    time: loadTime,
    content: `### Fully Featured & Native.
We've built Loft to feel entirely like it belongs on your desktop, whether that's Linux, macOS or Windows:

- **Unified window**: every service lives in one window with a service rail down the side — no window clutter.
- **Grid view**: tile several services at once and see them all side by side.
- **Multiple accounts**: add more than one account of the same service.
- **One combined tray icon**: a single tray icon for everything, with a live unread badge count.
- **Desktop notifications**: native styling for Linux, macOS and Windows, with sender avatars.
- **Do Not Disturb**: per-service DND, on top of system-wide DND.
- **Auto Open**: launch a service on login, on launching Loft, or leave it disabled — your call.
- **Voice, video and screen-share**: all work out of the box, entirely in-process.
- **Isolated sessions**: each service keeps its own session, so logins *never* mix!
- **Bubbles**: pin the chats, groups and channels you keep coming back to for easy access.
- **Developer mode**: for the curious and the tinkerers.`,
    isUser: false,
  },

  // DOWNLOAD SECTION
  {
    id: 'download',
    author: 'You',
    time: loadTime,
    content: "Where can I download it?",
    isUser: true,
  },
  {
    id: 'download-bot',
    author: 'Loft Bot',
    time: loadTime,
    content: `### Available Everywhere 🐧🍎🪟
Loft is available for Linux, macOS and Windows!

> **Linux:**
> - **RPM** (Fedora, RHEL)
> - **DEB** (Ubuntu, Debian)
> - **AppImage** (Universal)
> - **Flatpak** (via FriendlyHub)
>
> **macOS:**
> - **DMG** (macOS 15 or later, Apple silicon)
>
> **Windows:**
> - **EXE** installer (Windows 11). It isn't signed yet, so Windows may warn about it: choose **More info**, then **Run anyway**.`,
    isUser: false,
  },

  // PRIVACY SECTION
  {
    id: 'privacy',
    author: 'You',
    time: loadTime,
    content: "What about your Privacy Policy?",
    isUser: true,
  },
  {
    id: 'privacy-bot',
    author: 'Loft Bot',
    time: loadTime,
    content: `### Open Source & Secure 🛡️
Loft is \`100% open-source\` (GPL-3.0-or-later) and does not track you. Everything is handled locally by the app itself, with each service kept in its own isolated session.

The full story is in the [privacy policy](/privacy.html).`,
    isUser: false,
  }
];
