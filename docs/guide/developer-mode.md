# Developer Mode

Developer mode gives you access to Chromium's own developer tools inside a service, for troubleshooting that service's web page directly.

## Enabling it

Turn on **Developer Mode** in the hub's Settings (the `debug` config key). It's off by default.

## Using it

With developer mode on, hold **Shift** and right-click anywhere inside a service to open the Chromium developer menu — Inspect Element, DevTools, Reload, and back/forward — instead of the web app's own right-click menu.

A plain right-click, without Shift, still opens whichever context menu the web app itself provides, exactly as it does with developer mode off.

![Developer menu](/screenshots/developer_mode.webp)

::: tip
Developer mode is for troubleshooting a service's page — inspecting failed network requests, checking console errors, or confirming a badge selector still matches the page's current DOM. It isn't needed for everyday use.
:::
