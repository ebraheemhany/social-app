"use client";

import Image from "next/image";
import LangToggle from "./LangToggle";
import Logo from "./Logo";
import { useI18n } from "@/context/LangContext";

export default function AuthFrame({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-[1080px] items-center justify-between px-5 py-4">
        <Logo size={38} />
        <LangToggle />
      </header>

      <div className="mx-auto grid w-full max-w-[1080px] flex-1 items-center gap-16 px-4 pt-4 pb-14 lg:grid-cols-[1fr_400px]">
        <section className="hidden lg:block">
          <p className="max-w-lg text-[2.75rem] leading-[1.2] font-extrabold tracking-tight text-balance">
            {t("Stay close to the people who matter.")}
          </p>
          <p className="mt-4 max-w-md text-lg text-mute">
            {t(
              "Share your moments, follow your friends and chat with them in one place.",
            )}
          </p>
          <Image
            src="/icon/community.svg"
            alt=""
            width={799}
            height={592}
            priority
            className="mt-8 h-auto w-full max-w-md"
          />
        </section>

        <main className="card mx-auto w-full max-w-[400px] p-6 shadow-sm sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
