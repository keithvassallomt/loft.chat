# Window Behaviour

Every running service lives in a real window — the unified Loft window by default, or its own detached window if you've turned that on (see [Unified View & Grid](/guide/unified-view-grid)). Above the service's page sits a titlebar Loft draws itself, not a browser chrome you're borrowing, so it behaves the same everywhere the page can appear: unified, detached, or as a cell in the grid.

## Closing a window

Click the titlebar's close (✕) and the window **hides to the tray** — it doesn't quit. The service keeps running in the background, so its badge count and notifications keep working while it's hidden. There's no separate minimise button: close *is* hide, and because there's no browser tab underneath, there's no confirmation prompt warning you the page is about to unload.

To fully quit a service instead, use its **Quit** entry in the tray — under that service's own submenu. This closes just that service's window; everything else keeps running.

Quitting the whole app — **Quit Loft** in the tray — closes every window and exits Loft.

::: tip
Advanced users who want to script Loft — quitting, toggling services, or checking status from the command line — can use the [D-Bus interface](/guide/dbus).
:::

## The titlebar

The titlebar is a **structural** part of every service window, always present above its page:

- the service's icon and name
- a live unread count
- zoom-out / zoom-in buttons (labelled with a plain "A", not `+`/`-`)
- the close (✕) button

It isn't a toggle and it doesn't auto-hide — there's nothing to hover for. (In the grid, each cell gets the same titlebar as its own header strip; see [Unified View & Grid](/guide/unified-view-grid).)

## Show / Hide / Focus

Besides the titlebar's close button, you can show or hide a service's window from:

- **Rail** — click a service's icon to bring it forward
- **Tray** — left-click to toggle, or use a service's Show/Hide menu entry
- **Notification click** — shows the window and navigates to the relevant conversation

Loft brings a service's window to the front reliably on both GNOME and KDE. On GNOME, a hidden window also stays out of alt-tab, the Activities overview, and the dock until you bring it back via the rail or tray.

## Moving a service without losing state

A service isn't pinned to one window. Move it between the unified window, its own detached window, and the grid as often as you like — its page stays **live** the whole time, because Loft keeps it running instead of reloading it. Scroll position, a half-typed draft, even an ongoing voice or video call (including screen-share) all survive the move. See [Unified View & Grid](/guide/unified-view-grid) for how detaching and the grid work.

## Window persistence

Window bounds and each service's zoom level (30%–300%, i.e. 0.3×–3.0×) are saved automatically and restored the next time that window appears.

## One Loft, always

Only one copy of Loft ever runs at a time. If you open a service's launcher from your applications menu while Loft is already running, it won't start a second copy — Loft simply brings that service's window to the front instead.
