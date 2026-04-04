# Per-Service Settings

Each installed service has its own configuration file at `~/.config/loft/services/<name>.toml` (e.g. `whatsapp.toml`, `messenger.toml`).

These settings can also be changed from the Loft Manager GUI or via [D-Bus](/guide/dbus).

## Options

### `autostart`

Start the service automatically at login. Default: `false`.

```toml
autostart = true
```

See [Autostart](/guide/autostart) for details.

### `start_hidden`

Start with the window hidden in the tray. Only applies when the service is autostarted — manual launches always show the window. Default: `false`.

```toml
start_hidden = true
```

::: tip
This is useful for services you want running in the background for notifications but don't need visible immediately at login.
:::

### `do_not_disturb`

Suppress desktop notifications for this service. Badge counts continue to update. Default: `false`.

```toml
do_not_disturb = true
```

### `show_titlebar`

Display the Loft in-page toolbar with hide-to-tray and zoom controls. Default: `true`.

```toml
show_titlebar = true
```

### `badges_enabled`

Show unread message count on the tray icon. Default: `true`.

```toml
badges_enabled = true
```

## Example

```toml
# ~/.config/loft/services/whatsapp.toml

autostart = true
start_hidden = false
do_not_disturb = false
show_titlebar = true
badges_enabled = true
```

## Changing Settings at Runtime

Running daemons pick up configuration changes via D-Bus. You can update settings without restarting:

```sh
# Toggle DND for Slack
gdbus call --session \
  --dest chat.loft.Slack \
  --object-path /chat/loft/Slack \
  --method chat.loft.Service.SetDnd true

# Hide the titlebar for Messenger
gdbus call --session \
  --dest chat.loft.Messenger \
  --object-path /chat/loft/Messenger \
  --method chat.loft.Service.SetShowTitlebar false
```
