# Global Settings

Global configuration lives in a single JSON file, `config.json`, created automatically the first time Loft runs. The same file also holds per-service settings, under a `services` map: see [Per-Service Settings](/guide/service-config) for those.

## Where the file is

| System | Settings file |
|--------|---------------|
| Linux (Flatpak included) | `~/.config/loft/config.json` |
| macOS | `~/Library/Application Support/loft/config.json` |
| Windows | `%APPDATA%\loft\config.json` |

On macOS, the `Library` folder is hidden. In Finder, choose **Go → Go to Folder…** and paste the path. On Windows, paste the path into the address bar of File Explorer.

Most of what's below can also be changed from the hub's Settings page or the tray menu; the file is there for hand-editing, scripting, and backups.

::: tip
`config.json` is whitelisted key by key when Loft reads it — an unrecognised key is silently dropped rather than rejected, so a typo doesn't stop Loft from starting, but it also won't do anything until you fix the name.
:::

## Options

### `trayBackend`

**Linux only.** Controls how the tray icon is rendered. Default: `"auto"`.

| Value | Description |
|-------|-------------|
| `auto` | Detect automatically — `gnome-panel` on GNOME, `sni` everywhere else |
| `gnome-panel` | A native GNOME Shell panel button, via the Loft Shell Helper extension |
| `sni` | A `StatusNotifierItem` tray icon (KDE, AppIndicator, etc.) |

```json
"trayBackend": "auto"
```

See [Tray Icons](/guide/tray-icons) for what the menu itself looks like.

### `globalDnd`

Global Do Not Disturb. It silences notifications and incoming calls for every service at once, regardless of each service's own DND setting. This is the toggle at the top of the tray menu. Default: `false`.

```json
"globalDnd": true
```

### `debug`

Turns on developer mode: Shift+right-click inside a service opens Chromium's own developer menu (Inspect Element, DevTools). Absent or `false` = off. See [Developer Mode](/guide/developer-mode).

```json
"debug": true
```

### `checkUpdates`

**macOS and Windows only.** Whether Loft asks GitHub once a day if there is a [newer version](/guide/getting-started#new-versions). It only tells you about it and never installs one. Absent means `true`.

```json
"checkUpdates": false
```

### `reopenDetached`

Whether a service you've detached into its own window (see [Unified View & Grid](/guide/unified-view-grid)) reopens that way the next time Loft starts. Absent means `true`. Set it to `false` to have every detached service sit back in the rail at startup instead — nothing is undetached, it's just parked until you show it.

```json
"reopenDetached": false
```

### `railOrder`

The rail's icon order, as an array of service ids. Ids you haven't added, or that aren't listed here, sort after these in registry order. Loft keeps this in sync when you drag icons in the rail, so you'd only hand-edit it to force a specific order.

```json
"railOrder": ["whatsapp", "slack", "telegram"]
```

### `grid`

The [grid view's](/guide/unified-view-grid) current arrangement — which services are tiled and how the space is split between them. Absent or `null` means an empty grid. This is a nested structure Loft writes and reads itself as you drag cells around; if it's ever corrupted by hand-editing, Loft discards it and starts with an empty grid rather than failing to launch.

### `window`

The Loft window's own position and size (`x`, `y`, `width`, `height`). Saved automatically whenever you move or resize the window. There's no zoom here — zoom is per service, stored under `services.<id>.window` (see [Per-Service Settings](/guide/service-config)).

### `configVersion`

An internal schema version Loft uses to gate one-time migrations between releases. Loft manages this itself — leave it alone.

## Appearance

Loft follows your system's light/dark theme automatically. There's no appearance or theme key to set.

## Example

```json
{
  "trayBackend": "auto",
  "globalDnd": false,
  "reopenDetached": true,
  "railOrder": ["whatsapp", "slack", "telegram"],
  "window": { "x": 120, "y": 80, "width": 1200, "height": 800 },
  "services": {
    "whatsapp": {},
    "slack": { "dnd": true }
  }
}
```
