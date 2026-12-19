# Immune Compass Health

A static, multi-page website concept for Immune Compass Health. The site includes information about immune health, care services, patient resources, and medical disclaimers.

## Requirements

- Node.js 22.12 or newer
- [Bun](https://bun.sh/)

## Development

```sh
bun install --frozen-lockfile
bun run dev
```

## Checks

```sh
bun run lint
bun run test
bun run build
```

## Deployment

GitHub Actions builds and deploys the prerendered site to GitHub Pages at:

<https://jafirwadi.github.io/immune-compass-health/>

The production build uses `/immune-compass-health/` as its base path and writes the generated `index.html` and prerendered routes to `.output/public`. In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.

Site photography is self-hosted from `public/images`; the clinician portrait is an illustrative vector graphic.
