"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/context/LangContext";

type Props = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
};

export default function Modal({
  title,
  onClose,
  children,
  className = "max-w-md",
}: Props) {
  const { t } = useI18n();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t(title)}
        className={`card custom-scroll max-h-[92dvh] w-full overflow-y-auto rounded-b-none sm:rounded-b-xl ${className}`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface py-3 ps-5 pe-3">
          <h2 className="font-display text-base font-bold">{t(title)}</h2>
          <button onClick={onClose} aria-label={t("Close")} className="icon-btn">
            <X size={20} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
