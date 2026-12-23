"use client";

import { useI18n } from "@/context/LangContext";

type Props = {
  title: string;
  hint?: string;
  children?: React.ReactNode;
};

export default function PageHeader({ title, hint, children }: Props) {
  const { t } = useI18n();
  return (
    <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-2xl font-bold">{t(title)}</h1>
        {hint && <p className="mt-1 text-sm text-mute">{t(hint)}</p>}
      </div>
      {children}
    </header>
  );
}
