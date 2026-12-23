"use client";

import { useI18n } from "@/context/LangContext";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import ShowSomeUsers from "@/component/items/ShowSomeUsers";
import TreendingPosts from "@/component/items/TreendingPosts";
import SearchResults from "@/component/items/SearchResults";
import Search_history from "@/component/items/Search_history";
import { useSearch } from "@/Query/useSearch";
import { addSearch } from "@/lib/searchHistory";

function Explore({ initial }: { initial: string }) {
  const { t } = useI18n();
  const [query, setQuery] = useState(initial);
  const [term, setTerm] = useState(initial);

  // Search once typing pauses instead of on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => setTerm(query.trim()), 350);
    return () => clearTimeout(timer);
  }, [query]);

  const { data, isLoading } = useSearch(term);
  const searching = !!query.trim();

  return (
    <div data-wide>
      <h1 className="sr-only">{t("Explore")}</h1>
      <form
        role="search"
        className="relative mb-6"
        onSubmit={(e) => {
          e.preventDefault();
          addSearch(query);
          setTerm(query.trim());
        }}
      >
        <Search
          size={19}
          className="pointer-events-none absolute top-1/2 start-4 -translate-y-1/2 text-faint"
        />
        <input
          dir="auto"
          placeholder={t("Search people and posts")}
          aria-label={t("Search people and posts")}
          className="field h-12 bg-surface px-11"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={t("Clear search")}
            className="icon-btn absolute top-1/2 end-1.5 -translate-y-1/2"
          >
            <X size={18} />
          </button>
        )}
      </form>

      {searching ? (
        <SearchResults
          users={data?.users || []}
          posts={data?.posts || []}
          loading={isLoading || term !== query.trim()}
          query={query.trim()}
          saveSearch={addSearch}
        />
      ) : (
        <>
          <Search_history onSelect={setQuery} />
          <ShowSomeUsers />
          <TreendingPosts />
        </>
      )}
    </div>
  );
}

export default function ExplorePage() {
  const initial = useSearchParams().get("q")?.trim() ?? "";
  return <Explore key={initial} initial={initial} />;
}
