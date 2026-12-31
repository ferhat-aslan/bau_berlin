# Berlin Renovate

Server-rendered Astro website for a Berlin renovation, solar, electrical and interior fit-out business. The visual system is adapted from the FORMA Astro template supplied by the user, with Berlin Renovate content, projects and bilingual routing.

## Routes

- German: `/`
- English: `/en/`
- German privacy page: `/privacy-policy/`
- English privacy page: `/en/privacy-policy/`

Astro runs with `output: "server"` and the Node adapter. Locale selection is handled by server-rendered routes and SEO alternates; no client-side translation layer is required.

## Run locally

Requirements: Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:4345`.

## Validate and build

```bash
npm run check
npm run ai:check
npm run astro -- build
```

The production build is written to `dist/` and includes the Node server entry point at `dist/server/entry.mjs`.

## Before launch

Replace the placeholder phone number and email in `src/data/global/company.json`, connect the contact form to a secure service, replace demo copy/testimonials with verified business information, and confirm image licensing for the selected photography.

## Source template

The project is based on the MIT-licensed [FORMA Astro template](https://github.com/Wiktorkulas51/forma-astro-template), which supplied the component architecture and visual foundation.
