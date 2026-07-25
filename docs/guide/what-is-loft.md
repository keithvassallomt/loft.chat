# What is Loft?

Loft is a desktop integration layer for messaging web apps on Linux. It gives you proper desktop apps for **WhatsApp**, **Facebook Messenger**, **Slack**, **Telegram**, **NextCloud Talk**, and **Element (Matrix)** — complete with voice/video calling, a combined system tray icon, badge counts, and desktop notifications. It's a **self-contained Electron app**: Electron bundles Chromium directly, so there's no external browser to install and no separate daemon to manage.

![Loft Hub — Light](/screenshots/hub_light.webp){style="max-width: 360px"}
![Loft Hub — Dark](/screenshots/hub_dark.webp){style="max-width: 360px"}

## The Problem

Messaging apps don't provide good native desktop apps on Linux. The common workarounds each have drawbacks:

- **Third-party Electron wrappers** (e.g. Ferdium): historically thought to lack voice/video calling because of WebRTC issues with Electron's Chromium build. That turned out not to be the real problem — calls, video, and screen-share all work fine in vanilla Electron. What actually broke wrappers like Ferdium was a missing `window.open` handler for call popups, not a fundamental Electron/WebRTC limitation.
- **PWAs from Chrome**: Full functionality works, but there's no tray icon and poor system integration.

## How Loft Solves This

Loft is a self-contained Electron app with Chromium bundled in — full WebRTC and codec support, in-process, with no external browser dependency. On top of that it gives you:

- A **unified window** with a service rail down the side — every running service in one place, plus a [grid view](/guide/unified-view-grid) to tile several at once and support for [multiple accounts](/guide/multiple-accounts) of the same service
- **Sandboxed preloads** for badge scraping and notification interception — these replace what used to be a Chrome extension
- A single combined **system tray icon** with badge counts and Do Not Disturb
- **Desktop notifications** with sender avatars and click-to-navigate
- **Close-to-tray** behaviour — the window hides, the app stays alive
- Deep integration with **GNOME Shell** and **KDE Plasma**

![Video calling in WhatsApp via Loft](/screenshots/video_call.webp)

## Architecture

Loft is **one Electron application**, not a manager GUI plus a separate background process for each service:

- A single **main process** (TypeScript) owns the service registry, window/view lifecycle, tray, notifications, D-Bus, config, and autostart
- A **hub window** (Svelte 5) is the manager UI — install/remove services, per-service and global settings, live running/badge status
- Each running service renders **in-process**, in its own `WebContentsView` inside the single Loft window, with its own titlebar view (icon, name, zoom, close) stacked above it — this is what makes calls, video, and screen-share work without a separate browser

```
loft                        → opens the hub window
loft --service=whatsapp     → routed into the single running Loft instance
                             → WhatsApp renders in-process in its own
                               session partition (persist:whatsapp)
```

There's no browser extension, no message-passing bridge to a background process, no per-service browser profile flag, and no external browser binary involved — sandboxed preloads take over the badge scraping and notification interception a browser extension used to do, running inside Electron's own renderer for each service.

## Packaging

Loft is available as:

- **RPM** package (Fedora, openSUSE, etc.)
- **DEB** package (Ubuntu, Debian, etc.)
- **AppImage** (universal)
- **Flatpak** on [FriendlyHub](https://friendlyhub.org)
