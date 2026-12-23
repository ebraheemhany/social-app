"use client";

import type { LucideIcon } from "lucide-react";
import { useI18n } from "@/context/LangContext";

type Props = {
  icon: LucideIcon;
  title: string;
  hint?: string;
  children?: React.ReactNode;
};

export default function EmptyState({ icon: Icon, title, hint, children }: Props) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <Icon size={32} strokeWidth={1.5} className="mb-4 text-sky" />
      <p className="font-display font-semibold">{t(title)}</p>
      {hint && <p className="mt-1 max-w-xs text-sm text-mute">{t(hint)}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
