# Multiple Accounts

Loft can run more than one account of the same service side by side — two WhatsApp numbers, a personal and a work Slack, two different NextCloud Talk servers — each with its own login, badges, and notifications.

![Multiple accounts](/screenshots/multiple_accounts.webp)

## Kinds vs. instances

Loft's service registry lists **kinds**: the app itself, meaning its URL, badge parser, and brand icon. What you actually add and run is an **instance** — one account of a kind, with its own login session.

The first instance of a kind keeps the kind's bare id (`whatsapp`). Add a second account of the same kind and it becomes `whatsapp-2`, then `whatsapp-3`, and so on — each with a completely separate login.

## Adding another account

In the hub, use **Add another** on a service you've already installed to add a further instance of it — a gallery lets you pick the kind again for the new account.

## Telling accounts apart

Because two accounts of the same kind would otherwise look identical, each instance gets its own:

- **Name** — shown in the rail, the tray, and the titlebar
- **Icon** — the kind's brand icon, one of its pastel colour variants, or a custom image file you choose

Set both from that account's settings in the hub.

## D-Bus and renaming

Each instance exports its own [D-Bus object](/guide/dbus). Its object path segment is derived from the kind's **default** display name plus the instance number (`WhatsApp`, `WhatsApp2`), never from whatever you've renamed the account to — so scripts and keybindings that target a specific account keep working even after a rename.
