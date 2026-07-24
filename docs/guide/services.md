# Supported Services

Loft supports six messaging services. Each one renders **in-process**, in its own Electron **session partition** (`persist:<id>`) — not a separate browser profile — so logins, cookies, and cache stay isolated per service. There's no per-service daemon: one Loft process hosts every installed service, each in its own `WebContentsView` inside the shared window.

::: tip
Loft can hold more than one account of the same service — a personal and a work Slack, two WhatsApp numbers. See [Multiple Accounts](/guide/multiple-accounts) for how kinds and instances work.
:::

## WhatsApp

| | |
|---|---|
| **URL** | `https://web.whatsapp.com/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Sandboxed preload override |
| **Badges** | Extracted from `aria-label`/title |

WhatsApp's badge count is read from the chat list's `aria-label`/title attributes. Notifications go through the sandboxed preload's `Notification` override, which relays them to the main process for desktop display with Do Not Disturb support and avatars.

## Facebook Messenger

| | |
|---|---|
| **URL** | `https://www.facebook.com/messages/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | DOM scrape-only, with conversation linking |
| **Badges** | Extracted from unread conversation count |

Messenger receives special treatment in Loft:

- The Facebook navigation banner is de-chromed so content fills the window
- Notifications are DOM-scrape-only — Messenger's own native notifications are suppressed rather than relayed, to avoid showing the same message twice
- Scraped notifications carry conversation links for click-to-navigate

## Slack

| | |
|---|---|
| **URL** | `https://app.slack.com/client/` |
| **Voice/Video Calling** | Yes (Huddles) |
| **Notifications** | Sandboxed preload override, with avatar scan |
| **Badges** | Extracted from unread channel rows |

Slack notifications go through the same preload override as WhatsApp, with sender avatars scanned from the Slack sidebar and attached to the desktop notification.

## Telegram

| | |
|---|---|
| **URL** | `https://web.telegram.org/a/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | DOM scrape-only |
| **Badges** | Extracted from unread conversation count |

Like Messenger, Telegram's native notifications are suppressed and Loft relies on DOM scraping instead, to avoid duplicate notifications.

## Element (Matrix)

| | |
|---|---|
| **URL** | `https://app.element.io/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Sandboxed preload override |
| **Badges** | Extracted from `document.title` (`[N]`) |

Element runs against the public `app.element.io` instance by default, or you can point Loft at a self-hosted Element Web deployment via a **custom URL**. Its room list is virtualized with hashed CSS-module classes, so badges aren't DOM-scraped — instead Loft reads the unread room count Element itself writes into `document.title` as `[N]`. Notifications go through the standard preload override path, same as Slack and WhatsApp.

## NextCloud Talk

| | |
|---|---|
| **URL** | Self-hosted (`customUrl`) |
| **Voice/Video Calling** | Yes |
| **Notifications** | Sandboxed preload override |
| **Badges** | Sum of `.counter-bubble__counter` values |

NextCloud Talk is always self-hosted — there's no central instance like the others — so pointing Loft at your own server via a **custom URL** in the service's settings is effectively required. Talk's badge count sums every `.counter-bubble__counter` element in the conversation list (non-numeric or mention-only bubbles count as 1). Notifications go through the same preload override as Element and Slack; avatars are resolved in the **main process** via the service's authenticated session partition (`session.fetch`), since a NextCloud avatar URL needs your login cookie to load. The app header and sidebar are de-chromed so the conversation view fills the window.

## Adding a Service

All six services are available from the hub. Click **Add a service** (or **Add another**, for a further account of one you already have) and pick one to install — installing a service is independent of any other, so you can add any combination. For self-hosted services like NextCloud Talk and Element, set a custom URL pointing at your own instance from that service's settings.
