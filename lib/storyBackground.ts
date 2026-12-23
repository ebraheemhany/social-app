/** Stories store one colour (the database column holds 20 characters at most);
 *  the gradient is drawn from it when the story is shown. */
export const STORY_COLORS = [
  "#0a72cc",
  "#0f7a6c",
  "#c2492f",
  "#96406b",
  "#8a5d10",
  "#3b4a66",
];

export const storyBackground = (color?: string | null) => {
  const base = color?.startsWith("#") ? color : STORY_COLORS[0];
  return `linear-gradient(160deg, ${base}, color-mix(in srgb, ${base} 40%, #0a1424))`;
};
