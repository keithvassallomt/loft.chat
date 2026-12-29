# Screenshot shot list

Real 1.0.0 captures are in place, delivered as **WebP** (quality 80, downscaled to a 1920px
cap). Each screenshot lives in **both** `public/screenshots/` (the Vite marketing site) and
`docs/public/screenshots/` (the VitePress docs) — the two apps build and deploy independently and
each serves only its own `public/` directory, so a file that lands in only one leaves the other
stale. Keep the two copies identical.

## To re-shoot one

Capture a fresh PNG, then convert it into both directories at the same base name:

```sh
# from the loft.chat repo root, for e.g. tray_menu:
magick ~/Pictures/Screenshots/tray_menu.png -resize '1920x1920>' -strip \
  -quality 80 -define webp:method=6 public/screenshots/tray_menu.webp
cp public/screenshots/tray_menu.webp docs/public/screenshots/tray_menu.webp
```

WebP is universally supported; there is no PNG fallback. The pages reference these by exact
filename, so keep the names below unchanged.

## The set (Loft 1.0.0)

| File | What it shows | Referenced by |
|---|---|---|
| `hub_light.webp` | Hub (light): installed + available services, status | what-is-loft, getting-started, data.ts carousel |
| `hub_dark.webp` | Hub (dark): same view, dark theme | what-is-loft, data.ts carousel |
| `unified_window.webp` | Loft window: rail + a service full-size with its titlebar | what-is-loft, getting-started, unified-view-grid, data.ts |
| `grid.webp` | Grid view: several services tiled | unified-view-grid, data.ts |
| `multiple_accounts.webp` | Rail with multiple accounts of one service / settings | multiple-accounts, data.ts |
| `service_settings.webp` | Per-service settings incl. the Auto Open three-way | getting-started, data.ts |
| `developer_mode.webp` | Shift+right-click Chromium dev menu over a service | developer-mode |
| `tray_menu.webp` | Combined 'Loft' menu on GNOME | tray-icons, data.ts |
| `tray_menu_kde.webp` | Combined 'Loft' menu on KDE Plasma | tray-icons, data.ts |
| `video_call.webp` | Voice/video call in progress inside Loft | what-is-loft, data.ts |
| `notification.webp` | Desktop notification with sender avatar | (spare — not yet referenced) |

## Added for Loft 2.0.0

| File | What it shows | Referenced by |
|---|---|---|
| `tray_menu_macos.webp` | The menu open from the menu bar on macOS | tray-icons, data.ts |
| `tray_menu_windows.webp` | The menu open next to the clock on Windows 11, with one submenu showing | tray-icons, data.ts |
| `tray_icon_macos.webp` | The menu bar icon with its unread dot (docs only) | tray-icons |
| `tray_icon_windows.webp` | The icon next to the clock with its red unread dot (docs only) | tray-icons |

The pre-rewrite screenshots (`main_light`, `main_dark`, `whatsapp_light`, `gnome_individual`,
`gnome_unified`, `kde_individual`, `kde_unified`) were removed once every page pointed at the set
above.
