"use client";

import { useI18n } from "@/context/LangContext";

export default function AuthTitle({ phrase }: { phrase: string }) {
  const { t } = useI18n();
  return <h1 className="mb-6 text-2xl font-extrabold">{t(phrase)}</h1>;
}
