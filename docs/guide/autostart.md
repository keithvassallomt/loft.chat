# Auto Open & Autostart

Loft has no standalone "start at login" toggle. Instead, whether Loft launches automatically — and which service it loads when it does — is **derived** from each service's **Auto Open** setting.

## Auto Open modes

Each service has a three-way Auto Open choice, set from its settings in the hub (see [Per-Service Settings](/guide/service-config#autoopen)):

| Mode | Behaviour |
|------|-----------|
| **Disabled** | Never opens on its own. Default. |
| **On login** | Runs in the background from login onward — this is what makes Loft start automatically. |
| **On launching Loft** | Loads only when you actually open Loft yourself, not at login. |

## How the autostart entry works

There is a single autostart entry, `~/.config/autostart/chat.loft.Loft.desktop`, which launches `loft --minimized`. Loft manages this file itself — it is **derived**, not something you create or edit directly:

- It exists if, and only if, at least one service is set to **On login**.
- Add an **On login** service and the entry appears (or is confirmed already present); switch every service away from **On login** and Loft removes it.
- Because it launches with `--minimized`, Loft starts hidden to the tray and loads whichever service(s) are set to **On login** in the background — no window pops up at login.

A service set to **On launching Loft** does *not* create this entry on its own: it only loads once you open Loft some other way (its icon, launcher, or D-Bus), because the `--minimized` login launch skips anything short of **On login**.

::: info One entry for the whole app
Earlier versions of Loft wrote a separate `.desktop` file for each service. Loft 1.0 exports a single app identity, so there is exactly one login entry for the whole app, shared by every **On login** service.
:::

## Flatpak

Under Flatpak, the autostart entry is written by the [XDG Background portal](https://flatpak.github.io/xdg-desktop-portal/docs/doc-org.freedesktop.portal.Background.html) (`org.freedesktop.portal.Background`) rather than by Loft writing the file directly, since the sandbox doesn't allow direct access to `~/.config/autostart/`. Outside Flatpak, Loft writes the file itself. Either way, Loft reads the entry back the same way to know whether autostart is currently active — you don't need to do anything differently on Flatpak.

## Changing it

Open the hub, go to a service's settings, and change its **Auto Open** mode. Loft updates the autostart entry immediately — there's nothing else to configure. See [Per-Service Settings](/guide/service-config#autoopen) for the full list of per-service options.
