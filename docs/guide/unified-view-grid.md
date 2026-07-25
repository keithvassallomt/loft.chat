# Unified View & Grid

Loft opens every running service inside **one window** by default, rather than a separate window per app. A rail of service icons runs down the left edge — click an icon to bring that service full-size into the window's content area.

![Unified window](/screenshots/unified_window.webp)

## The unified window

Whichever service is showing has its own structural titlebar across the top of the content area, with:

- the service's name
- a live unread count
- zoom-out / zoom-in buttons
- a close (✕) button

Click ✕ and the service hides to the tray — it keeps running in the background, so badges and notifications keep working. Click its rail icon again and it reappears exactly as you left it.

Drag rail icons up and down to reorder them; the order is remembered.

## Detaching a service

Some services work better in a window of their own — on a second monitor, say, or side-by-side with the unified window. There are three ways to detach one: turn on **Open in its own window** in that service's settings, **right-click its icon in the rail** and choose the same, or just **drag its rail icon out of the window onto the desktop**. However you do it, the service becomes a top-level window with the same titlebar, and the choice is remembered per service, so it stays detached across restarts until you switch it off again.

A service can't be both detached and placed in the grid (below) at once — turning one on turns the other off automatically.

## Moving a service without losing state

Move a service between the unified window, its own detached window, and the grid as often as you like — nothing about it reloads. Your place, drafts, and even an ongoing voice or video call (including screen-share) are all preserved across the move.

## Grid view

A pinned **Grid** entry sits at the top of the rail. Select it to tile several live services at once inside the window, instead of showing just one full-size.

![Grid view](/screenshots/grid.webp)

- **Add** a service to the grid by dragging its rail icon in, or with the **＋** button in the titlebar. Drop it against a cell's edge to choose which half of that cell it takes.
- **Resize** cells by dragging the gutter between them.
- **Move** a cell by dragging its header handle.
- **Remove** a cell with its ✕ — the service keeps running and stays in the rail, it just leaves the grid.

The grid's arrangement — which services, and how the space is split between them — is remembered across restarts.

Zoom acts on whichever cell is currently focused; click a cell to focus it.

::: tip
Grid and detached are mutually exclusive per service. Dragging a detached service's icon into the grid re-attaches it automatically.
:::
