import { useCallback, useEffect, useState } from "react";
import { defaultContent } from "../data/defaultContent";
import { ProgrammeContext } from "./programmeContext";
async function getContent(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error("Content unavailable");
  return response.json();
}
// initialData is the content a prerendered page was built with, so hydration
// starts from exactly what the static HTML shows.
export default function ProgrammeProvider({ children, initialData }) {
  const [categories, setCategories] = useState(
      initialData?.categories || defaultContent.categories,
    ),
    [stories, setStories] = useState(
      initialData?.stories || defaultContent.stories,
    );
  const refresh = useCallback(
    () =>
      Promise.allSettled([
        getContent("/api/programmes").then((data) => {
          if (Array.isArray(data.categories)) setCategories(data.categories);
        }),
        getContent("/api/stories").then((data) => {
          if (Array.isArray(data.stories)) setStories(data.stories);
        }),
      ]),
    [],
  );
  useEffect(() => {
    let active = true;
    getContent("/api/programmes")
      .then((data) => {
        if (active && Array.isArray(data.categories))
          setCategories(data.categories);
      })
      .catch(() => {});
    getContent("/api/stories")
      .then((data) => {
        if (active && Array.isArray(data.stories)) setStories(data.stories);
      })
      .catch(() => {});
    const timer = setInterval(refresh, 60000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [refresh]);
  return (
    <ProgrammeContext.Provider value={{ categories, stories, refresh }}>
      {children}
    </ProgrammeContext.Provider>
  );
}
