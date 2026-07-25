# Tray Icons

Loft shows a single combined **Loft** icon in your system tray (or GNOME panel) — one icon, however many services you run. It carries an overlay for unread count and Do Not Disturb state across all of them, and its menu is where you show, hide, mute, and quit any service without opening the hub.

## The Loft menu

**Left-click** the icon to open a menu listing every configured service:

![Loft tray menu on GNOME](/screenshots/tray_menu.webp){style="max-width: 340px"}
![Loft tray menu on KDE](/screenshots/tray_menu_kde.webp){style="max-width: 340px"}

- A **Do Not Disturb** toggle at the top, for muting notifications globally
- One row per service, each with:
  - **Show / Hide** — toggle that service's window
  - **Do Not Disturb** — mute just this service
  - **Quit** — close that service's window (the account stays configured; it just isn't running)
- **Settings** — opens the hub
- **Quit Loft** — closes every window and exits Loft entirely

Launching a service moves its row up among the running services; quitting one moves it back down to the configured-but-not-running services you can relaunch from the same menu — either way, everything you've added stays listed in this one menu.

## Tray style

Loft automatically picks the right tray style for your desktop — a native panel icon on GNOME, and a standard system-tray icon everywhere else. The menu is the same either way, so you don't need to think about which one you're using.

If you'd like to change it — for example to use a standard tray icon on GNOME instead of the panel button — advanced users can override this in [global configuration](/guide/global-config).

See [Desktop Environments](/guide/desktop-environments) for more on GNOME and KDE integration.
