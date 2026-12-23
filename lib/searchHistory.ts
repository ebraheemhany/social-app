import { useSyncExternalStore } from "react";

const KEY = "search_history";
const EVENT = "search-history-change";

const read = () => localStorage.getItem(KEY) ?? "[]";

const write = (items: string[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(EVENT));
};

const parse = (raw: string): string[] => {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

export const useSearchHistory = () =>
  parse(useSyncExternalStore(subscribe, read, () => "[]"));

export const addSearch = (term: string) => {
  const value = term.trim();
  if (!value) return;
  write([value, ...parse(read()).filter((t) => t !== value)].slice(0, 10));
};

export const removeSearch = (term: string) =>
  write(parse(read()).filter((t) => t !== term));

export const clearSearches = () => write([]);
