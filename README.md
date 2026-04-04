# loft.chat

Website and documentation for [Loft](https://github.com/keithvassallomt/loft) — desktop integration for messaging apps on Linux.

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

## Deployment

Deployed via AWS CodeBuild (`buildspec.yml`) to S3 + CloudFront:

- `loft.chat` → main site
- `docs.loft.chat` → documentation
