"use client";

import { Languages } from "lucide-react";
import { useI18n } from "@/context/LangContext";

export default function LangToggle() {
  const { lang, setLang } = useI18n();
  const next = lang === "ar" ? "en" : "ar";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      lang={next}
      className="btn text-mute hover:bg-raised hover:text-ink"
    >
      <Languages size={18} />
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
