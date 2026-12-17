// Runs after `vite build` and the SSR build (see the "build" script in package.json).
// Writes one static HTML file per public URL so search engines and link previews get
// each page's real content and metadata without running JavaScript. Also writes
// 404.html, app-shell.html (SPA fallback for /admin and content added after the
// build) and sitemap.xml. Programme and story content is fetched from the live API;
// set PRERENDER_OFFLINE=1 to use the bundled content instead.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = path.join(root, "dist");
const { render, getSeo, headTags, indexablePaths, defaultContent } =
  await import(
    pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
  );

const template = await readFile(path.join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT))
  throw new Error("dist/index.html is missing the <!--seo--> markers or #root.");

async function apiOrigin() {
  if (process.env.PRERENDER_API_URL)
    return new URL(process.env.PRERENDER_API_URL).origin;
  const config = JSON.parse(
    await readFile(path.join(root, "vercel.json"), "utf8"),
  );
  const proxy = config.rewrites?.find((r) => r.source === "/api/:path*");
  return proxy ? new URL(proxy.destination.split("/api/")[0]).origin : null;
}

async function loadContent() {
  const origin = await apiOrigin();
  if (!origin || process.env.PRERENDER_OFFLINE === "1")
    return { data: defaultContent, source: "bundled content" };
  const get = async (endpoint) => {
    const response = await fetch(origin + endpoint, {
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(endpoint + " returned " + response.status);
    return response.json();
  };
  try {
    const [programmes, stories] = await Promise.all([
      get("/api/programmes"),
      get("/api/stories"),
    ]);
    if (!Array.isArray(programmes.categories) || !Array.isArray(stories.stories))
      throw new Error("unexpected API response");
    return {
      data: { categories: programmes.categories, stories: stories.stories },
      source: origin,
    };
  } catch (error) {
    console.warn(
      `prerender: API unavailable (${error.message}); using bundled content.`,
    );
    return { data: defaultContent, source: "bundled content" };
  }
}

const { data, source } = await loadContent();
// Embedded so the browser hydrates from exactly the content the HTML was built with.
const dataScript = `<script id="afrii-data" type="application/json">${JSON.stringify(
  data,
).replace(/</g, "\\u003c")}</script>`;

function documentFor({ seo, html = "", inner = true }) {
  let page = template.replace(SEO_BLOCK, () => headTags(seo));
  if (inner)
    page = page.replace(/<html lang="en">/, () => '<html lang="en" class="inner-route">');
  return page.replace(ROOT, () => `<div id="root">${html}</div>\n    ${dataScript}`);
}

async function write(file, contents) {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents);
}

// React adds <link rel="preload"> tags for images at the start of its output. Inside
// #root they would not match the client render during hydration, and the <img>
// tags themselves are already in the static HTML for the browser to discover.
const renderPage = (url) =>
  render(url, data).replace(/^(?:<link rel="preload"[^>]*\/?>)+/, "");

const warnings = [];
const sitemap = [];
const paths = indexablePaths(data);
for (const url of paths) {
  const seo = getSeo(url, data);
  const html = renderPage(url);
  if (seo.robots === "noindex" || !html.includes("<h1"))
    warnings.push(url + " rendered without a page heading or as not found");
  if (seo.title.length > 60) warnings.push(url + " title > 60 characters");
  if (seo.description.length > 160)
    warnings.push(url + " description > 160 characters");
  await write(
    url === "/" ? "index.html" : url.slice(1) + "/index.html",
    documentFor({ seo, html, inner: url !== "/" }),
  );
  if (seo.canonical && seo.robots !== "noindex") sitemap.push(seo.canonical);
}

// Real 404 page: Vercel serves dist/404.html with a 404 status for unknown paths.
await write(
  "404.html",
  documentFor({ seo: getSeo("/404", data), html: renderPage("/404") }),
);
// Empty shell rendered entirely in the browser (see rewrites in vercel.json).
await write(
  "app-shell.html",
  template.replace(ROOT, () => `${ROOT}\n    ${dataScript}`),
);
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((loc) => `  <url><loc>${loc}</loc></url>`).join("\n")}
</urlset>
`,
);

console.log(
  `prerender: ${paths.length} pages, 404.html, app-shell.html and sitemap.xml (${sitemap.length} URLs) from ${source}.`,
);
for (const warning of warnings) console.warn("prerender warning: " + warning);
