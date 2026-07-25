# Desktop Environment Integration

Loft provides deep integration with GNOME and KDE Plasma. Other desktop environments are supported through standard mechanisms.

## GNOME

### Loft Shell Helper

On GNOME, reliably bringing a service's window to the front, hiding minimized windows from alt-tab/the overview/the dock, and the native panel menu all come from the **Loft Shell Helper**, a small GNOME Shell extension.

Loft doesn't come with this extension built in. The first time it's needed, Loft checks whether it's already installed and, if not, prompts you to install it. Accepting hands off to GNOME's own install dialog, which downloads the helper from [extensions.gnome.org](https://extensions.gnome.org/), installs it, and enables it — the same way any other GNOME Shell extension gets installed.

Once installed, the helper provides:

- **Reliable window focus/hide** — bringing a service's window to the front, or hiding it, works consistently even in cases where GNOME would otherwise get in the way
- **Alt-tab / overview / dock filtering** — hidden Loft windows are removed from the alt-tab switcher, the Activities overview, and the dock
- **Native panel menu** — the combined tray menu rendered as a real GNOME panel button, instead of a standard tray icon

::: tip
Changes to the helper only take effect after the GNOME Shell session restarts — a logout/login on Wayland. That's a concern for whoever is updating the extension itself, not something an ordinary Loft update makes you do: the helper is versioned and released independently on extensions.gnome.org, separately from Loft's own releases.
:::

### GNOME Tray Options

Loft defaults to a native panel icon via the Loft Shell Helper. If you'd rather use a standard tray icon instead (for example with the AppIndicator extension), advanced users can switch this in [global configuration](/guide/global-config).

## KDE Plasma

On KDE, Loft integrates with the window manager directly to focus, hide, and manage windows, and shows a standard system-tray icon.

No additional extensions are required on KDE — everything works out of the box.

## Other Desktops

On other desktop environments (XFCE, Cinnamon, MATE, etc.):

- **Window management** falls back to the same show/hide behavior every window uses. This works on any desktop, though window focusing may occasionally be less reliable than on GNOME or KDE.
- **Tray icons** use a standard system-tray protocol — most modern Linux desktops support this, though some may need a tray/indicator extension installed.
