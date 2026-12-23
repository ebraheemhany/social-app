"use client";

import { usePathname } from "next/navigation";
import { Suggested } from "../items/Suggested";
import TrendingList from "../items/TrendingList";

const RighteSection = () => {
  // Explore already shows the same people and posts in its main column
  if (usePathname() === "/explore") return null;

  return (
    <aside className="no-scrollbar sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-[290px] shrink-0 overflow-y-auto lg:block">
      <div className="flex flex-col gap-4">
        <Suggested />
        <TrendingList />
      </div>
    </aside>
  );
};

export default RighteSection;
