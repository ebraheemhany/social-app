import type { Lang } from "./i18n";

const locales = { en: "en-US", ar: "ar-EG-u-nu-latn" };
const units = {
  en: { now: "now", m: "m", h: "h", d: "d" },
  ar: { now: "الآن", m: " د", h: " س", d: " ي" },
};

/** Stories arrive as UTC without saying so ("2026-12-23T21:48:41.999"), which
 *  the browser would read as local time. */
export const parseDate = (value: string) =>
  new Date(/T[\d:.]+$/.test(value) ? `${value}Z` : value);

/** Compact relative time: "now", "5m", "3h", "2d", then a date. */
export const timeAgo = (value: string, lang: Lang) => {
  const date = parseDate(value);
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (Number.isNaN(minutes)) return "";
  const u = units[lang];
  if (minutes < 1) return u.now;
  if (minutes < 60) return `${minutes}${u.m}`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}${u.h}`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}${u.d}`;
  return date.toLocaleDateString(locales[lang], {
    day: "numeric",
    month: "short",
    year:
      date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
};

export const clockTime = (value: string, lang: Lang) =>
  parseDate(value).toLocaleTimeString(locales[lang], {
    hour: "numeric",
    minute: "2-digit",
  });
