"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import Cookies from "js-cookie";
import {
  LANG_COOKIE,
  countLabel,
  dirOf,
  translate,
  type Lang,
} from "@/lib/i18n";

type LangContextType = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
  t: (phrase: string, values?: Record<string, string | number>) => string;
  count: (n: number, noun: Parameters<typeof countLabel>[2]) => string;
};

const LangContext = createContext<LangContextType | null>(null);

export const LangProvider = ({
  initial,
  children,
}: {
  initial: Lang;
  children: React.ReactNode;
}) => {
  const [lang, setState] = useState<Lang>(initial);

  const setLang = useCallback((next: Lang) => {
    Cookies.set(LANG_COOKIE, next, { expires: 365, sameSite: "lax", path: "/" });
    document.documentElement.lang = next;
    document.documentElement.dir = dirOf(next);
    setState(next);
  }, []);

  const value = useMemo<LangContextType>(
    () => ({
      lang,
      dir: dirOf(lang),
      setLang,
      t: (phrase, values) => translate(lang, phrase, values),
      count: (n, noun) => countLabel(lang, n, noun),
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useI18n = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useI18n must be used inside LangProvider");
  return context;
};
