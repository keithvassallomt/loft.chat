# What is Loft?

Loft is a desktop integration layer for messaging web apps on Linux. It gives you proper desktop apps for **WhatsApp**, **Facebook Messenger**, **Slack**, **Telegram**, **NextCloud Talk**, and **Element (Matrix)** — complete with voice/video calling, a combined system tray icon, badge counts, and desktop notifications. It's a single, self-contained app: no external browser to install, no browser extension to configure, and nothing running in the background beyond Loft itself.

![Loft Hub — Light](/screenshots/hub_light.webp){style="max-width: 360px"}
![Loft Hub — Dark](/screenshots/hub_dark.webp){style="max-width: 360px"}

## The Problem

Messaging apps don't provide good native desktop apps on Linux. The common workarounds each have drawbacks:

- **Third-party wrappers** (e.g. Ferdium): historically thought to lack voice/video calling. That turned out not to be a real limitation — calls, video, and screen-share can all work well; the wrappers that fail at this are usually just missing a small piece of handling for call pop-up windows, not hitting some fundamental barrier.
- **PWAs from Chrome**: Full functionality works, but there's no tray icon and poor system integration.

## How Loft Solves This

Loft has full calling support built in — voice, video, and screen-share all work, with no separate browser needed. On top of that it gives you:

- A **unified window** with a service rail down the side — every running service in one place, plus a [grid view](/guide/unified-view-grid) to tile several at once and support for [multiple accounts](/guide/multiple-accounts) of the same service
- No browser extension to install — badge counts and desktop notifications work out of the box
- A single combined **system tray icon** with badge counts and Do Not Disturb
- **Desktop notifications** with sender avatars and click-to-navigate
- **Close-to-tray** behaviour — the window hides, the app stays alive
- Deep integration with **GNOME Shell** and **KDE Plasma**

![Video calling in WhatsApp via Loft](/screenshots/video_call.webp)

## Packaging

Loft is available as:

- **RPM** package (Fedora, openSUSE, etc.)
- **DEB** package (Ubuntu, Debian, etc.)
- **AppImage** (universal)
- **Flatpak** on [FriendlyHub](https://friendlyhub.org)
