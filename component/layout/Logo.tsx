"use client";

import Image from "next/image";
import { useI18n } from "@/context/LangContext";

export default function Logo({ size = 34 }: { size?: number }) {
  const { t } = useI18n();
  return (
    <span className="inline-flex shrink-0 items-center gap-2">
      <Image src="/icon/mark.svg" alt="" width={size} height={size} priority />
      <span
        className="leading-none font-extrabold tracking-tight whitespace-nowrap text-ink"
        style={{ fontSize: size * 0.62 }}
      >
        {t("Yalla Book")}
      </span>
    </span>
  );
}
