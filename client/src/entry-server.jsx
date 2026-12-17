// Build-time renderer used by scripts/prerender.mjs (never shipped to browsers).
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export { defaultContent } from "./data/defaultContent";
export {
  getSeo,
  headTags,
  indexablePaths,
  SITE_URL,
} from "./seo";

export function render(url, data) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App initialData={data} />
      </StaticRouter>
    </StrictMode>,
  );
}
