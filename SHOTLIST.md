# Screenshot shot list

Placeholders live at each path below; replace with real captures at the same filenames and rerun
nothing — the sites pick them up directly. Each capture goes in **both** directories.

The marketing site (`public/screenshots/`) and the docs (`docs/public/screenshots/`) each keep
their own copy of every screenshot. This duplication is intentional, not a bug to dedupe: the two
apps are built and deployed independently (Vite site vs. VitePress docs), and each only serves
its own `public/` directory. When you reshoot, copy the new file into **both** paths — a capture
that only lands in one of them will leave the other showing a stale image or, once Task 18 removes
the retired set, a broken one.

Regenerate the placeholders at any time with `scripts/gen-placeholder-screenshots.sh` (requires
ImageMagick 7's `magick` command).

## New set (Loft 1.0.0)

| File | Both paths | Size | Capture | Referenced by |
|---|---|---|---|---|
| `hub_light.png` | `public/screenshots/hub_light.png`, `docs/public/screenshots/hub_light.png` | 1400x1000 | Hub (light): installed + available services, status | what-is-loft.md, getting-started.md, data.ts carousel |
| `hub_dark.png` | `public/screenshots/hub_dark.png`, `docs/public/screenshots/hub_dark.png` | 1400x1000 | Hub (dark): installed + available services, status | what-is-loft.md, getting-started.md, data.ts carousel |
| `unified_window.png` | `public/screenshots/unified_window.png`, `docs/public/screenshots/unified_window.png` | 1600x1000 | Loft window: rail + a service full-size with titlebar | what-is-loft.md, getting-started.md, unified-view-grid.md, data.ts |
| `grid.png` | `public/screenshots/grid.png`, `docs/public/screenshots/grid.png` | 1600x1000 | Grid view: WhatsApp + Slack + Telegram tiled | unified-view-grid.md, data.ts |
| `multiple_accounts.png` | `public/screenshots/multiple_accounts.png`, `docs/public/screenshots/multiple_accounts.png` | 1200x900 | Rail with two accounts of one service / Add another gallery | multiple-accounts.md, data.ts |
| `service_settings.png` | `public/screenshots/service_settings.png`, `docs/public/screenshots/service_settings.png` | 900x1100 | Per-service settings incl. Auto Open three-way | getting-started.md, data.ts |
| `developer_mode.png` | `public/screenshots/developer_mode.png`, `docs/public/screenshots/developer_mode.png` | 1200x900 | Shift+right-click Chromium menu over a service | developer-mode.md |
| `tray_menu.png` | `public/screenshots/tray_menu.png`, `docs/public/screenshots/tray_menu.png` | 900x800 | Combined 'Loft' panel menu on GNOME | tray-icons.md, data.ts |
| `tray_menu_kde.png` | `public/screenshots/tray_menu_kde.png`, `docs/public/screenshots/tray_menu_kde.png` | 900x800 | Combined 'Loft' tray menu on KDE | tray-icons.md, data.ts |
| `notification.png` | `public/screenshots/notification.png`, `docs/public/screenshots/notification.png` | 900x600 | Desktop notification with sender avatar | (SHOTLIST only / future use) |
| `video_call.png` | `public/screenshots/video_call.png`, `docs/public/screenshots/video_call.png` | 1600x900 | Voice/video call in progress inside Loft | what-is-loft.md, data.ts |

## Retired set (pre-rewrite UI, removed once references are gone)

These 7 files still exist at both paths but show pre-1.0.0 UI and are no longer captioned as
placeholders. They stay in place until every page referencing them has been rewritten to point at
the new set above, then get deleted in a later cleanup task:

- `main_light.png`
- `main_dark.png`
- `whatsapp_light.png`
- `gnome_individual.png`
- `gnome_unified.png`
- `kde_individual.png`
- `kde_unified.png`
