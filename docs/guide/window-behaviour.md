# Window Behaviour

Loft services run as chromeless Chrome windows with desktop-app-like behaviour.

## Closing the Window

Avoid clicking the browser's **X button** to close a Loft service window. Doing so will trigger Chrome's "Are you sure you want to leave this page?" warning, and if confirmed, the web app content will be fully unloaded — meaning it must reload from scratch the next time the window is shown.

Instead, use the **Loft Titlebar** to hide the window to the tray (see below). This keeps the web app loaded in the background so it can be restored instantly.

To fully quit a service, use the **Quit** option in the tray menu.

## Show / Hide

You can toggle a service window's visibility via:

- **Loft Titlebar** — hover near the top of the window to reveal it, then click the hide icon
- **Tray icon** — left-click to toggle, or use the Show/Hide menu item
- **D-Bus** — call `Toggle()`, `Show()`, or `Hide()` (see [D-Bus Interface](/guide/dbus))
- **Notification click** — clicking a desktop notification shows the window and navigates to the conversation

On GNOME, hidden Loft windows are removed from alt-tab, the Activities overview, and the dock — they only appear via their tray/panel icon or D-Bus.

## Loft Titlebar

Loft injects an optional in-page toolbar at the top of the Chrome window:

- **Hide to Tray** button — immediately hides the window to the tray without unloading content
- **Zoom In (+)** — increase page zoom by 10% (up to 300%)
- **Zoom Out (−)** — decrease page zoom by 10% (down to 30%)

The titlebar auto-hides at the top edge and slides into view when you hover near the top of the window.

### Toggle Titlebar

- **Service settings** in Loft Manager — "Show Loft Titlebar" toggle
- **D-Bus** — call `SetShowTitlebar(bool)` on the service interface

The zoom level and titlebar visibility are persisted per service.

## Window Persistence

- **Window position and size** are saved automatically and restored on next launch
- **Zoom level** is saved per service (range 30%–300%)

## Singleton Enforcement

Only one daemon instance can run per service. If you try to launch a second instance (e.g. clicking the desktop entry while the service is already running), the new process sends a `Show()` D-Bus call to the running instance and exits — bringing the existing window to the foreground instead.
