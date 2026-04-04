# Tray Icons

Every running Loft service gets a tray icon in your system tray. The tray icon provides quick access to common controls and displays badge counts for unread messages.

## Individual Mode

By default, each service gets its own tray icon:

![Individual tray icons on GNOME](/screenshots/gnome_individual.png){style="max-width: 360px"}

![Individual tray icons on KDE](/screenshots/kde_individual.png){style="max-width: 300px"}

Each icon shows:

- **Badge count** — a red dot or number overlay when there are unread messages
- **DND indicator** — a slash overlay when Do Not Disturb is active

**Left-click** the icon to toggle the window visibility (show/hide).

**Right-click** opens a menu with:

- **Show / Hide** — toggle window visibility
- **Do Not Disturb** — suppress notifications for this service (persists across restarts)
- **Quit** — shut down the daemon and Chrome process

## Combined Mode

You can merge all service icons into a single "Loft" icon. This is the default on GNOME and can be enabled on other desktops.

![Combined tray icon on GNOME](/screenshots/gnome_unified.png){style="max-width: 300px"}

![Combined tray icon on KDE](/screenshots/kde_unified.png){style="max-width: 300px"}

The combined icon shows a unified menu with sections for each running service:

- Service name with badge count
- Show/Hide toggle
- Do Not Disturb toggle per service

Services register and unregister dynamically as daemons start and stop.

To enable or disable combined mode, set `combine_tray_icons` in [global configuration](/guide/global-config).

## GNOME Panel Icons

On GNOME, Loft can use native panel icons via the Loft Shell Helper extension instead of SNI tray icons. This provides a more integrated experience:

![GNOME individual panel icons](/screenshots/gnome_individual.png){style="max-width: 360px"}

![GNOME combined panel icon](/screenshots/gnome_unified.png){style="max-width: 300px"}

The panel icons support badge counts, DND state indicators, and the same show/hide controls as SNI icons.

See [Desktop Environments](/guide/desktop-environments) for more on GNOME and KDE integration.

## Tray Backend

The tray backend is configurable via the `tray_backend` setting in [global configuration](/guide/global-config):

| Value | Description |
|-------|-------------|
| `auto` | Automatic detection (GNOME → `gnome-panel`, others → `sni`) |
| `gnome-panel` | Native GNOME Shell panel icons via Loft Shell Helper |
| `sni` | KStatusNotifierItem protocol (works on KDE, GNOME with AppIndicator, etc.) |
