# Desktop Environment Integration

Loft provides deep integration with GNOME and KDE Plasma. Other desktop environments are supported through standard mechanisms.

## GNOME

### Loft Shell Helper Extension

On GNOME, Loft installs a companion Shell extension (`loft-shell-helper@chat.loft`) that provides:

- **Window focus/hide** — bypasses GNOME's focus-stealing prevention by calling `meta_window.activate()` from inside the compositor
- **Alt-tab filtering** — hidden Loft windows are removed from the alt-tab switcher
- **Overview filtering** — hidden windows don't appear in the Activities overview
- **Dock/dash filtering** — services with all windows hidden are removed from the dock
- **Native panel icons** — optional GNOME panel icons as an alternative to SNI tray icons

The extension is installed automatically to `~/.local/share/gnome-shell/extensions/loft-shell-helper@chat.loft/` when you install your first service.

### GNOME Tray Options

On GNOME, Loft defaults to using native panel icons via the Shell Helper extension. If you prefer SNI tray icons (e.g. with the AppIndicator extension), set `tray_backend = "sni"` in your [global configuration](/guide/global-config).

::: warning
Changes to the GNOME Shell extension require a logout/login on Wayland to take full effect. Running `gnome-extensions disable`/`enable` can reload simple changes but won't update certain internal state.
:::

## KDE Plasma

On KDE, Loft uses:

- **KWin scripting** via D-Bus (`org.kde.kwin.Scripting`) for window management — focusing, hiding, and setting skip-taskbar state
- **SNI tray icons** — native KStatusNotifierItem protocol for system tray integration with coloured PNG icons

No additional extensions are required on KDE — everything works out of the box.

## Other Desktops

On other desktop environments (XFCE, Cinnamon, MATE, etc.):

- **Window management** is handled by the Chrome extension using `chrome.windows.update()` — this works universally but can't bypass focus-stealing prevention
- **Tray icons** use the SNI protocol — most modern Linux desktops support this, though some may need an SNI host/watcher installed
