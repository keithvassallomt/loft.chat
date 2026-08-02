# Pinned Conversations

Any chat, channel or room you keep coming back to can live in the rail as its own round button — a **pinned conversation**, or "bubble". It shows that person's or group's picture, badged with the icon of the service it came from. Click it and Loft takes you straight there.

![Pinned conversations in the rail](/screenshots/bubbles_rail.webp)

Pinned conversations work across all six services — WhatsApp, Messenger, Slack, Telegram, Element and NextCloud Talk — and they're remembered across restarts.

## Pinning a Conversation

Open the conversation you want to pin, then either:

- click the **pin** button (⚲) in the service's titlebar, or
- **right-click that service's icon** in the rail and choose **Pin current conversation**

![The pin button in the service titlebar](/screenshots/bubbles_pin_button.webp)

The pin button is greyed out when Loft can't see an open conversation to pin — it'll tell you so if you hover it. In the [grid view](/guide/unified-view-grid) it pins the conversation in whichever cell is focused; click a cell first to choose. The rail's right-click entry is never ambiguous, since it names its own service.

Pinning the same conversation twice does nothing — you won't end up with a duplicate.

## What a Bubble Shows

- **The conversation's picture**, kept up to date — if a contact changes theirs, the bubble follows.
- **The service's icon**, badged bottom-right, so you can tell a work Slack channel from a personal WhatsApp chat at a glance — and, if you use [multiple accounts](/guide/multiple-accounts), which account it belongs to.
- **Initials** instead of a picture where there isn't one. Most Slack channels have no picture, so rather than a row of identical blank circles you get readable initials on a stable colour, with `#` kept for channels.

## The Unread Dot

A pinned conversation with something waiting shows a small dot, top-right.

![A bubble with an unread dot](/screenshots/bubbles_unread.webp)

It's a **dot, not a count** — it tells you there's something new without claiming a number that different services would each count differently.

- Reading the chat clears it, wherever you read it: in the service's own tab in Loft, or on your phone.
- **Do Not Disturb doesn't hide it.** Muting notifications shouldn't hide the fact that a message arrived.
- Turning off **Show Badges** for a service does hide it, along with that service's own count — see [Notifications & Badges](/guide/notifications).

### Greyed-out bubbles

A bubble whose service isn't running yet is greyed out. Loft has no page to read while a service is asleep, so it can't honestly say whether that conversation has anything new — and an absent dot would otherwise be ambiguous between "nothing new" and "nobody's looking". Greying the bubble says which. Click it and the service wakes up.

Unread dots are live state, never saved to disk: after a restart, nothing shows until each service has loaded.

## Clicking a Bubble

Clicking takes you to that conversation, whatever state its service is in:

- **Asleep** — the service wakes up. Its view appears immediately and lands on the conversation once the page is ready. A cold start can take a few seconds on the heavier services.
- **Detached** — its own window is focused and navigated, and the rail selection stays where it was.
- **In the grid** — it navigates in place; you stay in the grid.
- **Otherwise** — it becomes the active service in the unified window.

Loft finds the conversation even when it has scrolled out of a long list — it'll scroll and look rather than give up on the first try. If it genuinely can't find it (an archived or deleted chat, say), it leaves you on the service, quietly. That's where you were heading anyway.

::: tip
There's a narrow case where a dot can go stale: if a conversation is read on your phone *while* its row has scrolled out of view in Loft, the dot stays until that row comes back into view or you open the chat in Loft. Unread conversations sort to the top in all six apps, so this rarely comes up.
:::

## Reordering and Unpinning

**Drag a bubble up or down** to reorder it. Bubbles reorder among themselves only — they never detach into their own window and never join the grid, so the gesture is just a straight vertical drag with nothing to get wrong.

**To unpin**, right-click a bubble and choose **Unpin**. Removing a service from Loft removes its pinned conversations too.

::: tip
Pinning the same chat under two different accounts of the same service gives you two bubbles — one per account. That's deliberate: they're separate logins with separate views.
:::
