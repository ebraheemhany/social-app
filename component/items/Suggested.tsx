"use client";

import { useI18n } from "@/context/LangContext";
import { useGetSuggestedUsers } from "@/Query/useUsers";
import { SuggestedUserCard } from "./SuggestedUserCard";

export const Suggested = () => {
  const { t } = useI18n();
  const { data, isLoading, error } = useGetSuggestedUsers();

  if (error || (!isLoading && !data?.length)) return null;

  return (
    <section className="card p-4">
      <h2 className="mb-3 text-sm font-semibold">
        {t("People to follow")}
      </h2>
      <div className="flex flex-col gap-3">
        {isLoading
          ? [...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="skeleton size-9 rounded-full" />
                <div className="skeleton h-3 flex-1" />
              </div>
            ))
          : data
              ?.slice(0, 5)
              .map((user) => <SuggestedUserCard key={user.id} user={user} />)}
      </div>
    </section>
  );
};
