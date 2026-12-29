# Troubleshooting

## Diagnostic Output

If something isn't working as expected, run Loft from a terminal to see diagnostic output:

```sh
loft
loft --service whatsapp
```

If you installed from source and are running unpackaged, use:

```sh
npm start
```

## Common Issues

### No Tray Icon

**Symptom**: Loft is running but no tray/panel icon appears.

Loft shows a single combined **Loft** icon rather than one per service — see [Tray Icons](/guide/tray-icons).

**Try**:
- **GNOME**: the panel icon comes from the Loft Shell Helper extension. If it isn't installed or enabled, Loft prompts you to install it from extensions.gnome.org — accept that dialog.
- Make sure your desktop actually shows tray/panel icons — some desktops (GNOME in particular) may need an extra tray/AppIndicator extension enabled.
- Try switching the tray icon style in **Settings** — see [Global Settings](/guide/global-config#traybackend) for the available options.
- If the icon doesn't appear right after login, give it a moment or restart Loft.

### Notifications Not Appearing

**Symptom**: Messages or calls arrive but no desktop notification is shown.

**Check**:
1. Is **Do Not Disturb** active: system-wide, global, or for this service? See [Notifications & Badges](/guide/notifications#do-not-disturb). Loft also shows no notification for a service that's already focused and visible on screen.
2. Is your desktop's own notification system on, and is a notification daemon/service running?
3. Run Loft from a terminal (see above) and check for errors around the time a notification should have appeared.

### Window Won't Focus (GNOME)

**Symptom**: Clicking the tray/panel icon doesn't bring the Loft window to the foreground.

**Fix**: Make sure the Loft Shell Helper extension is installed and enabled:

```sh
gnome-extensions list | grep loft
gnome-extensions enable loft-shell-helper@loft.chat
```

If you just installed or updated the helper, log out and back in — extension changes only take effect after your GNOME session restarts. See [Desktop Environment Integration](/guide/desktop-environments#loft-shell-helper).

### Video/Voice Calling Not Working

**Symptom**: Calls fail to connect, or there's no audio/video.

**Check**:
- Microphone/camera permissions — make sure your operating system allows Loft access to your mic and camera. Some distros and sandboxed installs (Flatpak) gate this separately from any in-app permission prompt.
- Under Flatpak, confirm camera/microphone access wasn't denied when Loft first asked for it.

## Resetting a Service

To completely reset an account (clear its login, cache, everything), the simplest option is to **remove the service from the hub and add it again**.

If you'd rather keep the service listed but wipe its data manually:

1. Quit it from the tray menu (**Quit**)
2. Delete its data folder:
   ```sh
   rm -rf ~/.local/share/loft/Partitions/whatsapp/
   ```
3. Relaunch — you'll need to log in again
