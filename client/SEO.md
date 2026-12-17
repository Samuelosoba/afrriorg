# SEO and prerendering

`npm run build` produces a static HTML file for every public page, so search engines
and link previews see each page's real content and metadata without running JavaScript.

1. `vite build` builds the browser app into `dist/`.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` builds a renderer.
3. `scripts/prerender.mjs` fetches `/api/programmes` and `/api/stories` from the backend
   named in `vercel.json`, renders every page (`dist/about/index.html`, …) and writes
   `404.html`, `app-shell.html` and `sitemap.xml`. If the API cannot be reached it uses
   the bundled content in `src/data/`; set `PRERENDER_OFFLINE=1` to force that.

The browser hydrates the static HTML and still loads fresh content from the API.

## Where to change things

- **Titles, descriptions, social tags and structured data:** `src/seo.js`. Known pages and
  programmes have hand-written entries; programmes or stories added in the dashboard fall
  back to their own title and summary. Keep titles ≤ 60 and descriptions ≤ 155 characters
  (the build prints a warning otherwise). Only state facts that appear on the site.
- **Crawling rules:** `public/robots.txt`.
- **Redirects, the app-shell fallback and caching headers:** `vercel.json`.

## Content added in the dashboard

New programmes and stories work immediately (their URLs fall back to `app-shell.html`
and render in the browser), but they only get their own static HTML, metadata and
sitemap entry on the next deployment. Redeploy the frontend after publishing new content.

## Checking a deployment

```sh
curl -s https://www.africarii.org/about | grep -o '<title[^<]*</title>'
curl -sI https://www.africarii.org/no-such-page   # expect 404
curl -s https://www.africarii.org/sitemap.xml | head
```

Validate structured data at https://validator.schema.org or Google's Rich Results Test.
