# Chrome Detection

Loft requires **Google Chrome** version 137 or later. Only Google Chrome is officially supported because proprietary codecs (needed for voice/video calling via WebRTC) are not available in open-source Chromium builds.

## Auto-Detection

Loft searches for Chrome in the following order:

1. `google-chrome` or `google-chrome-stable` on your `$PATH`
2. `/usr/bin/google-chrome-stable`
3. `/usr/bin/google-chrome`
4. `/opt/google/chrome/google-chrome`
5. AppImage — scans `~/Applications/` and `~/.local/bin/` for `*Chrome*.AppImage`
6. Flatpak — checks if `com.google.Chrome` is installed via `flatpak info`

## Custom Chrome Path

If Chrome is installed in a non-standard location, you can override auto-detection in your [global configuration](/guide/global-config):

```toml
# ~/.config/loft/config.toml
chrome_path = "/path/to/google-chrome"
```

For Flatpak Chrome:

```toml
chrome_path = "com.google.Chrome"
```

## Chrome Not Found

If Loft cannot find Chrome after exhausting all detection methods, the Manager GUI will display an error page prompting you to install Google Chrome.

## Chrome Profiles

Each service gets its own isolated Chrome profile at `~/.local/share/loft/profiles/<service>/`. This means:

- Each service has its own login session
- Cookies and data are not shared between services
- You can uninstall one service without affecting others

## Chrome Crash Recovery

If Chrome crashes or is killed externally, the daemon detects the process exit and automatically respawns Chrome with the same arguments. Your session data is preserved in the profile directory.

## Why Not Chromium?

Open-source Chromium builds lack the proprietary codecs (H.264, AAC) required for voice and video calling across the supported services (WhatsApp, Messenger, Slack, Telegram, NextCloud Talk, and Element). Only Google Chrome bundles these codecs, which is why Loft requires it.
