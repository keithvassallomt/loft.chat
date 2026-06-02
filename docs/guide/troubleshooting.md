# Troubleshooting

## Log Files

Loft writes log files for every component:

| Log | Location |
|-----|----------|
| Manager | `~/.local/share/loft/logs/loft.log` |
| WhatsApp daemon | `~/.local/share/loft/logs/whatsapp.log` |
| Messenger daemon | `~/.local/share/loft/logs/messenger.log` |
| Slack daemon | `~/.local/share/loft/logs/slack.log` |
| Telegram daemon | `~/.local/share/loft/logs/telegram.log` |
| NextCloud Talk daemon | `~/.local/share/loft/logs/talk.log` |
| Element daemon | `~/.local/share/loft/logs/element.log` |
| Native messaging relay | `~/.local/share/loft/logs/native-messaging.log` |
| Combined tray | `~/.local/share/loft/logs/tray.log` |

### Verbose Mode

For more detailed output, run with the `-v` flag:

```sh
loft --service whatsapp -v
```

This enables debug and trace-level logging to stdout (file logs always include debug level).

## Common Issues

### Chrome Not Found

**Symptom**: Loft Manager shows "Google Chrome Not Found" error page.

**Fix**: Install Google Chrome, or set a custom path in `~/.config/loft/config.toml`:

```toml
chrome_path = "/path/to/google-chrome"
```

See [Chrome Detection](/guide/chrome) for details on supported installation methods.

### No Tray Icon

**Symptom**: Service is running but no tray icon appears.

**Possible causes**:
- **GNOME without AppIndicator**: If using `tray_backend = "sni"` on GNOME, you need the [AppIndicator extension](https://extensions.gnome.org/extension/615/appindicator-support/) installed
- **SNI watcher not ready at login**: Loft retries tray icon registration with backoff delays (up to 16 seconds). If the icon still doesn't appear, try restarting the service
- **Wrong backend**: Try setting `tray_backend = "sni"` or `tray_backend = "gnome-panel"` explicitly in `~/.config/loft/config.toml`

### Notifications Not Appearing

**Symptom**: Messages arrive but no desktop notification is shown.

**Check**:
1. Is **Do Not Disturb** enabled? Check the tray menu or run:
   ```sh
   gdbus call --session --dest chat.loft.WhatsApp \
     --object-path /chat/loft/WhatsApp \
     --method chat.loft.Service.GetStatus
   ```
2. Is your notification daemon running? (`dunst`, `mako`, etc.)
3. Check the service log for notification errors

### Window Won't Focus (GNOME)

**Symptom**: Clicking the tray icon or calling `Show()` doesn't bring the window to the foreground.

**Fix**: Ensure the GNOME Shell extension is installed and enabled:

```sh
gnome-extensions list | grep loft
gnome-extensions enable loft-shell-helper@chat.loft
```

If you recently installed or updated the extension, you may need to log out and back in on Wayland.

### Video/Voice Calling Not Working

**Symptom**: Calls fail to connect or no audio/video.

**Check**:
- Ensure you're using **Google Chrome**, not Chromium or another browser
- Chrome version must be 88 or later
- Check that your microphone/camera permissions are granted in Chrome

### Service Won't Start (Singleton)

**Symptom**: Launching a service does nothing.

**Explanation**: If a daemon is already running for that service, the new instance sends a `Show()` call to the existing one and exits. Check if the service is already running:

```sh
gdbus call --session --dest chat.loft.WhatsApp \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.GetStatus
```

To force-quit and restart:

```sh
gdbus call --session --dest chat.loft.WhatsApp \
  --object-path /chat/loft/WhatsApp \
  --method chat.loft.Service.Quit
# Then relaunch
loft --service whatsapp
```

## File Locations Reference

| Purpose | Path |
|---------|------|
| Global config | `~/.config/loft/config.toml` |
| Service configs | `~/.config/loft/services/<name>.toml` |
| Chrome profiles | `~/.local/share/loft/profiles/<name>/` |
| Chrome extension | `~/.local/share/loft/extension/` |
| GNOME Shell extension | `~/.local/share/gnome-shell/extensions/loft-shell-helper@chat.loft/` |
| Desktop entries | `~/.local/share/applications/loft-<name>.desktop` |
| Autostart entries | `~/.config/autostart/loft-<name>.desktop` |
| Logs | `~/.local/share/loft/logs/` |
| Avatar cache | `~/.local/share/loft/avatars/` |
| Icons | `~/.local/share/loft/icons/` |

## Resetting a Service

To completely reset a service (clear login data, cache, etc.):

1. Quit the service (tray menu → Quit, or `Quit()` via D-Bus)
2. Delete the Chrome profile:
   ```sh
   rm -rf ~/.local/share/loft/profiles/whatsapp/
   ```
3. Relaunch — you'll need to log in again
