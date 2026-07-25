# Flatpak

Loft is available as a Flatpak package (`chat.loft.Loft`) on [FriendlyHub](https://friendlyhub.org).

## Installation

```sh
flatpak install chat.loft.Loft
```

## Sandboxing

Loft renders every service **in-process**, using Electron's own bundled Chromium — it never launches anything outside the sandbox to get calling to work. There's no host-execution permission and no sandbox escape in the picture at all.

That's what keeps the Flatpak manifest tight: `finish-args` grants only what Loft actually needs (network, audio/video for calls, notifications, the portals below) — no `--filesystem=home`.

::: info Flathub-clean, FriendlyHub by choice
Because the manifest doesn't need a sandbox escape, Loft is technically viable for Flathub. It isn't submitted there, though — distribution stays on [FriendlyHub](https://friendlyhub.org) and [GitHub Releases](https://github.com/keithvassallomt/loft/releases), matching how the DEB, RPM, and AppImage builds are distributed too.
:::

## Autostart under Flatpak

Login autostart (see [Auto Open & Autostart](/guide/autostart)) is written by the [XDG Background portal](https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Background.html) rather than by Loft writing the file directly — the sandbox doesn't allow direct access to `~/.config/autostart/`, so the manifest only needs read-only (`:ro`) access there. Outside Flatpak, Loft writes the entry itself. Either way, behaviour is the same: set a service's Auto Open to **On login** and Loft handles the rest.

## File Locations

When running as a Flatpak, Loft uses the same XDG paths as native installations, on the host filesystem (not sandboxed):

| Purpose | Path |
|---------|------|
| Config | `~/.config/loft/config.json` |
| Data & session partitions | `~/.local/share/loft/Partitions/` |
| Per-instance icons | `~/.local/share/loft/icons/` |
| Avatar cache | `~/.local/share/loft/avatars/` |
| GNOME Shell helper | `~/.local/share/gnome-shell/extensions/loft-shell-helper@loft.chat/` |

The GNOME Shell helper is installed from [extensions.gnome.org](https://extensions.gnome.org) via GNOME's own `InstallRemoteExtension` flow, not deployed by Loft itself — see [Desktop Environment Integration](/guide/desktop-environments).
