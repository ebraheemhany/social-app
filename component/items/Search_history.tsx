"use client";

import { useI18n } from "@/context/LangContext";
import { Clock, X } from "lucide-react";
import {
  clearSearches,
  removeSearch,
  useSearchHistory,
} from "@/lib/searchHistory";

const Search_history = ({ onSelect }: { onSelect: (term: string) => void }) => {
  const { t } = useI18n();
  const history = useSearchHistory();
  if (history.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="font-semibold">{t("Recent searches")}</h2>
        <button
          onClick={clearSearches}
          className="text-sm text-mute hover:text-ink"
        >
          {t("Clear all")}
        </button>
      </div>
      <ul className="flex flex-wrap gap-2">
        {history.map((item) => (
          <li
            key={item}
            className="flex max-w-full items-center rounded-xl border border-line bg-surface text-sm"
          >
            <button
              onClick={() => onSelect(item)}
              className="flex min-w-0 items-center gap-2 py-2 ps-3 hover:text-sky"
            >
              <Clock size={14} className="shrink-0 text-faint" />
              <span dir="auto" className="truncate">
                {item}
              </span>
            </button>
            <button
              onClick={() => removeSearch(item)}
              aria-label={t("Remove {name}", { name: item })}
              className="p-2 text-faint hover:text-ink"
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Search_history;
