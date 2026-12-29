# Per-Service Settings

Each installed account's settings live inside the same `config.json` as the global settings, under `services.<id>`, with one object per account. `<id>` is the account's instance id: the bare kind id for a first account (`whatsapp`), `<kind>-2` for a second, and so on. See [Global Settings](/guide/global-config) for the top-level keys, and [Multiple Accounts](/guide/multiple-accounts) for how instance ids work.

These settings can also be changed from that account's settings in the hub or, on Linux, at runtime over [D-Bus](/guide/dbus).

## Where the file is

| System | Settings file |
|--------|---------------|
| Linux (Flatpak included) | `~/.config/loft/config.json` |
| macOS | `~/Library/Application Support/loft/config.json` |
| Windows | `%APPDATA%\loft\config.json` |

## Options

### `kind`

Which registry kind (WhatsApp, Slack, …) this account is. Absent means the id itself — every config from before multiple accounts existed already satisfies this, which is why it needed no migration.

```json
"kind": "slack"
```

### `name`

The account's display name, shown in the rail, tray, and titlebar. Absent means the kind's default name (or a numbered variant, like "WhatsApp 2", for a second instance).

```json
"name": "Work Slack"
```

### `icon`

Which icon this account shows: `"brand"` (the app's own logo), a pastel colour-variant key such as `"rose"`, or `"custom"` for an image file you've picked yourself. Absent means `"brand"`. Set from the hub's icon picker — useful for telling two accounts of the same kind apart.

```json
"icon": "rose"
```

### `customUrl`

Overrides the kind's default URL — required for NextCloud Talk (which has no central instance) and optional for Element, to point at a self-hosted instance instead of `app.element.io`.

```json
"customUrl": "https://talk.example.com"
```

### `autoOpen`

The **Auto Open** setting, a three-way choice. Absent means disabled.

| Value | Behaviour |
|-------|-----------|
| absent | Disabled — never opens on its own |
| `"login"` | Runs in the background from login onward — Loft itself starts automatically |
| `"launch"` | **On launching Loft** — loads only when you open Loft, not at login |

```json
"autoOpen": "login"
```

::: tip
There's no separate "start Loft at login" toggle — autostart is derived from these flags. If any service is set to **On login**, Loft creates its own login autostart entry; if none are, it doesn't.
:::

### `dnd`

Per-service Do Not Disturb. It silences notifications and incoming calls for this account only, independent of `globalDnd`. Badge counts keep updating either way. Default: `false`.

```json
"dnd": true
```

### `badgesEnabled`

Shows this account's unread count as a badge (tray overlay, titlebar). `GetStatus()` over D-Bus still reports the real count even when this is off. Default: `true`.

```json
"badgesEnabled": false
```

### `detached`

Reopens this account in its own top-level window instead of the unified Loft window's rail. See [Unified View & Grid](/guide/unified-view-grid) — a service can't be both detached and placed in the grid at once. Default: `false`.

```json
"detached": true
```

### `launcher`

**Linux only.** Writes a `.desktop` launcher for this account under `~/.local/share/applications/`, so it shows up in your app grid/menu on its own. Opt-in: absent or `false` means no launcher. On Windows, a right click on Loft in the taskbar lists your services instead, and on macOS a right click on Loft in the Dock does.

```json
"launcher": true
```

### `window`

This account's own window bounds and zoom (`x`, `y`, `width`, `height`, `zoom`), saved automatically. Zoom ranges 30%–300% (`0.3`–`3.0`).

## Example

```json
{
  "services": {
    "slack-2": {
      "kind": "slack",
      "name": "Work Slack",
      "icon": "rose",
      "autoOpen": "login",
      "dnd": false,
      "badgesEnabled": true,
      "detached": true
    }
  }
}
```

## Changing Settings at Runtime (Linux)

Running services pick up config changes over D-Bus, without a restart. Every account exports its own object under the single `chat.loft.Loft` bus name:

```sh
# Toggle DND for Slack
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Slack \
  --method chat.loft.Service.SetDnd true
```

See [D-Bus Interface](/guide/dbus) for the full method list and how object paths map to accounts.
