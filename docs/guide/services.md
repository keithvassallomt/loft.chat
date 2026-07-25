# Supported Services

Loft supports six messaging services. Each one keeps its own separate login, cookies, and cache, so signing into one never affects another — and you can run any combination of them at once from the same app. Every service gets desktop notifications, unread badges, and per-service Do Not Disturb — see [Notifications & Badges](/guide/notifications).

::: tip
Loft can hold more than one account of the same service — a personal and a work Slack, two WhatsApp numbers. See [Multiple Accounts](/guide/multiple-accounts) for how to add and manage them.
:::

## WhatsApp

| | |
|---|---|
| **URL** | `https://web.whatsapp.com/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Desktop notifications with sender avatars |
| **Badges** | Unread count shown on the icon |

## Facebook Messenger

| | |
|---|---|
| **URL** | `https://www.facebook.com/messages/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Desktop notifications that open the right conversation when clicked |
| **Badges** | Unread count shown on the icon |

Messenger gets a couple of small touches in Loft: the page's own navigation banner is hidden so the conversation list fills the window, and notifications are de-duplicated so you only see one alert per message rather than one from Messenger and one from Loft.

## Slack

| | |
|---|---|
| **URL** | `https://app.slack.com/client/` |
| **Voice/Video Calling** | Yes (Huddles) |
| **Notifications** | Desktop notifications with sender avatars |
| **Badges** | Unread count shown on the icon |

## Telegram

| | |
|---|---|
| **URL** | `https://web.telegram.org/a/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Desktop notifications, de-duplicated the same way as Messenger |
| **Badges** | Unread count shown on the icon |

## Element (Matrix)

| | |
|---|---|
| **URL** | `https://app.element.io/` |
| **Voice/Video Calling** | Yes |
| **Notifications** | Desktop notifications with sender avatars |
| **Badges** | Unread room count shown on the icon |

Element runs against the public `app.element.io` instance by default, or you can point Loft at a self-hosted Element Web deployment via a **custom URL** in the service's settings.

## NextCloud Talk

| | |
|---|---|
| **URL** | Self-hosted (custom URL) |
| **Voice/Video Calling** | Yes |
| **Notifications** | Desktop notifications with sender avatars |
| **Badges** | Unread count shown on the icon |

NextCloud Talk is always self-hosted — there's no central instance like the others — so pointing Loft at your own server via a **custom URL** in the service's settings is required. The app's header and sidebar are hidden for a cleaner, more native feel, and notification avatars are fetched using your logged-in session so they display correctly.

## Adding a Service

All six services are available from the hub. Click **Add a service** (or **Add another**, for a further account of one you already have) and pick one to install — installing a service is independent of any other, so you can add any combination. For self-hosted services like NextCloud Talk and Element, set a custom URL pointing at your own instance from that service's settings.
