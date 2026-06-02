import { Book, Download, Shield, LayoutGrid, Info } from 'lucide-react';

export const navigationItems = [
  { id: 'intro', icon: Info, label: 'What is Loft?', excerpt: 'Loft is a free, open-source Linux desktop app...' },
  { id: 'features', icon: LayoutGrid, label: 'Features', excerpt: 'We\'ve built Loft to feel entirely like it belongs...' },
  { id: 'download', icon: Download, label: 'Download', excerpt: 'Loft is available on almost every Linux distribution natively!' },
  { id: 'privacy', icon: Shield, label: 'Privacy Policy', excerpt: 'Loft is 100% open-source and does not track you.' },
  { id: 'docs', icon: Book, label: 'Docs', excerpt: 'User documentation', external: 'https://docs.loft.chat' },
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
Loft is a free, open-source Linux desktop app that turns web-based messaging services into **proper desktop applications** with full functionality!

Loft currently supports the following services:`,
    serviceIcons: [
      { name: 'Facebook Messenger', src: '/services/messenger.svg' },
      { name: 'WhatsApp', src: '/services/whatsapp.svg' },
      { name: 'Slack', src: '/services/slack.svg' },
      { name: 'Telegram', src: '/services/telegram.svg' },
      { name: 'NextCloud Talk', src: '/services/talk.svg' },
      { name: 'Element (Matrix)', src: '/services/element.svg' },
    ],
    footer: `> Unlike electron wrappers, Loft uses a real **Google Chrome** instance to ensure voice and video calling work flawlessly, paired with a Rust-based system daemon to provide native desktop integration like system tray icons and notifications!`,
    isUser: false,
  },
  {
    id: 'intro-bot-2',
    author: 'Loft Bot',
    time: loadTime,
    content: "Here is a quick look at the interface:",
    carousel: [
      { src: '/screenshots/main_light.png', darkSrc: '/screenshots/main_dark.png', caption: 'Loft allows you to install services and configure settings' },
      { src: '/screenshots/service_settings.png', caption: 'Service-specific settings configuration' },
      { src: '/screenshots/whatsapp_light.png', caption: 'Running WhatsApp smoothly in an isolated profile' },
      { src: '/screenshots/video_call.png', caption: 'Native voice and video calling support via Chrome' },
      { src: '/screenshots/gnome_unified.png', caption: 'Unified system tray integration on GNOME' },
      { src: '/screenshots/gnome_individual.png', caption: 'Individual service tray icons on GNOME' },
      { src: '/screenshots/kde_unified.png', caption: 'Unified system tray integration on KDE Plasma' },
      { src: '/screenshots/kde_individual.png', caption: 'Individual service tray icons on KDE Plasma' }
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
We've built Loft to feel entirely like it belongs on your Linux desktop:

- **Voice and video calling**: works out of the box because Loft uses real Chrome.
- **System tray icons**: each service gets its own tray icon with unread badge count (or you can use *combined* mode).
- **Desktop notifications**: native Linux styling with sender avatars.
- **Do Not Disturb**: per-service DND toggle directly from the tray menu.
- **Separate profiles**: each service runs in it's own insulated Chrome profile so logins *never* mix!`,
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
    content: `### Available Everywhere 🐧
Loft is available on almost every Linux distribution natively! 

> **Supported Formats:**
> - **RPM** (Fedora, RHEL)
> - **DEB** (Ubuntu, Debian)
> - **AppImage** (Universal)
> - **Flatpak** (via FriendlyHub)

*(You just need to make sure Google Chrome is installed on your system since Loft uses it natively).*`,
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
Loft is \`100% open-source\` (GPL-3.0-or-later) and does not track you. Everything is handled locally by the Rust daemon and Chrome extension, communicating solely via native messaging!`,
    isUser: false,
  }
];
