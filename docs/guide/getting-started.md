# Getting Started

## Prerequisites

Loft requires **Google Chrome** (version 137 or later). Only Google Chrome is officially supported because proprietary codecs are needed for voice and video calling. Other Chromium-based browsers may work but are not guaranteed.

If Chrome is not installed, the Loft Manager will show a prompt guiding you to install it.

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

1. Launch Loft from your application menu (or run `loft` in a terminal)
2. You'll see a list of available services: WhatsApp, Messenger, Slack, Telegram, NextCloud Talk, and Element (Matrix)
3. Click on a service to open its details page
4. Click **Install** — Loft will set up the Chrome extension, create a desktop entry, and configure native messaging
5. The service is now available in your application menu

![Loft Manager](/screenshots/main_light.png){style="max-width: 360px"}

## Launching a Service

Once installed, launch a service from your application menu (e.g. "Loft — WhatsApp") or from the terminal:

```sh
loft --service whatsapp
```

Chrome will open in app mode with the messaging web app. A tray icon will appear in your system tray.

![WhatsApp running in Loft](/screenshots/whatsapp_light.png)

## Service Settings

Click on an installed service in the Loft Manager to access its settings:

![Service Settings](/screenshots/service_settings.png){style="max-width: 300px"}

- **Start at Login** — automatically launch the service when you log in
- **Start Hidden** — start with the window hidden in the tray (only when autostarted)
- **Show Loft Titlebar** — display the in-page toolbar with hide-to-tray and zoom controls
- **Show Badges** — display unread message count on the tray icon

## Uninstalling a Service

Open the service settings in Loft Manager and click **Uninstall**. You'll be asked whether to also delete login data and the Chrome profile for that service.

## Command-Line Options

```
loft                        Launch the manager GUI
loft --service <name>       Run a service daemon (whatsapp, messenger, slack, telegram, talk, element)
loft --service <name> --minimized   Start with window hidden in tray
loft -v / --verbose         Enable verbose logging (debug/trace output)
```
