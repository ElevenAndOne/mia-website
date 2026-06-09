# Mia — Marketing Intelligence Platform (marketing site)

Static, SEO-first marketing site for **Mia**, built from the Figma file
_"Mia – Brand Development" → Landing Page 2026_ (desktop + mobile frames).

## Stack

- **React 18** + **TypeScript**
- **Vite 7** for dev/build
- **Tailwind CSS v4** (CSS-first theme — design tokens live in [`src/index.css`](src/index.css))
- **[vite-react-ssg](https://github.com/Daydreamer-riri/vite-react-ssg)** for **static-site generation** —
  every route is pre-rendered to fully-formed HTML so the marketing copy is crawlable by
  search engines without executing JavaScript.

## Why SSG (and not a plain Vite SPA)

A standard Vite React SPA ships an empty `<div id="root">` and renders content with JS —
poor for SEO. `vite-react-ssg build` pre-renders each route in [`src/routes.tsx`](src/routes.tsx)
to static HTML. The built `dist/index.html` contains the real `<h1>`, all body copy,
`<title>`, meta description, Open Graph tags and JSON-LD structured data on first byte.

## Commands

```bash
npm install      # install dependencies
npm run dev      # local dev server (HMR) at http://localhost:5173
npm run build    # static build -> dist/ (pre-rendered HTML per route)
npm run preview  # serve the production build locally
npm run typecheck# tsc --noEmit
```

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, S3 + CDN, …).

## SEO

- Per-page `<title>`, description, canonical, Open Graph & Twitter tags, and
  `SoftwareApplication` JSON-LD — see [`src/components/Seo.tsx`](src/components/Seo.tsx).
- [`public/robots.txt`](public/robots.txt) and [`public/sitemap.xml`](public/sitemap.xml).
- Semantic landmarks (`header` / `main` / `footer` / `nav`), one `<h1>`, lazy-loaded imagery,
  responsive `<img>` dimensions to limit layout shift.

> **Before going live:** replace `https://mia.example.com` in
> [`src/components/Seo.tsx`](src/components/Seo.tsx), `public/robots.txt` and
> `public/sitemap.xml` with the production domain, and add a real `public/og-image.png`
> (1200×630) for social link previews.

## Design system

Tokens were extracted directly from the Figma file and live as Tailwind v4 `@theme`
variables in [`src/index.css`](src/index.css):

| Token | Value | Use |
| --- | --- | --- |
| `font-sans` | Bricolage Grotesque | display + body |
| `font-serif` | Instrument Serif (italic) | accent words |
| `font-mono` | JetBrains Mono | eyebrow labels |
| `cream` | `#f0eee9` | page background |
| `ink` | `#0e131a` | primary text |
| `accent` | `#e15d44` | primary orange accent |
| `lime` | `#babc72` | CTA buttons |
| `gold` | `#f4c247` | "giants" accent |
| `sky` | `#8398ca` | campaigns band |
| `pink` / `rose` / `mauve` / `teal` | — | section accents |

## Project structure

```
src/
  main.tsx            # ViteReactSSG entry
  routes.tsx          # SSG route table
  index.css           # Tailwind v4 import + design tokens
  pages/Home.tsx      # composes all sections
  components/
    Seo.tsx           # <Head> meta + JSON-LD
    Nav.tsx Hero.tsx TrustStrip.tsx Problem.tsx Demo.tsx
    MeetMia.tsx Campaigns.tsx HowItWorks.tsx Features.tsx
    Differentiation.tsx Maturity.tsx Giants.tsx FinalCta.tsx Footer.tsx
    Mocks.tsx ui.tsx  # CSS dashboard/chat mockups + shared primitives
public/
  assets/             # brand art exported from Figma (bust, statue, portrait, engraving)
  favicon.svg robots.txt sitemap.xml
```

## Notes on imagery

The dark product UI (chat panel, dashboards) and the "Mia" gem are **rebuilt in CSS/SVG**
([`src/components/Mocks.tsx`](src/components/Mocks.tsx), [`MeetMia.tsx`](src/components/MeetMia.tsx)) —
crisper and lighter than screenshots. The four classical-art pieces that define the brand
(hero bust, campaigns statue, portrait, battle engraving) were exported from Figma into
[`public/assets/`](public/assets/).
