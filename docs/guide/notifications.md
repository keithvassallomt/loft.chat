# Notifications & Badges

Loft provides full desktop notification support with sender avatars, click-to-navigate, and per-service Do Not Disturb.

## Desktop Notifications

Notifications are sent to your system's notification daemon via the standard `org.freedesktop.Notifications` D-Bus interface. They include:

- **App name** — the service display name (e.g. "WhatsApp")
- **Summary and body** — message content
- **App icon** — the service icon
- **Avatar image** — sender's profile picture when available
- **Click action** — clicking a notification shows the service window and navigates to the relevant conversation

### Avatar Handling

- Avatar images from data URIs are decoded and cached locally
- HTTP avatar URLs are downloaded and cached
- Cached avatars are stored at `~/.local/share/loft/avatars/` and reused across sessions

## Badge Counts

Each service extracts unread message counts from the web app's DOM. The count is displayed:

- In the tray icon title (e.g. "WhatsApp (3)")
- As a visual overlay on the tray icon (red dot or count)
- On GNOME panel icons as a badge

You can disable badge display per service with the **Show Badges** toggle in service settings, or via the D-Bus interface:

```sh
gdbus call --session \
  --dest chat.loft.WhatsApp \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.SetBadgesEnabled false
```

## Do Not Disturb

Each service has an independent Do Not Disturb (DND) mode that suppresses notifications while keeping the service running.

### How to Toggle DND

- **Tray menu** — check the "Do Not Disturb" item
- **D-Bus** — call `SetDnd(true)` on the service interface
- **Config file** — set `do_not_disturb = true` in the service TOML file

### DND Behaviour

When DND is active:

- No desktop notifications are sent
- The tray icon shows a DND overlay
- Badge counts continue to update (you can still see unread counts)
- The setting persists across restarts

::: tip
DND is per-service. You can mute Slack notifications while keeping WhatsApp notifications active.
:::
