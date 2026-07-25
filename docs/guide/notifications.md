# Notifications & Badges

Loft provides full desktop notification support with sender avatars, click-to-navigate, and both global and per-service Do Not Disturb.

## Desktop Notifications

Loft sends notifications to your system's own notification popups, just like any other desktop app. Each one includes:

- **App name** — the service's display name (e.g. "WhatsApp")
- **Summary and body** — the message content
- **App icon** — the service's icon
- **Avatar** — the sender's profile picture, when available
- **Click action** — clicking the notification focuses the service window and navigates to the relevant conversation

### Avatars

Avatars are fetched using that service's own login, so an avatar behind a login — like on a self-hosted Element or NextCloud Talk server — loads correctly. Avatars are cached for about an hour and reused across sessions.

## Badge Counts

Each service shows how many unread messages it has, in two places:

- In that service's own titlebar, next to its name
- As an overlay on the tray icon — Loft shows one combined icon for every service, so the overlay reflects unread messages across all of them

Turn off badge display for a service with its **Show Badges** toggle in the hub. Turning badges off only hides the count in the UI — it doesn't stop Loft tracking new messages for that service.

## Do Not Disturb

You won't get a notification from a service when any of these is true:

- that service has **Do Not Disturb** turned on
- your **system** is set to Do Not Disturb
- that conversation is **already open and in front of you**

That last case means you don't get a redundant popup for a conversation already on screen — badges still update, Loft just skips the notification. In the [grid view](/guide/unified-view-grid), any service visible on screen counts as already in front of you, since you could be looking at any of the visible tiles.

There's also a **global** Do Not Disturb, independent of any single service's setting, that mutes every service at once.

### Toggling DND

- **Tray menu** — a global toggle at the top, plus a Do Not Disturb item on each service's row
- **Hub** — a per-service DND toggle in that service's settings

### System Do Not Disturb

Loft also watches your desktop's own Do Not Disturb setting live, so turning it on system-wide silences Loft too — there's no separate toggle to remember.

### While DND is active

- No desktop notifications are sent for whichever scope is active (system, global, or that service)
- Badge counts keep updating in the background
- The setting persists across restarts

::: tip
DND is per-service, and each account of a service (see [Multiple Accounts](/guide/multiple-accounts)) has its own — you can mute a work Slack while a personal WhatsApp keeps notifying.
:::
