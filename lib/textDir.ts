const RTL_LETTER = /\p{Script=Arabic}|\p{Script=Hebrew}/u;

/**
 * Direction of user-written text, from its first letter (emoji, digits,
 * mentions, hashtags and links are skipped). Takes the first candidate that
 * contains any letters, so a photo without a caption can fall back to the name.
 */
export const textDir = (
  ...candidates: (string | null | undefined)[]
): "rtl" | "ltr" => {
  for (const text of candidates) {
    const letter = text
      ?.replace(/https?:\/\/\S+|[@#][\w.]+/g, "")
      .match(/\p{L}/u)?.[0];
    if (letter) return RTL_LETTER.test(letter) ? "rtl" : "ltr";
  }
  return "ltr";
};
