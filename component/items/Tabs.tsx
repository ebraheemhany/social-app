"use client";

import { useI18n } from "@/context/LangContext";

type Props<K extends string> = {
  tabs: { key: K; label: string }[];
  active: K;
  onChange: (key: K) => void;
};

export default function Tabs<K extends string>({
  tabs,
  active,
  onChange,
}: Props<K>) {
  const { t } = useI18n();
  return (
    <div className="no-scrollbar card mb-4 flex gap-1 overflow-x-auto px-2">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          aria-pressed={active === tab.key}
          className={`border-b-[3px] px-4 pt-3.5 pb-3 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:-outline-offset-2 ${
            active === tab.key
              ? "border-brand text-brand"
              : "border-transparent text-mute hover:text-ink"
          }`}
        >
          {t(tab.label)}
        </button>
      ))}
    </div>
  );
}
