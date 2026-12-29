# Desktop Environment Integration

On Linux, Loft provides deep integration with GNOME and KDE Plasma, and supports other desktop environments through standard mechanisms. On [macOS](#macos) and [Windows](#windows), it works with the system directly, with nothing extra to install.

## GNOME

### Loft Shell Helper

On GNOME, reliably bringing a service's window to the front, hiding minimized windows from alt-tab/the overview/the dock, and the native panel menu all come from the **Loft Shell Helper**, a small GNOME Shell extension.

Loft doesn't come with this extension built in. The first time it's needed, Loft checks whether it's already installed and, if not, prompts you to install it. Accepting hands off to GNOME's own install dialog, which downloads the helper from [extensions.gnome.org](https://extensions.gnome.org/), installs it, and enables it — the same way any other GNOME Shell extension gets installed.

Once installed, the helper provides:

- **Reliable window focus/hide** — bringing a service's window to the front, or hiding it, works consistently even in cases where GNOME would otherwise get in the way
- **Alt-tab / overview / dock filtering** — hidden Loft windows are removed from the alt-tab switcher, the Activities overview, and the dock
- **Native panel menu** — the combined tray menu rendered as a real GNOME panel button, instead of a standard tray icon

::: tip
Changes to the helper only take effect after the GNOME Shell session restarts — a logout/login on Wayland. That's a concern for whoever is updating the extension itself, not something an ordinary Loft update makes you do: the helper is versioned and released independently on extensions.gnome.org, separately from Loft's own releases.
:::

### GNOME Tray Options

Loft defaults to a native panel icon via the Loft Shell Helper. If you'd rather use a standard tray icon instead (for example with the AppIndicator extension), advanced users can switch this in [global configuration](/guide/global-config).

## KDE Plasma

On KDE, Loft integrates with the window manager directly to focus, hide, and manage windows, and shows a standard system-tray icon.

No additional extensions are required on KDE — everything works out of the box.

## Other Desktops

On other desktop environments (XFCE, Cinnamon, MATE, etc.):

- **Window management** falls back to the same show/hide behavior every window uses. This works on any desktop, though window focusing may occasionally be less reliable than on GNOME or KDE.
- **Tray icons** use a standard system-tray protocol — most modern Linux desktops support this, though some may need a tray/indicator extension installed.

## macOS

- **Menu bar and Dock**: Loft's icon stays in the menu bar, and it's in the Dock while a window is open. See [Tray Icons](/guide/tray-icons#macos-menu-bar-and-dock).
- **Notifications**: macOS asks whether Loft may send them once you have added a service. To change this later, go to **System Settings → Notifications → Loft**.
- **Focus**: while a Focus is on, Loft keeps your services quiet, ringtones included, and macOS decides which notifications to show. To let Loft through, add it to the allowed apps of that Focus.
- **Calls**: macOS asks before Loft uses your microphone or camera. If you said no, turn Loft on in **System Settings → Privacy & Security**, under **Microphone** or **Camera**. To share your screen, you pick what to share in macOS's own picker.
- **Start at login**: Loft adds itself when you set a service's [Auto Open](/guide/autostart) to **On login**. You can also see it in **System Settings → General → Login Items & Extensions**. If you turn it off there, choose **Disabled** and then **On login** again in Loft to bring it back.

Loft also has the usual menus at the top of the screen, with these shortcuts:

| Shortcut | What it does |
|----------|--------------|
| `Cmd+,` | Open Loft's settings |
| `Cmd+R` | Reload the service in front |
| `Cmd+Plus` / `Cmd+-` | Zoom the service in or out |
| `Cmd+0` | Back to actual size |

## Windows

- **Tray and taskbar**: Loft's icon is next to the clock, and a right click on Loft in the taskbar lists your services. See [Tray Icons](/guide/tray-icons#windows-taskbar-corner).
- **Hidden windows**: a window you close to the tray also leaves the taskbar and Alt+Tab until you bring it back.
- **Do Not Disturb**: Loft follows the Windows setting, so turning it on there silences Loft too, incoming calls included.
- **Screen sharing**: Loft shows its own picker, where you choose a screen or a window.
- **Start at login**: this follows each service's [Auto Open](/guide/autostart) setting. If Loft says it isn't allowed to start at login, turn it on in **Settings → Apps → Startup**.
