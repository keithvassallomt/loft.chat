# What is Loft?

Loft is a desktop integration layer for messaging web apps on Linux, macOS and Windows. It gives you proper desktop apps for **WhatsApp**, **Facebook Messenger**, **Slack**, **Telegram**, **NextCloud Talk**, and **Element (Matrix)**, complete with voice/video calling, a combined system tray icon, badge counts, and desktop notifications. It's a single, self-contained app: no external browser to install, no browser extension to configure, and nothing running in the background beyond Loft itself.

![Loft Hub — Light](/screenshots/hub_light.webp){style="max-width: 360px"}
![Loft Hub — Dark](/screenshots/hub_dark.webp){style="max-width: 360px"}

## The Problem

Many messaging services have no good desktop app, least of all on Linux, and those that do each add one more app to run. The common workarounds each have drawbacks:

- **Third-party wrappers**: lack proper video-calling integration and have flaky tray-icon support.
- **PWAs from Chrome**: full functionality, but poor system integration.

## How Loft Solves This

Loft has full calling support built in — voice, video, and screen-share all work, with no separate browser needed. On top of that it gives you:

- A **unified window** with a service rail down the side — every running service in one place, plus a [grid view](/guide/unified-view-grid) to tile several at once and support for [multiple accounts](/guide/multiple-accounts) of the same service
- No browser extension to install — badge counts and desktop notifications work out of the box
- A single combined **system tray icon** with badge counts and Do Not Disturb
- **Desktop notifications** with sender avatars and click-to-navigate
- **Close-to-tray** behaviour — the window hides, the app stays alive
- Deep integration with **GNOME Shell**, **KDE Plasma**, **macOS** and **Windows**

![Video calling in WhatsApp via Loft](/screenshots/video_call.webp)

## Packaging

Loft is available as:

- **RPM** package (Fedora, openSUSE, etc.)
- **DEB** package (Ubuntu, Debian, etc.)
- **AppImage** (universal)
- **Flatpak** on [FriendlyHub](https://friendlyhub.org)
- **DMG** for macOS 15 or later, on Apple silicon
- **EXE** installer for Windows 11
