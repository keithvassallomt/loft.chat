# Tray Icons

Loft shows a single combined **Loft** icon, however many services you run. It sits in the system tray or GNOME panel on Linux, in the menu bar on macOS, and next to the clock on Windows. It carries an overlay for unread count and Do Not Disturb state across all of them, and its menu is where you show, hide, mute, and quit any service without opening the hub.

## The Loft menu

The menu lists every configured service, and has the same items on every system. How you open it differs:

| System | Open the menu | Open the Loft window |
|--------|---------------|----------------------|
| Linux | Left-click the icon | **Show Window** in the menu |
| macOS | Click the icon | **Show Window** in the menu, or click Loft in the Dock |
| Windows | Right-click the icon | Left-click the icon |

![Loft tray menu on GNOME](/screenshots/tray_menu.webp){style="max-width: 340px"}
![Loft tray menu on KDE](/screenshots/tray_menu_kde.webp){style="max-width: 340px"}

- **Show Window**, which brings up the Loft window
- A **Do Not Disturb** toggle, for muting messages and calls from every service
- One row per running service, with a **•** after its name when it has unread messages and isn't muted. Each has:
  - **Show / Hide** — toggle that service's window
  - **Do Not Disturb** — mute just this service
  - **Quit** — close that service's window (the account stays configured; it just isn't running)
- One row per service that isn't running. Click it to start that service
- **Settings** — opens the hub
- **Quit Loft** — closes every window and exits Loft entirely

Launching a service moves its row up among the running services; quitting one moves it back down to the configured-but-not-running services you can relaunch from the same menu — either way, everything you've added stays listed in this one menu.

The icon's unread mark leaves out services that are on Do Not Disturb. Its Do Not Disturb mark shows when the toggle at the top of the menu is on, or when every running service is muted. See [Do Not Disturb](/guide/notifications#do-not-disturb) for what it silences.

## Linux: tray style

Loft automatically picks the right tray style for your desktop: a native panel icon on GNOME, and a standard system-tray icon everywhere else. The menu is the same either way, so you don't need to think about which one you're using.

If you'd like to change it — for example to use a standard tray icon on GNOME instead of the panel button — advanced users can override this in [global configuration](/guide/global-config).

## macOS: menu bar and Dock

![Loft menu open from the macOS menu bar](/screenshots/tray_menu_macos.webp){style="max-width: 340px"}

The menu bar icon is always there while Loft runs. It takes the menu bar's own colour, so its marks differ by shape: a **dot** means unread messages, and a **dash** means Do Not Disturb is on. Here, Loft is on the left, with unread messages:

![Loft in the macOS menu bar with the unread dot](/screenshots/tray_icon_macos.webp){style="max-width: 280px"}

**If the icon is missing**, macOS may be hiding it. On macOS 26 and later, open **System Settings → Menu Bar** and turn Loft on under **Allow in the Menu Bar**.

Loft is in the **Dock** only while one of its windows is open, minimized ones included. There, its icon shows how many messages are unread, and a right click lists your services.

## Windows: taskbar corner

![Loft menu open on Windows 11, with the WhatsApp submenu showing](/screenshots/tray_menu_windows.webp){style="max-width: 380px"}

The icon sits next to the clock. A **red dot** means unread messages, and a **grey dash** means Do Not Disturb is on. Here, Loft is next to the **^** arrow, with unread messages:

![Loft next to the clock on Windows 11 with the red unread dot](/screenshots/tray_icon_windows.webp){style="max-width: 250px"}

**If you can't see the icon**, Windows has put it behind the **^** arrow. To keep it in view, drag it from there onto the taskbar, or open **Settings → Personalization → Taskbar → Other system tray icons** and turn Loft on.

Right-click Loft in the **taskbar** or the **Start menu** for a list of your services. It works even while Loft isn't running.

See [Desktop Environment Integration](/guide/desktop-environments) for more on how Loft fits in with each system.
