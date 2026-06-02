# What is Loft?

Loft is a desktop integration layer for messaging web apps on Linux. It gives you proper desktop apps for **WhatsApp**, **Facebook Messenger**, **Slack**, **Telegram**, **NextCloud Talk**, and **Element (Matrix)** — complete with voice/video calling, system tray icons, badge counts, and desktop notifications.

![Loft Manager — Light](/screenshots/main_light.png){style="max-width: 360px"}
![Loft Manager — Dark](/screenshots/main_dark.png){style="max-width: 360px"}

## The Problem

Messaging apps don't provide good native desktop apps on Linux. The common workarounds each have drawbacks:

- **Electron wrappers** (third-party apps): Voice and video calling is broken because Electron's custom Chromium build has WebRTC and codec issues.
- **PWAs from Chrome**: Full functionality works, but there's no tray icon and poor system integration.

## How Loft Solves This

Loft uses **real Google Chrome** in `--app=` mode with a companion browser extension and a Rust daemon for system integration. This gives you:

- A **chromeless window** with full WebRTC/codec support — Chrome handles it natively
- **System tray icons** with badge counts and Do Not Disturb
- **Desktop notifications** with avatars and click-to-navigate
- **Close-to-tray** behaviour — the window hides, the app stays alive
- **Autostart at login** with optional start-hidden mode
- Deep integration with **GNOME Shell** and **KDE Plasma**

![Video calling in WhatsApp via Loft](/screenshots/video_call.png)

## Architecture

There are two layers:

1. **Loft Manager** — a minimal Adwaita GUI for installing and uninstalling services
2. **Per-service daemon** — one instance per installed service, each with its own tray icon, Chrome window, and `.desktop` entry

```
loft (manager GUI)
  → Install WhatsApp  → creates .desktop file, registers service
  → Install Messenger → creates .desktop file, registers service

loft-whatsapp.desktop (user launches from app menu)
  → loft --service whatsapp
  → daemon launches Google Chrome with:
      --user-data-dir=~/.local/share/loft/profiles/whatsapp
      --load-extension=/path/to/loft/extension
      --app=https://web.whatsapp.com/
  → extension ↔ daemon via native messaging
  → daemon manages: tray icon, badge count, show/hide, notifications
```

## Packaging

Loft is available as:

- **RPM** package (Fedora, openSUSE, etc.)
- **DEB** package (Ubuntu, Debian, etc.)
- **AppImage** (universal)
- **Flatpak** on [FriendlyHub](https://friendlyhub.org)
