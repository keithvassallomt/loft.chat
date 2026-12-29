# Notifications & Badges

Loft provides full desktop notification support with sender avatars, click-to-navigate, and both global and per-service Do Not Disturb.

## Desktop Notifications

Loft sends notifications to your system's own notification popups, just like any other desktop app. Each one includes:

- **App name** — the service's display name (e.g. "WhatsApp")
- **Summary and body** — the message content
- **App icon** — the service's icon
- **Avatar** — the sender's profile picture, when available
- **Click action** — clicking the notification focuses the service window and navigates to the relevant conversation

### Incoming Calls

When someone calls you, in any of the six services, the notification stays on screen until the ringing stops. That is when you answer, or when the caller gives up. Click it to go to the call and answer there.

On GNOME, the Flatpak needs the [Loft Shell Helper](/guide/desktop-environments#loft-shell-helper) extension for this. Without it, the notification goes away after a few seconds, like any other.

To keep calls from ringing, see [Calls While DND Is On](#calls-while-dnd-is-on).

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
- that service is **already open and in front of you**

That last case means you don't get a popup from a service you are already looking at. Badges still update, and an incoming call still rings: Loft only skips the notification. In the [grid view](/guide/unified-view-grid), any service visible on screen counts as already in front of you, since you could be looking at any of the visible tiles.

There's also a **global** Do Not Disturb, independent of any single service's setting, that mutes every service at once.

### Toggling DND

- **Tray menu**: a global toggle at the top, plus a Do Not Disturb item on each service's row
- **Rail**: right-click a service's icon and choose **Do Not Disturb**
- **Hub**: a per-service DND toggle in that service's settings

### System Do Not Disturb

Loft also follows your system's own Do Not Disturb, so turning it on there silences Loft too, incoming calls included. There's no separate toggle to remember.

- **GNOME**: the Flatpak needs the [Loft Shell Helper](/guide/desktop-environments#loft-shell-helper) extension for this.
- **macOS**: this is **Focus**. Loft makes no sound while one is on, and macOS decides which notifications to show. If you let Loft through a Focus, you still see its messages and calls, but silently.

### While DND is active

- No desktop notifications are sent for whichever scope is active (system, global, or that service)
- Badge counts keep updating in the background
- The tray icon and its menu show no unread dot for a service you have muted in Loft
- Loft's own Do Not Disturb stays on across restarts

### Calls While DND Is On

Do Not Disturb covers calls as well as messages. While it is on, an incoming call doesn't ring and you get no notification for it. If you turn it on while a call is ringing, the ringing stops at once.

You can still make calls yourself, and you hear the usual tone while you wait for the other person to answer.

::: tip
DND is per-service, and each account of a service (see [Multiple Accounts](/guide/multiple-accounts)) has its own — you can mute a work Slack while a personal WhatsApp keeps notifying.
:::
