# Window Behaviour

Every running service lives in a real Electron window — the unified Loft window by default, or its own detached window if you've turned that on (see [Unified View & Grid](/guide/unified-view-grid)). Above the service's page sits a titlebar Loft draws itself, not a browser chrome you're borrowing, so it behaves the same everywhere the page can appear: unified, detached, or as a cell in the grid.

## Closing a window

Click the titlebar's close (✕) and the window **hides to the tray** — it doesn't quit. The service keeps running in the background, so its badge count and notifications keep working while it's hidden. There's no separate minimise button: close *is* hide, and because there's no browser tab underneath, there's no confirmation prompt warning you the page is about to unload.

To fully quit a service instead, use **Quit**:

- **Tray** — that service's submenu has its own Quit entry
- **D-Bus** — `Quit()` on that service's object (see [D-Bus Interface](/guide/dbus))

Either one closes just that service's window; everything else keeps running.

Quitting the whole app — **Quit Loft** in the tray, or `Quit()` on the root D-Bus object — closes every window and exits the process.

## The titlebar

The titlebar is a **structural** part of every service window, always present above its page:

- the service's icon and name
- a live unread count
- zoom-out / zoom-in buttons (labelled with a plain "A", not `+`/`-`)
- the close (✕) button

It isn't a toggle and it doesn't auto-hide — there's nothing to hover for. (In the grid, each cell gets the same titlebar as its own header strip; see [Unified View & Grid](/guide/unified-view-grid).)

## Show / Hide / Focus

Besides the titlebar's close button, a service window's visibility can be toggled from:

- **Rail** — click a service's icon to bring it forward
- **Tray** — left-click to toggle, or use a service's Show/Hide menu entry
- **D-Bus** — `Toggle()`, `Show()`, or `Hide()` on that service's object (see [D-Bus Interface](/guide/dbus))
- **Notification click** — shows the window and navigates to the relevant conversation

How "show" and "hide" actually reach the window depends on your desktop:

- **GNOME** — routed through the Shell helper's `FocusWindow`/`HideWindow`, which bypasses GNOME's focus-stealing prevention. Hidden windows are also removed from alt-tab, the Activities overview, and the dock — they only reappear via the panel/tray or D-Bus.
- **KDE** — routed through KWin scripting.
- **Other desktops** — Electron's own `window.show()` / `window.hide()`.

## Moving a service without losing state

A service isn't pinned to one window. Move it between the unified window, its own detached window, and the grid as often as you like — its page stays **live** the whole time, because Loft re-parents the running page instead of reloading it. Scroll position, a half-typed draft, even an ongoing voice or video call (including screen-share) all survive the move. See [Unified View & Grid](/guide/unified-view-grid) for how detaching and the grid work.

## Window persistence

Window bounds and each service's zoom level (30%–300%, i.e. 0.3×–3.0×) are saved automatically and restored the next time that window appears.

## Single instance

The single-instance lock is for the **whole app**, not per service — only one Loft process ever runs. Launching a second one (e.g. `loft --service=slack` while Loft is already running) doesn't start a second copy: the new process hands its arguments to the running instance and exits, and the running instance brings the requested service to the foreground instead.
