# Global Settings

Global configuration is stored at `~/.config/loft/config.toml`. This file is created automatically with sensible defaults.

## Options

### `chrome_path`

Override the Chrome binary path. By default, Loft auto-detects Chrome (see [Chrome Detection](/guide/chrome)).

```toml
chrome_path = "/usr/bin/google-chrome-stable"
```

For Flatpak Chrome, use the Flatpak app ID:

```toml
chrome_path = "com.google.Chrome"
```

### `tray_backend`

Controls how tray icons are displayed. Default: `"auto"`.

```toml
tray_backend = "auto"    # Detect automatically
tray_backend = "gnome-panel"  # GNOME Shell panel icons
tray_backend = "sni"     # KStatusNotifierItem (KDE, AppIndicator, etc.)
```

| Value | Description |
|-------|-------------|
| `auto` | GNOME → `gnome-panel`, all others → `sni` |
| `gnome-panel` | Native panel icons via Loft Shell Helper extension |
| `sni` | Standard SNI tray protocol |

### `combine_tray_icons`

Merge all service icons into a single "Loft" tray icon. Default: `true` on GNOME, `false` elsewhere.

```toml
combine_tray_icons = true
```

See [Tray Icons](/guide/tray-icons#combined-mode) for details.

### `skip_extension_prompt`

Don't prompt to install the GNOME Shell extension. Default: `false`.

```toml
skip_extension_prompt = true
```

## Example

```toml
# ~/.config/loft/config.toml

chrome_path = "/usr/bin/google-chrome-stable"
tray_backend = "auto"
combine_tray_icons = false
```
