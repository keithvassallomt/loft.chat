# Flatpak

Loft is available as a Flatpak package (`chat.loft.Loft`) on [FriendlyHub](https://friendlyhub.org).

## Installation

```sh
flatpak install chat.loft.Loft
```

## How It Works

Loft needs to launch Google Chrome on the host system (outside the Flatpak sandbox) because Chrome's proprietary codecs are required for voice/video calling. It does this via `flatpak-spawn --host`, which requires the `org.freedesktop.Flatpak` permission.

::: info Why not Flathub?
The `org.freedesktop.Flatpak` permission is effectively a sandbox escape, which Flathub's policies do not allow. Loft is distributed on [FriendlyHub](https://friendlyhub.org) instead.
:::

## Chrome with Flatpak

Loft supports Chrome installed in three ways:

1. **Native Chrome** — installed directly on the host via RPM/DEB
2. **Flatpak Chrome** — `com.google.Chrome` installed via Flatpak
3. **AppImage Chrome** — Chrome AppImage in `~/Applications/` or `~/.local/bin/`

All three are auto-detected. If using Flatpak Chrome, you can explicitly set it in your [global configuration](/guide/global-config):

```toml
chrome_path = "com.google.Chrome"
```

## File Locations

When running as a Flatpak, Loft uses the same XDG paths as native installations:

| Purpose | Path |
|---------|------|
| Config | `~/.config/loft/` |
| Data & profiles | `~/.local/share/loft/` |
| GNOME extension | `~/.local/share/gnome-shell/extensions/loft-shell-helper@chat.loft/` |
| Logs | `~/.local/share/loft/logs/` |
| Avatar cache | `~/.local/share/loft/avatars/` |

These directories are on the host filesystem (not sandboxed), so Chrome and the notification daemon can access them.
