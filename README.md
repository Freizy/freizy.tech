# Freizy Technologies — Marketing Site

The company site for [Freizy Technologies](https://freizy.com) in Accra, Ghana:
software development, applied AI, cybersecurity, hardware and networks. It also
hosts the product pages for the six products we maintain:

| Product | Where it lives |
| --- | --- |
| Stays | Live at [stays.freizy.com](https://stays.freizy.com); hand-built page in `public/products/freizy-stays/` |
| Lavida Health Buddy | Live at [lavida2.netlify.app](https://lavida2.netlify.app) |
| KSM Autos | Live at [ksm.autos](https://ksm.autos) |
| Freizy Exams Suite | Static page at `/products/exams-suite/` |
| Oudy | Static page at `/products/oudy-events/` |
| Freizy Omnia Suite | Static page at `/products/omnia-suite/` |

## Stack

- React 19 + TypeScript (strict) + Vite 6
- Tailwind CSS v4
- `motion` for scroll reveals and transitions, `lucide-react` for icons
- React Router 7 for the SPA routes
- Web3Forms for contact submissions
- Self-hosted fonts (Inter, JetBrains Mono, Orbitron)
- Netlify for hosting, redirects, cache headers and the CSP report endpoint

## Requirements

- Node 22 (see `.nvmrc`)
- npm (the project uses `package-lock.json`; do not add a second lockfile)

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on `http://localhost:3000` |
| `npm run dev:host` | Dev server exposed on the local network |
| `npm run build` | Client build, SSR build, then prerender route HTML and `404.html` |
| `npm run build:client` | Client bundle only (writes `dist/`) |
| `npm run build:server` | Build the build-time renderer (writes `dist-server/`) |
| `npm run preview` | Serve the production build locally |
| `npm run clean` | Delete `dist/`, `dist-server/` and `server.js` (cross-platform) |
| `npm run lint` | ESLint over the repo |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier write (optional; not enforced in CI) |
| `npm run seo:pages` | Regenerate the five generated product pages in `public/products/` |

`npm run seo:pages` deliberately skips `public/products/freizy-stays/`. That page
is hand-built; running the generator must never overwrite it.

## Project structure

```
src/
  App.tsx                 route table; Home/404 are eager, other pages use lazyRoute
  entry-server.tsx        build-time render of every route to HTML
  main.tsx                preloads the current route, then hydrates the server HTML
  components/             layout, sections, product demos
  context/                theme and consultation-modal providers
  data/page-meta.json     per-route title/description/canonical/og:url
  hooks/usePageMeta.ts    applies the same metadata on client navigation
  hooks/useHasHydrated.ts avoids hydrating client-only live demos
  lib/contact.ts          Web3Forms submission + honeypot handling
  lib/route-modules.tsx   lazy route loaders + synchronous preload cache
  pages/                  one component per SPA route
  index.css               design tokens, shared utility classes
public/
  _headers                security + cache headers
  _redirects              Stays subdomain rewrite and Plausible proxy
  products/               static product pages and their assets
scripts/
  prerender.mjs           renders each route, writes HTML and Netlify redirects
  product-pages.mjs       generates the non-Stays product pages
  clean.mjs               cross-platform clean
netlify/edge-functions/
  csp-report.js           accepts CSP reports at /api/csp-report
```

## Routing and metadata

`src/data/page-meta.json` is the single source of truth for route metadata.
`npm run build` does three passes:

1. Vite builds the client bundle into `dist/`.
2. Vite builds `src/entry-server.tsx` into `dist-server/`. That entry preloads
   every route chunk and uses `renderToString`, so no Suspense boundary falls
   back to a loading placeholder and no inline streaming bootstrap script is
   emitted (the CSP is `script-src 'self'`).
3. `scripts/prerender.mjs` renders each URL, injects the app markup into
   `<div id="root">`, replaces title/description/Open Graph/Twitter/canonical
   tags, adds `BreadcrumbList` JSON-LD to every non-home route, removes the
   home-only FAQ JSON-LD and the now-redundant `<noscript>` fallback, writes a
   real `404.html` with `noindex`, and appends route rewrites plus trailing-slash
   redirects to `dist/_redirects`.

On the client, `main.tsx` preloads the current route's chunk before calling
`hydrateRoot`, so the first render matches the prerendered HTML. Other route
chunks still load on first navigation. The live product demos mount only after
hydration because their timers and random sample values cannot be reproduced on
the server.

`index.html` carries the sitewide `Organization` and
`SiteNavigationElement` JSON-LD. The latter declares the primary navigation
(Services, Products, Case Studies, About, Contact) for crawlers that read the
HTML before React runs. It does not force Google sitelinks, which remain
algorithmic.

There is no SPA catch-all. Unknown paths get a real 404 response.

The product pages under `public/products/<slug>/` are plain HTML and are linked
with normal `<a href>` elements, not React Router `Link`s.

## Stays

`public/products/freizy-stays/index.html` is the static Vite build and is
intentionally excluded from `seo:pages`. Its fingerprinted JavaScript, CSS and
fonts live in `assets/`; the React source and build files remain beside it.
Edit `index.template.html` for its metadata before rebuilding.
Images, `robots.txt`, `sitemap.xml`, `.well-known/security.txt` and the
subdomain favicons are kept at stable paths for crawlers and clients.

`public/_redirects` maps `https://stays.freizy.com/*` to
`/products/freizy-stays/:splat` with a 200 rewrite, preserving every path. The
Stays folder therefore also contains `robots.txt`, `sitemap.xml`,
`.well-known/security.txt`, and `favicon.ico` for the subdomain.

## Contact forms

The forms post to Web3Forms at `https://api.web3forms.com/submit`. The access key
is supplied at build time via `VITE_WEB3FORMS_KEY`; without it, submissions show
the error state. The key is public by design (it is shipped to the browser).

**Accepted risk:** Web3Forms has submission caps and no server-side validation.
The honeypot and fill-time check are best-effort only. If spam becomes a
problem, put a server-side proxy in front of Web3Forms or switch providers; do
not assume the client-side checks are a security boundary.

## Security and caching

- `public/_headers` sets CSP, HSTS, frame and permission policies.
- `script-src` is `'self'`; Plausible is proxied through Netlify so there is no
  third-party script origin.
- CSP reports go to `netlify/edge-functions/csp-report.js` (204 for valid
  reports, 405 for other methods).
- Fingerprinted assets and fonts are cached for a year. Stays images use a
  short cache with background refresh because their filenames are stable.
- `netlify.toml` holds the build command, publish directory and Node version.
  `public/_headers` and `public/_redirects` remain the source of truth for
  headers and redirects.

## CI

`.github/workflows/ci.yml` runs `npm ci`, `npm run lint`, `npm run typecheck`
and `npm run build` on pushes to `main` and on pull requests.

## Deployment

1. Set `VITE_WEB3FORMS_KEY` in the Netlify build environment.
2. Deploy with `npm run build` and publish `dist/`.
3. Verify `/`, `/products`, `/contact`, `/products/freizy-stays/` and the five
   generated product pages after changing routing, headers or assets.

No automated browser tests are included yet. The CI build catches type, lint,
prerender and broken-import failures; visual and Lighthouse checks are manual.
