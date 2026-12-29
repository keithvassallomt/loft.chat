# loft.chat

Website and documentation for [Loft](https://github.com/keithvassallomt/loft): desktop integration for messaging apps on Linux, macOS and Windows.

- **Main site** ([loft.chat](https://loft.chat)) — React + Vite landing page
- **Docs** ([docs.loft.chat](https://docs.loft.chat)) — VitePress documentation

## Development

```sh
npm install

# Main site
npm run dev

# Documentation
npm run docs:dev
```

## Build

```sh
npm run build        # Main site → dist/
npm run docs:build   # Docs → docs/.vitepress/dist/
```

## Downloads and store badges

The Quick Downloads panel lists the files of the latest GitHub release by their extension. A `.dmg` or `.exe` shows as "Coming soon" until a release has one.

Each visitor sees the badge of their own system's store, or none. When Loft is on the Mac App Store or the Microsoft Store:

1. Put the store's official badge in `public/`, in a version for light and one for dark mode:
   - [Mac App Store](https://developer.apple.com/app-store/marketing/guidelines/)
   - Microsoft Store: [dark](https://get.microsoft.com/images/en-us%20dark.svg) and [light](https://get.microsoft.com/images/en-us%20light.svg)
2. Add the store to `stores` in `src/platform.ts`.
3. Add it to the installation steps in `docs/guide/getting-started.md`.
4. For the Microsoft Store, add its settings file to `docs/guide/global-config.md` and `docs/guide/service-config.md`. It is `%LOCALAPPDATA%\Packages\KeithVassallo.LoftChat_6yrb7p0jctzc8\LocalState\loft\config.json`.

## Deployment

Deployed via AWS CodeBuild (`buildspec.yml`) to S3 + CloudFront:

- `loft.chat` → main site. A page of its own needs its file name in the link (`/privacy.html`), as CloudFront doesn't add it.
- `docs.loft.chat` → documentation
