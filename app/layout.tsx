import type { Metadata } from "next";
import { Almarai, Figtree } from "next/font/google";
import { cookies, headers } from "next/headers";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

import { QueryProvider } from "@/component/items/QueryProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { UserProvider } from "@/context/UserContext";
import { LangProvider } from "@/context/LangContext";
import { LANG_COOKIE, dirOf, type Lang } from "@/lib/i18n";
import UserInitializer from "@/component/items/UserInitializer";

const latin = Figtree({ variable: "--font-latin", subsets: ["latin"] });

// Figtree has no Arabic letters, so Arabic text falls through to this one
const arabic = Almarai({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "700", "800"],
});

export const metadata: Metadata = {
  title: "Yalla Book",
  description:
    "Yalla Book is a social media platform where you can share posts, follow friends, chat in real-time, and stay connected with your community.",
  icons: {
    icon: "/icon/mark.svg",
    apple: "/icon/mark.svg",
  },
  keywords: [
    "social media",
    "yalla book",
    "posts",
    "follow",
    "chat",
    "notifications",
    "community",
  ],
  authors: [{ name: "Yalla Book" }],
  openGraph: {
    title: "Yalla Book",
    description:
      "Share posts, follow friends, and chat in real-time on Yalla Book.",
    url: "https://social-app-8jsk.vercel.app",
    siteName: "Yalla Book",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yalla Book",
    description:
      "Share posts, follow friends, and chat in real-time on Yalla Book.",
  },
};

/** The visitor's saved choice, otherwise their browser's language. */
const getLang = async (): Promise<Lang> => {
  const saved = (await cookies()).get(LANG_COOKIE)?.value;
  if (saved === "ar" || saved === "en") return saved;
  const accepted = (await headers()).get("accept-language") ?? "";
  return accepted.toLowerCase().startsWith("ar") ? "ar" : "en";
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      className={`${latin.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LangProvider initial={lang}>
          <UserProvider>
            <QueryProvider>
              <UserInitializer />
              {children}
              <ReactQueryDevtools initialIsOpen={false} />
            </QueryProvider>
          </UserProvider>
        </LangProvider>
        <Toaster theme="light" richColors position="top-center" duration={2000} />
      </body>
    </html>
  );
}
