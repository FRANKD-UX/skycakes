# Skycakes · Website 001/100

A React and TypeScript single-page bakery site with Vite, GSAP ScrollTrigger, self-hosted Playfair Display and Montserrat, and a front-end enquiry form that prepares a WhatsApp message for the visitor to review and send.

## Run locally

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

## Check the production build

```sh
npm run build
npm test
```

Playwright uses installed Google Chrome and starts a loopback Vite preview on port 4173 when one is not already running. The suite saves viewport and full-page captures to `screenshots/`.

The menu, enquiry destination, product data and illustrative assortment are in `src/content.ts`. See [the asset manifest](ASSET_MANIFEST.md) and [asset requests](ASSET_REQUESTS.md) for artwork provenance and outstanding visual requirements.

## GitHub Pages

Pushing to `main` builds the site and publishes `dist/` through the GitHub Pages workflow. Vite emits relative asset URLs so the site works under the repository path.

## V1 visual comparison

| Viewport | Before | After |
| --- | --- | --- |
| Desktop (1440 × 1000) | [Before](screenshots/v1-polish/before/desktop.jpg) | [After](screenshots/v1-polish/after/desktop.jpg) |
| Tablet (768 × 1024) | [Before](screenshots/v1-polish/before/tablet.jpg) | [After](screenshots/v1-polish/after/tablet.jpg) |
| Mobile (390 × 844) | [Before](screenshots/v1-polish/before/mobile.jpg) | [After](screenshots/v1-polish/after/mobile.jpg) |
