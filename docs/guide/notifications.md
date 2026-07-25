# Notifications & Badges

Loft provides full desktop notification support with sender avatars, click-to-navigate, and both global and per-service Do Not Disturb.

## Desktop Notifications

Notifications go to your system's notification daemon over the standard `org.freedesktop.Notifications` D-Bus interface, on a **persistent connection** (via `dbus-next`) rather than one opened per notification — KDE's notification daemon closes a notification as soon as its sender disconnects, so the connection is kept open for as long as Loft runs. Each notification includes:

- **App name** — the service's display name (e.g. "WhatsApp")
- **Summary and body** — the message content
- **App icon** — the service's icon
- **Avatar** — the sender's profile picture, when available
- **Click action** — clicking the notification focuses the service window and navigates to the relevant conversation

### Avatars

Avatars are fetched in Loft's **main process**, through that service's own session partition (`session.fetch(url)`) rather than an anonymous request — so an avatar behind a login, like on a self-hosted Element or NextCloud Talk server, loads correctly using that service's own cookies. Fetched images are cached on disk at `~/.local/share/loft/avatars/` for about an hour and reused across sessions.

## Badge Counts

Each service extracts an unread count from the web app (its DOM, or for Element, `document.title`) and shows it in two places:

- In that service's own titlebar, next to its name
- As an overlay on the tray/panel icon — Loft shows one combined icon for every service, so the overlay reflects unread messages across all of them

Turn off badge display for a service with its **Show Badges** toggle in the hub, or via D-Bus:

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.SetBadgesEnabled false
```

Turning badges off only hides the count — `GetStatus()` still reports the true unread number. See the [D-Bus interface](/guide/dbus) for the full method list.

## Do Not Disturb

Loft shows a desktop notification only when **none** of the following apply:

- System-wide Do Not Disturb is active
- This service has its own DND turned on
- This service is both focused and visible right now

That last condition means you don't get a redundant desktop notification for a conversation already on screen — badges still update, Loft just skips the popup. In the [grid view](/guide/unified-view-grid), every visible cell counts as focused-and-visible while the Loft window itself has focus, since you could be watching any of them.

There's also a **global** Do Not Disturb, independent of any single service's setting, that mutes every service at once.

### Toggling DND

- **Tray menu** — a global toggle at the top, plus a Do Not Disturb item on each service's row
- **Hub** — a per-service DND toggle in that service's settings
- **D-Bus** — `SetDnd(true)` on a service's object, or `SetGlobalDnd(true)` on the root object

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.SetDnd true
```

### System DND detection

Loft watches your desktop's own Do Not Disturb state live, not just at startup:

- **GNOME** — the `show-banners` key under the `org.gnome.desktop.notifications` gsetting (negated: banners off means DND is on)
- **KDE** — the `Inhibited` property on `org.freedesktop.Notifications`

### While DND is active

- No desktop notifications are sent for whichever scope is active (system, global, or that service)
- Badge counts keep updating in the background
- The setting persists across restarts

::: tip
DND is per-service, and each account of a service (see [Multiple Accounts](/guide/multiple-accounts)) has its own — you can mute a work Slack while a personal WhatsApp keeps notifying.
:::
