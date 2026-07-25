# Desktop Environment Integration

Loft provides deep integration with GNOME and KDE Plasma. Other desktop environments are supported through standard mechanisms.

## GNOME

### Loft Shell Helper

On GNOME, focus/hide that bypasses focus-stealing prevention, hiding minimized windows from alt-tab/the overview/the dock, and the native panel menu all come from the **Loft Shell Helper**, a small GNOME Shell extension (`loft-shell-helper@loft.chat`).

Loft doesn't bundle or deploy this extension itself. The first time it's needed, Loft checks whether it's already installed (`org.gnome.Shell.Extensions.GetExtensionInfo`) and, if not, prompts you to install it. Accepting hands off to GNOME's own `InstallRemoteExtension` dialog, which downloads the helper from [extensions.gnome.org](https://extensions.gnome.org/), installs it, and enables it — in-process, on request, the same way any other GNOME Shell extension gets installed.

Once installed, the helper provides:

- **Window focus/hide** — bypasses GNOME's focus-stealing prevention by calling `meta_window.activate()` from inside the compositor
- **Alt-tab / overview / dock filtering** — hidden Loft windows are removed from the alt-tab switcher, the Activities overview, and the dock
- **Native panel menu** — the combined tray menu rendered as a real GNOME panel button, instead of an SNI icon

Loft is one process hosting every account, so every Loft window shares a single application identity (one `WM_CLASS`) — there's no more one-class-per-service the helper could key off. Instead it matches windows **by title**: a window belongs to a service if its caption equals that service's display name, or starts with the display name followed by `(`.

::: tip
Changes to the helper's JavaScript only take effect after the GNOME Shell session restarts — a logout/login on Wayland. That's a concern for whoever is updating the extension itself, not something an ordinary Loft update makes you do: the helper is versioned and shipped independently on extensions.gnome.org, separately from Loft's own releases.
:::

### GNOME Tray Options

Loft defaults to native panel icons via the Loft Shell Helper. If you'd rather use SNI tray icons instead (for example with the AppIndicator extension), set `trayBackend` to `"sni"` in `~/.config/loft/config.json` — see [global configuration](/guide/global-config).

## KDE Plasma

On KDE, Loft uses:

- **KWin scripting** via D-Bus (`org.kde.kwin.Scripting`) for window management — focusing, hiding, and setting skip-taskbar state. As on GNOME, windows are matched by caption rather than by class.
- **SNI tray icons** — the native StatusNotifierItem protocol for system tray integration.

No additional extensions are required on KDE — everything works out of the box.

## Other Desktops

On other desktop environments (XFCE, Cinnamon, MATE, etc.):

- **Window management** falls back to Electron's own `window.show()` / `window.hide()`. This works on any desktop but, unlike the GNOME helper or KWin scripting, can't bypass focus-stealing prevention.
- **Tray icons** use the SNI protocol — most modern Linux desktops support this, though some may need an SNI host/watcher installed.
