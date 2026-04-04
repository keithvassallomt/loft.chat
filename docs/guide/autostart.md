# Autostart

Each Loft service can be configured to start automatically when you log in.

## Enabling Autostart

There are three ways to enable autostart:

1. **Loft Manager** — toggle "Start at Login" in the service settings
2. **Config file** — set `autostart = true` in `~/.config/loft/services/<name>.toml`
3. **D-Bus** — settings are persisted when changed via the service interface

## How It Works

Autostart is implemented via standard XDG autostart `.desktop` files in `~/.config/autostart/`. When enabled, Loft creates a file like `loft-whatsapp.desktop` that launches `loft --service whatsapp` at login.

## Start Hidden

When "Start Hidden" is enabled alongside autostart, the service launches with the `--minimized` flag. Chrome still starts (the web app must load for notifications to work), but the window is immediately hidden to the tray after loading.

::: info
"Start Hidden" only applies to autostart at login. Manually launching a service always shows the window.
:::

## Per-Service Independence

Each service controls its own autostart independently. You can have WhatsApp and Messenger start at login while keeping Slack and Telegram manual-launch only.
