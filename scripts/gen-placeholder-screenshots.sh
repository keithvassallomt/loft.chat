#!/usr/bin/env bash
# Regenerate captioned placeholder screenshots for both the marketing site and the docs.
# Real captures replace these at the same paths later (see SHOTLIST.md). Needs ImageMagick 7 (`magick`).
set -euo pipefail
cd "$(dirname "$0")/.."
DIRS=(public/screenshots docs/public/screenshots)

# name|WxH|caption
SHOTS=(
  "hub_light.png|1400x1000|Hub (light): installed + available services, status"
  "hub_dark.png|1400x1000|Hub (dark): installed + available services, status"
  "unified_window.png|1600x1000|Loft window: rail + a service full-size with titlebar"
  "grid.png|1600x1000|Grid view: WhatsApp + Slack + Telegram tiled"
  "multiple_accounts.png|1200x900|Rail with two accounts of one service / Add another gallery"
  "service_settings.png|900x1100|Per-service settings incl. Auto Open three-way"
  "developer_mode.png|1200x900|Shift+right-click Chromium menu over a service"
  "tray_menu.png|900x800|Combined 'Loft' panel menu on GNOME"
  "tray_menu_kde.png|900x800|Combined 'Loft' tray menu on KDE"
  "notification.png|900x600|Desktop notification with sender avatar"
  "video_call.png|1600x900|Voice/video call in progress inside Loft"
)

for d in "${DIRS[@]}"; do
  mkdir -p "$d"
  for shot in "${SHOTS[@]}"; do
    IFS='|' read -r name size caption <<< "$shot"
    w="${size%x*}"; h="${size#*x}"
    magick -size "${size}" canvas:"#2b2f36" \
      -fill "#8b929e" -stroke "#8b929e" -strokewidth 3 \
      -draw "roundrectangle 20,20 $((w-20)),$((h-20)) 24,24" \
      -stroke none -fill "#c9cdd6" -font "Liberation-Sans" -pointsize 46 \
      -gravity north -annotate +0+90 "PLACEHOLDER" \
      -fill "#5a6270" -pointsize 28 -gravity center \
      -annotate +0+0 "${name} — ${size}\n${caption}" \
      "$d/$name"
  done
done
echo "Generated ${#SHOTS[@]} placeholders in each of: ${DIRS[*]}"
