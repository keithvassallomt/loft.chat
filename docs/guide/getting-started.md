# Getting Started

## Installation

### Flatpak

Loft is available on [FriendlyHub](https://friendlyhub.org):

```sh
flatpak install chat.loft.Loft
```

<a href="https://friendlyhub.org" target="_blank">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="/screenshots/friendlyhub-badge-white.svg">
    <img src="/screenshots/friendlyhub-badge-black.svg" alt="Available on FriendlyHub" height="60">
  </picture>
</a>

### RPM (Fedora, openSUSE)

Download the `.rpm` package from the [releases page](https://github.com/keithvassallomt/loft/releases) and install:

```sh
sudo dnf install loft-*.rpm
```

### DEB (Ubuntu, Debian)

Download the `.deb` package and install:

```sh
sudo dpkg -i loft-*.deb
```

### AppImage

Download the AppImage, make it executable, and run:

```sh
chmod +x Loft-*.AppImage
./Loft-*.AppImage
```

## Installing a Service

1. Launch Loft from your application menu (or run `loft` in a terminal) — this opens the **hub**, Loft's manager window
2. The hub's gallery lists the available services: WhatsApp, Messenger, Slack, Telegram, NextCloud Talk, and Element (Matrix)
3. Click **Add** on a service to install it

That's it — Loft is one self-contained Electron app, so there's nothing else to set up: no browser extension, no messaging bridge to configure, no separate desktop entry to create by hand.

![Loft Hub](/screenshots/hub_light.png){style="max-width: 360px"}

## Launching a Service

Once installed, a service shows up in the hub with an **Open** button, and switching to it brings it into view inside Loft's single unified window alongside every other running service.

You can also open (or focus) a service straight from the terminal:

```sh
loft --service whatsapp
```

Loft holds a single-instance lock, so this doesn't start a second copy of the app — it routes the request to the already-running Loft instance, which opens or focuses that service within it.

![The unified window in Loft](/screenshots/unified_window.png)

## Service Settings

Click the gear icon on an installed service in the hub to access its settings:

![Service Settings](/screenshots/service_settings.png){style="max-width: 300px"}

- **Custom URL** — point Element or NextCloud Talk at a self-hosted instance instead of the public default
- **Auto Open** — a three-way choice: **Disabled**, **On login**, or **On launching Loft**
- **Show Badges** — display the unread message count on the tray icon
- **Do Not Disturb** — suppress desktop notifications for this service (badge counts keep updating)
- **Remove** — uninstall the service, with an option to also delete its login data

## Uninstalling a Service

Open the service's settings in the hub and click **Remove**. You'll be asked whether to also delete its login data.

## Command-Line Options

```
loft                                Launch the hub
loft --service <name>               Open/focus a service (whatsapp, messenger, slack,
                                     telegram, element, talk)
loft --service <name> --minimized   Start that service hidden in the tray (runs in the
                                     background; its window isn't shown)
loft -v / --verbose                 Accepted for compatibility; currently has no
                                     effect (nothing reads it yet).
```
