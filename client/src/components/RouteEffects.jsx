import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useProgrammes } from "../utils/useProgrammes";
import { applySeo, getSeo } from "../seo";

export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { categories, stories } = useProgrammes();
  useEffect(() => {
    document.documentElement.classList.toggle("inner-route", pathname !== "/");
    const frame = requestAnimationFrame(() => {
      if (hash)
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  // Title, description, canonical, social and structured-data tags.
  useEffect(() => {
    applySeo(getSeo(pathname, { categories, stories }));
  }, [pathname, categories, stories]);
  return null;
}
