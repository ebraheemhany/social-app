"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { DropdownMenu } from "radix-ui";
import {
  Bell,
  Bookmark,
  ChevronDown,
  Languages,
  LogOut,
  MessageCircle,
  Search,
  UserRound,
} from "lucide-react";
import Avatar from "./Avatar";
import CountBadge from "./CountBadge";
import Logo from "@/component/layout/Logo";
import { topItems } from "@/component/layout/navItems";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";
import { useLogout } from "@/Query/useAuth";
import { addSearch } from "@/lib/searchHistory";

const menuItem =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium outline-none data-highlighted:bg-raised";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, messageCount, notificationCount } = useUser();
  const { mutate: logout } = useLogout();
  const { t, lang, dir, setLang } = useI18n();
  const [query, setQuery] = useState("");

  const alerts = [
    {
      href: "/Messages",
      label: "Messages",
      icon: MessageCircle,
      count: messageCount,
      className: "",
    },
    {
      href: "/Notifications",
      label: "Notifications",
      icon: Bell,
      count: notificationCount,
      className: "hidden md:flex", // phones have it in the bottom bar
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex h-15 max-w-[1200px] items-center gap-3 px-3 sm:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Link href="/" aria-label={t("Yalla Book")}>
            <Logo />
          </Link>
          {/* Explore has its own live search */}
          {pathname !== "/explore" && (
            <form
              role="search"
              className="relative hidden max-w-60 min-w-0 flex-1 lg:block"
              onSubmit={(e) => {
                e.preventDefault();
                const term = query.trim();
                if (!term) return;
                addSearch(term);
                setQuery("");
                router.push(`/explore?q=${encodeURIComponent(term)}`);
              }}
            >
              <Search
                size={17}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-faint"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Search")}
                aria-label={t("Search people and posts")}
                className="field h-10 border-transparent bg-raised py-0 ps-9.5 pe-3 text-sm"
              />
            </form>
          )}
        </div>

        <nav aria-label={t("Main")} className="hidden h-full md:flex">
          {topItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex h-full items-center gap-2 border-b-[3px] px-4 pt-[3px] text-sm font-semibold transition-colors focus-visible:-outline-offset-2 ${
                  active
                    ? "border-brand text-brand"
                    : "border-transparent text-mute hover:bg-raised hover:text-ink"
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2.4 : 2} />
                {t(label)}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          {alerts.map(({ href, label, icon: Icon, count, className }) => (
            <Link
              key={href}
              href={href}
              title={t(label)}
              aria-label={
                count > 0
                  ? `${t(label)}, ${t("{n} unread", { n: count })}`
                  : t(label)
              }
              aria-current={pathname === href ? "page" : undefined}
              className={`relative flex size-10 items-center justify-center rounded-full transition-colors ${
                pathname === href
                  ? "bg-brand/12 text-brand"
                  : "bg-raised text-ink hover:bg-line"
              } ${className}`}
            >
              <Icon size={20} />
              <CountBadge
                count={count}
                className="absolute -end-1 -top-1 box-content border-2 border-surface"
              />
            </Link>
          ))}

          <DropdownMenu.Root dir={dir}>
            <DropdownMenu.Trigger
              aria-label={t("Account menu")}
              className="flex items-center gap-1 rounded-full text-mute"
            >
              <Avatar
                src={user?.profile_image}
                name={user?.username}
                size={40}
              />
              <ChevronDown size={16} className="hidden sm:block" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 w-64 rounded-xl border border-line bg-surface p-2 shadow-lg"
              >
                <DropdownMenu.Item asChild>
                  <Link href="/ProfilePage" className={menuItem}>
                    <UserRound size={19} className="text-mute" />
                    <span className="min-w-0">
                      <bdi className="block truncate font-bold">
                        {user?.username}
                      </bdi>
                      <span className="block text-xs font-normal text-mute">
                        {t("View profile")}
                      </span>
                    </span>
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-line" />
                <DropdownMenu.Item asChild>
                  <Link href="/saved" className={menuItem}>
                    <Bookmark size={19} className="text-mute" /> {t("Saved")}
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onSelect={() => setLang(lang === "ar" ? "en" : "ar")}
                  className={menuItem}
                >
                  <Languages size={19} className="text-mute" />
                  {lang === "ar" ? "English" : "العربية"}
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-line" />
                <DropdownMenu.Item
                  onSelect={() => logout()}
                  className={menuItem}
                >
                  <LogOut size={19} className="text-mute rtl:rotate-180" />
                  {t("Log out")}
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </header>
  );
}
