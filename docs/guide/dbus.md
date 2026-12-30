# D-Bus Interface (Linux)

On Linux, Loft exposes a D-Bus interface on the session bus, letting you control it, and any account it has installed, from scripts, keybindings, or other applications.

::: tip On macOS or Windows?
Neither has D-Bus. See [macOS and Windows](#macos-and-windows) for what you can use there.
:::

Loft is a single application with a single D-Bus identity: everything is exported under one bus name, **`chat.loft.Loft`**, with a **root object** for whole-app actions and **one object per installed account** for per-service control.

## Root Object

The root object handles actions that apply to the whole app, not any one service.

| | |
|---|---|
| **Bus name** | `chat.loft.Loft` |
| **Object path** | `/chat/loft/Loft` |
| **Interface** | `chat.loft.Loft` |

### Methods

| Method | Signature | Description |
|--------|-----------|-------------|
| `Quit()` | `→ ()` | Quit the whole app — every service window closes |
| `ShowHub()` | `→ ()` | Open and focus the hub window |
| `SetGlobalDnd(b)` | `(b) → ()` | Toggle global Do Not Disturb (persists to config) |

## Per-Service Objects

Each installed account — each **instance**, in the terms of [Multiple Accounts](/guide/multiple-accounts) — exports its own object under the same bus name.

| | |
|---|---|
| **Bus name** | `chat.loft.Loft` (same for every account) |
| **Object path** | `/chat/loft/<Segment>` (e.g. `/chat/loft/WhatsApp`) |
| **Interface** | `chat.loft.Service` |

### Methods

| Method | Signature | Description |
|--------|-----------|-------------|
| `Show()` | `→ ()` | Show and focus the service window |
| `Hide()` | `→ ()` | Hide the window (close-to-tray) |
| `Toggle()` | `→ ()` | Toggle show/hide |
| `Quit()` | `→ ()` | Close this service's window — not the whole app |
| `GetStatus()` | `→ (bub)` | Returns `(visible, badge_count, dnd_enabled)` |
| `SetDnd(b)` | `(b) → ()` | Set per-service Do Not Disturb (persists to config) |
| `SetBadgesEnabled(b)` | `(b) → ()` | Enable/disable badge count display (persists to config) |

::: info Object path segments are stable across renames
The segment in an account's object path is derived from its kind's **default** display name plus the instance number — never from whatever you've renamed the account to in the hub. Renaming an account changes what you see in the rail and titlebar, but a script or keybinding targeting `/chat/loft/WhatsApp` keeps working exactly as before. See [Multiple Accounts](/guide/multiple-accounts#d-bus-and-renaming).
:::

## Object Path Segments

| Service | Object Path |
|---------|--------------|
| WhatsApp | `/chat/loft/WhatsApp` |
| WhatsApp (2nd account) | `/chat/loft/WhatsApp2` |
| Messenger | `/chat/loft/Messenger` |
| Slack | `/chat/loft/Slack` |
| Telegram | `/chat/loft/Telegram` |
| Element | `/chat/loft/Element` |
| NextCloud Talk | `/chat/loft/NextCloudTalk` |

A third and later account follow the same pattern (`WhatsApp3`, `WhatsApp4`, ...). The bus name (`--dest`) is always `chat.loft.Loft` — only the object path changes between accounts.

## Examples

### Show a Service Window

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.Show
```

### Toggle Visibility

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Messenger \
  --method chat.loft.Service.Toggle
```

### Check Status

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Slack \
  --method chat.loft.Service.GetStatus
# Returns: (true, uint32 3, false)
# meaning: visible=true, badge_count=3, dnd=false
```

### Enable Per-Service Do Not Disturb

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Telegram \
  --method chat.loft.Service.SetDnd true
```

### Quit a Service

```sh
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.Quit
```

### Whole-App Actions

```sh
# Open the hub
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Loft \
  --method chat.loft.Loft.ShowHub

# Toggle global Do Not Disturb on
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Loft \
  --method chat.loft.Loft.SetGlobalDnd true

# Quit Loft entirely
gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/Loft \
  --method chat.loft.Loft.Quit
```

## Use Cases

### Custom Keybindings

Bind `Toggle()` to a keyboard shortcut in your desktop environment to quickly show/hide a service. The `--dest` is always `chat.loft.Loft` — only the object path picks which account. For example, in GNOME Settings, add a custom shortcut:

- **Command**: `gdbus call --session --dest chat.loft.Loft --object-path /chat/loft/WhatsApp --method chat.loft.Service.Toggle`
- **Shortcut**: `Super+W`

### Scripting

Check if any account has unread messages by iterating object paths under the one bus name:

```bash
#!/bin/bash
for segment in WhatsApp Messenger Slack Telegram Element NextCloudTalk; do
  status=$(gdbus call --session \
    --dest chat.loft.Loft \
    --object-path "/chat/loft/$segment" \
    --method chat.loft.Service.GetStatus 2>/dev/null)
  if [ $? -eq 0 ]; then
    echo "$segment: $status"
  fi
done
```

If you run more than one account of a kind, add its segment (`WhatsApp2`, `WhatsApp3`, ...) to the list.

### Polybar / Waybar Integration

Use `GetStatus()` to display badge counts in your bar:

```bash
#!/bin/bash
# For Waybar custom module
status=$(gdbus call --session \
  --dest chat.loft.Loft \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.GetStatus 2>/dev/null)

if [ $? -eq 0 ]; then
  count=$(echo "$status" | grep -oP 'uint32 \K[0-9]+')
  if [ "$count" -gt 0 ]; then
    echo "{\"text\": \"$count\", \"class\": \"unread\"}"
  else
    echo "{\"text\": \"\", \"class\": \"\"}"
  fi
fi
```

## macOS and Windows

There is no equivalent of the `chat.loft.Service` calls above: scripts can't hide a service, read its unread count or switch its Do Not Disturb. There are two other ways in.

### Opening a service

Starting Loft again with `--service` shows that service in the Loft that is already running, so you can use it in a shortcut or a script:

::: code-group
```sh [macOS]
open -n -b chat.loft.Loft --args --service=slack
```
```powershell [Windows]
start loft.exe --service=slack
```
:::

### Connected Apps

With Connected Apps, a program can find a chat by name and write or send a message in it. It is off until you turn on **Let other apps send messages** in Loft's settings, and each program has to be paired once with a code that Loft shows you.

On Linux this is the `chat.loft.Messaging` interface on the root object. On macOS and Windows, programs connect to Loft directly and exchange lines of JSON:

| System | Where to connect |
|--------|------------------|
| macOS | The Unix socket `~/Library/Application Support/loft/connected-apps.sock` |
| Windows | The named pipe `\\.\pipe\chat.loft.Loft-NAME`, where `NAME` is your Windows user name |

A request and its answer look like this:

```json
{"id": 1, "method": "Status", "params": {}}
{"id": 1, "result": {"version": 1, "enabled": true}}
```

The methods are `Status`, `Pair`, `ListAccounts`, `Find`, `Compose` and `Send`. The [Connected Apps reference](https://github.com/keithvassallomt/loft/blob/main/docs/connected-apps.md) describes each of them, the errors, and what a program has to check before it sends anything.
