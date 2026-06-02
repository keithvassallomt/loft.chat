# Supported Services

Loft supports six messaging services. Each gets its own Chrome profile, tray icon, `.desktop` entry, and daemon instance.

## WhatsApp

| | |
|---|---|
| **URL** | `https://web.whatsapp.com/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Chrome native notifications (via `Notification` API) |
| **Badges** | Extracted from page title |

WhatsApp works with Chrome's built-in notification system. Loft intercepts these notifications to add Do Not Disturb support and forwards metadata to the daemon for desktop notification display with avatars.

## Facebook Messenger

| | |
|---|---|
| **URL** | `https://facebook.com/messages/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | DOM scraping with conversation linking |
| **Badges** | Extracted from DOM unread count |

Messenger receives special treatment in Loft:

- The Facebook navigation banner is removed so content fills the full viewport
- Notifications are scraped from the DOM rather than using Chrome's notification API, providing conversation links for click-to-navigate
- Notification avatars are cached locally for reuse

## Slack

| | |
|---|---|
| **URL** | `https://app.slack.com/client/` |
| **Voice/Video Calling** | Yes (Huddles) |
| **Notifications** | Intercepted and re-created with avatar icons |
| **Badges** | Extracted from page favicon/title |

Slack notifications are intercepted at the browser level and re-created with proper avatar icons scraped from the Slack sidebar. This enables richer desktop notifications with sender profile pictures.

## Telegram

| | |
|---|---|
| **URL** | `https://web.telegram.org/a/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Chrome native notifications (via `Notification` API) |
| **Badges** | Extracted from page title |

Telegram uses Chrome's built-in notification system, similar to WhatsApp.

## NextCloud Talk

| | |
|---|---|
| **URL** | `https://cloud.nextcloud.com/apps/spreed/` (self-hosted) |
| **Voice/Video Calling** | Yes |
| **Notifications** | Intercepted and re-created with avatar icons |
| **Badges** | Extracted from the conversation list |

NextCloud Talk is always self-hosted, so there is no central instance like the others. Point Loft at your own instance by setting a **custom URL** for the service. Loft intercepts Talk's notifications and replaces the generic Talk app icon with the correct sender avatar scraped from the conversation list (avatars are fetched in-page and inlined since they require your NextCloud session cookie).

## Element (Matrix)

| | |
|---|---|
| **URL** | `https://app.element.io/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Intercepted and re-created with avatar icons |
| **Badges** | Extracted from the page |

Element runs against the public `app.element.io` instance by default, or you can point Loft at a self-hosted Element Web deployment via a **custom URL**. Element serves avatars as `blob:` object URLs or authenticated Matrix media URLs that only the page can fetch, so Loft inlines them in-page before forwarding notifications to the daemon.

## Adding a Service

All six services are available in the Loft Manager. Click on a service to view its details page, then click Install. Each service is fully independent — you can install any combination of the six. For self-hosted services like NextCloud Talk and Element, you can set a custom URL pointing at your own instance.
