# D-Bus Interface

Each Loft service daemon exposes a D-Bus interface on the session bus, allowing you to control services from scripts, keybindings, or other applications.

## Service Interface

| | |
|---|---|
| **Bus name** | `chat.loft.<Service>` (e.g. `chat.loft.WhatsApp`, `chat.loft.Messenger`) |
| **Object path** | `/chat/loft/<Service>` (e.g. `/chat/loft/WhatsApp`) |
| **Interface** | `chat.loft.Service` |

### Methods

| Method | Signature | Description |
|--------|-----------|-------------|
| `Show()` | `→ ()` | Show and focus the service window |
| `Hide()` | `→ ()` | Hide the window (minimise to tray) |
| `Toggle()` | `→ ()` | Toggle show/hide |
| `Quit()` | `→ ()` | Shut down daemon and Chrome process |
| `GetStatus()` | `→ (bub)` | Returns `(visible, badge_count, dnd_enabled)` |
| `SetDnd(b)` | `(b) → ()` | Set Do Not Disturb state (persists to config) |
| `SetShowTitlebar(b)` | `(b) → ()` | Toggle titlebar visibility (persists to config) |
| `SetBadgesEnabled(b)` | `(b) → ()` | Enable/disable badge count display (persists to config) |

## Service Names

| Service | Bus Name | Object Path |
|---------|----------|-------------|
| WhatsApp | `chat.loft.WhatsApp` | `/chat/loft/WhatsApp` |
| Messenger | `chat.loft.Messenger` | `/chat/loft/Messenger` |
| Slack | `chat.loft.Slack` | `/chat/loft/Slack` |
| Telegram | `chat.loft.Telegram` | `/chat/loft/Telegram` |
| NextCloud Talk | `chat.loft.NextCloudTalk` | `/chat/loft/NextCloudTalk` |
| Element | `chat.loft.Element` | `/chat/loft/Element` |

## Examples

### Show a Service Window

```sh
gdbus call --session \
  --dest chat.loft.WhatsApp \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.Show
```

### Toggle Visibility

```sh
gdbus call --session \
  --dest chat.loft.Messenger \
  --object-path /chat/loft/Messenger \
  --method chat.loft.Service.Toggle
```

### Check Status

```sh
gdbus call --session \
  --dest chat.loft.Slack \
  --object-path /chat/loft/Slack \
  --method chat.loft.Service.GetStatus
# Returns: (true, uint32 3, false)
# meaning: visible=true, badge_count=3, dnd=false
```

### Enable Do Not Disturb

```sh
gdbus call --session \
  --dest chat.loft.Telegram \
  --object-path /chat/loft/Telegram \
  --method chat.loft.Service.SetDnd true
```

### Quit a Service

```sh
gdbus call --session \
  --dest chat.loft.WhatsApp \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.Quit
```

## Use Cases

### Custom Keybindings

Bind `Toggle()` to a keyboard shortcut in your desktop environment to quickly show/hide a service. For example, in GNOME Settings, add a custom shortcut:

- **Command**: `gdbus call --session --dest chat.loft.WhatsApp --object-path /chat/loft/WhatsApp --method chat.loft.Service.Toggle`
- **Shortcut**: `Super+W`

### Scripting

Check if any service has unread messages:

```bash
#!/bin/bash
for service in WhatsApp Messenger Slack Telegram NextCloudTalk Element; do
  status=$(gdbus call --session \
    --dest "chat.loft.$service" \
    --object-path "/chat/loft/$service" \
    --method chat.loft.Service.GetStatus 2>/dev/null)
  if [ $? -eq 0 ]; then
    echo "$service: $status"
  fi
done
```

### Polybar / Waybar Integration

Use `GetStatus()` to display badge counts in your bar:

```bash
#!/bin/bash
# For Waybar custom module
status=$(gdbus call --session \
  --dest chat.loft.WhatsApp \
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
