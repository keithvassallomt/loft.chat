# Troubleshooting

## Log Output

Loft doesn't yet write a log file — it logs to **stdout/stderr** via plain `console.*` calls in the main process. To see it, run `loft` from a terminal:

```sh
loft
loft --service whatsapp
```

If you installed from source and are running unpackaged, use:

```sh
npm start
```

Loft accepts a `-v`/`--verbose` flag on the command line, but nothing currently reads it — it has no effect yet.

## Common Issues

### No Tray Icon

**Symptom**: Loft is running but no tray/panel icon appears.

Loft shows a single combined **Loft** icon rather than one per service — see [Tray Icons](/guide/tray-icons). Possible causes:

- **GNOME**: the panel icon comes from the [Loft Shell Helper](/guide/desktop-environments#loft-shell-helper). If it isn't installed or enabled, Loft prompts you to install it from extensions.gnome.org — accept that dialog. If you'd rather use an SNI icon instead, set `trayBackend` to `"sni"` in `~/.config/loft/config.json` and install an SNI host — see [Tray Icons](/guide/tray-icons#tray-backends) for the AppIndicator link.
- **SNI watcher not ready at login**: on the `sni` backend, Loft retries registration with `org.kde.StatusNotifierWatcher` with backoff (up to several seconds) if the watcher isn't up yet at login. If the icon still doesn't appear, give it a moment or restart Loft.
- **Wrong backend for your desktop**: set `trayBackend` explicitly — `"sni"` or `"gnome-panel"` — in `~/.config/loft/config.json` instead of relying on `"auto"`. See [Global Settings](/guide/global-config#traybackend).

### Notifications Not Appearing

**Symptom**: Messages arrive but no desktop notification is shown.

**Check**:
1. Is **Do Not Disturb** active — system-wide, global, or for this service? A notification is suppressed if any of the three apply, or if the service is both focused and visible right now. See [Notifications & Badges](/guide/notifications#do-not-disturb). You can check a service's live status over D-Bus:
   ```sh
   gdbus call --session \
     --dest chat.loft.Loft \
     --object-path /chat/loft/WhatsApp \
     --method chat.loft.Service.GetStatus
   ```
2. Is a notification daemon running (`dunst`, `mako`, your desktop's own, etc.)?
3. Check the service's terminal output (see [Log Output](#log-output)) for errors.

### Window Won't Focus (GNOME)

**Symptom**: Clicking the tray/panel icon or calling `Show()` doesn't bring the window to the foreground.

**Fix**: Make sure the Loft Shell Helper is installed and enabled:

```sh
gnome-extensions list | grep loft
gnome-extensions enable loft-shell-helper@loft.chat
```

If you just installed or updated the helper, log out and back in — on Wayland, extension JavaScript only takes effect after the GNOME Shell session restarts. See [Desktop Environment Integration](/guide/desktop-environments#loft-shell-helper).

### Video/Voice Calling Not Working

**Symptom**: Calls fail to connect, or there's no audio/video.

**Check**:
- Microphone/camera permissions — Loft uses Electron's own bundled Chromium to render every service in-process, so calling works the same as it would in a real browser tab; permission prompts are handled by Electron the same way. Make sure your **OS-level** mic/camera permissions allow Loft (or Electron) access — some distros and sandboxed installs (Flatpak) gate this separately from any in-page prompt.
- Under Flatpak, confirm the portal-mediated camera/microphone access hasn't been denied.

## File Locations Reference

| Purpose | Path |
|---------|------|
| Global config | `~/.config/loft/config.json` |
| Session partitions | `~/.local/share/loft/Partitions/<id>/` |
| Per-instance icons | `~/.local/share/loft/icons/` |
| Avatar cache | `~/.local/share/loft/avatars/` |
| GNOME Shell helper | `~/.local/share/gnome-shell/extensions/loft-shell-helper@loft.chat/` |
| Per-service `.desktop` launchers | `~/.local/share/applications/loft-<id>.desktop` |
| Autostart entry (single, whole-app) | `~/.config/autostart/chat.loft.Loft.desktop` |

See [Global Settings](/guide/global-config) and [Per-Service Settings](/guide/service-config) for what lives inside `config.json`, and [Auto Open & Autostart](/guide/autostart) for the autostart entry.

## Resetting a Service

To completely reset an account (clear its login, cache, everything):

1. Quit it — tray menu → **Quit**, or `Quit()` over [D-Bus](/guide/dbus)
2. Delete its session partition:
   ```sh
   rm -rf ~/.local/share/loft/Partitions/whatsapp/
   ```
3. Relaunch — you'll need to log in again
