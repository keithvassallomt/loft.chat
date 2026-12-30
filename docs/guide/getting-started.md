# Getting Started

## Installation

Loft runs on [Linux](#linux), [macOS](#macos) and [Windows](#windows). Everything except the FriendlyHub version is on the [releases page](https://github.com/keithvassallomt/loft/releases).

### Linux

#### Flatpak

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

#### RPM (Fedora, openSUSE)

Download the `.rpm` package from the [releases page](https://github.com/keithvassallomt/loft/releases) and install:

```sh
sudo dnf install loft-*.rpm
```

#### DEB (Ubuntu, Debian)

Download the `.deb` package and install:

```sh
sudo dpkg -i loft_*.deb
```

#### AppImage

Download the AppImage, make it executable, and run:

```sh
chmod +x Loft-*.AppImage
./Loft-*.AppImage
```

### macOS

Loft needs macOS 15 or later, on a Mac with Apple silicon.

1. Download the `.dmg` file from the [releases page](https://github.com/keithvassallomt/loft/releases) and open it
2. Drag **Loft** into your **Applications** folder
3. Open Loft from Applications

macOS asks before Loft can send notifications, see whether a Focus is on, or use your microphone and camera. You can change your answers later: see [macOS](/guide/desktop-environments#macos).

### Windows

Loft needs Windows 11.

1. Download the `.exe` installer from the [releases page](https://github.com/keithvassallomt/loft/releases)
2. Run it. The installer isn't signed yet, so Windows may warn about it: choose **More info**, then **Run anyway**
3. Loft installs without any more questions, then opens. From then on, it is in the Start menu

### New Versions

On macOS and Windows, Loft asks GitHub once a day whether there is a newer version. When there is one, a green arrow appears at the bottom of the rail, and clicking it opens the download page. Install the new version over the old one: your logins and settings stay. Loft never installs anything by itself. If you don't want it to ask, turn off **Tell me about new versions** in Loft's settings.

On Linux, Loft doesn't check. The FriendlyHub version is updated along with your other Flatpaks, and the other packages are on the releases page.

## Installing a Service

1. Open Loft from your application menu on Linux, from Applications on macOS, or from the Start menu on Windows. This opens the **hub**, Loft's manager window
2. The hub's gallery lists the available services: WhatsApp, Messenger, Slack, Telegram, NextCloud Talk, and Element (Matrix)
3. Click **Add** on a service to install it

That's it — Loft is a self-contained app, so there's nothing else to set up: no browser extension to install, and no separate desktop shortcut to create by hand.

![Loft Hub](/screenshots/hub_light.webp){style="max-width: 360px"}

## Launching a Service

Once installed, a service shows up in the hub with an **Open** button, and switching to it brings it into view inside Loft's single unified window alongside every other running service.

You can also open (or focus) a service straight from the terminal:

::: code-group
```sh [Linux]
loft --service=whatsapp
```
```sh [macOS]
open -n -b chat.loft.Loft --args --service=whatsapp
```
```powershell [Windows]
start loft.exe --service=whatsapp
```
:::

If Loft is already running, this doesn't open a second copy — it just brings that service into view in the existing window.

![The unified window in Loft](/screenshots/unified_window.webp)

## Service Settings

Click the gear icon on an installed service in the hub to access its settings:

![Service Settings](/screenshots/service_settings.webp)

- **Custom URL** — point Element or NextCloud Talk at a self-hosted instance instead of the public default
- **Auto Open** — a three-way choice: **Disabled**, **On login**, or **On launching Loft**
- **Show Badges** — display the unread message count on the tray icon
- **Do Not Disturb**: silence this service's notifications and incoming calls (badge counts keep updating)
- **Remove** — uninstall the service, with an option to also delete its login data

## Uninstalling a Service

Open the service's settings in the hub and click **Remove**. You'll be asked whether to also delete its login data.

## Command-Line Options

These are the same on every system. On macOS, put them after `open -n -b chat.loft.Loft --args`, and on Windows, use `start loft.exe` instead of `loft`.

```
loft                                Launch the hub
loft --service=<name>               Open/focus a service (whatsapp, messenger, slack,
                                     telegram, element, talk)
loft --service=<name> --minimized   Start that service hidden in the tray (runs in the
                                     background; its window isn't shown)
loft --quit                         Close the Loft that is running
loft -v / --verbose                 Accepted for compatibility; currently has no
                                     effect (nothing reads it yet).
```
