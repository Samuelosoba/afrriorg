import reportStories from "./reportStories.json";
import { categories, summerStories } from "./content";

// Bundled content shown before (or without) the live /api data.
export const defaultContent = {
  categories,
  stories: [
    ...reportStories,
    ...summerStories.filter(
      (story) => !reportStories.some((report) => report.year === story.year),
    ),
  ],
};
