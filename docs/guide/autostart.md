# Auto Open & Autostart

Loft has no standalone "start at login" toggle. Instead, whether Loft launches automatically — and which service it loads when it does — is controlled by each service's **Auto Open** setting.

## Auto Open modes

Each service has a three-way Auto Open choice, set from its settings in the hub (see [Per-Service Settings](/guide/service-config#autoopen)):

| Mode | Behaviour |
|------|-----------|
| **Disabled** | Never opens on its own. Default. |
| **On login** | Runs in the background from login onward — this is what makes Loft start automatically. |
| **On launching Loft** | Loads only when you actually open Loft yourself, not at login. |

## How it works

If any service is set to **On login**, Loft starts automatically — hidden to the tray — when you log in, and runs that service (and any others also set to **On login**) in the background. No window pops up at login.

If no service is set to **On login**, Loft doesn't start on its own; you open it yourself from its launcher or icon.

A service set to **On launching Loft** does *not* start at login — it only loads once you open Loft some other way.

::: tip Using the Flatpak version?
The first time you set a service to **On login**, your desktop may ask once for permission to let Loft start automatically at login. Allow it, and Loft will start on its own from then on.
:::

## Changing it

Open the hub, go to a service's settings, and change its **Auto Open** mode. Loft applies the change immediately — there's nothing else to configure. See [Per-Service Settings](/guide/service-config#autoopen) for the full list of per-service options.
