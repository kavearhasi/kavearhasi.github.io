# kavearhasi.github.io

Personal site of Kavearhasi Viswanathan. A single static page built with [Astro](https://astro.build), no client-side JavaScript.

## Edit

- Text, work, projects, skills and timeline: `src/data/site.ts`
- Blog posts come from the dev.to API at build time (`src/lib/posts.ts`). If dev.to can't be reached, `src/data/posts-fallback.json` is used.
- Styles: `src/styles/global.css`

## Run

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deploy

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`. A daily scheduled run picks up new dev.to posts.
One-time setup: repo Settings → Pages → Source: **GitHub Actions**.
