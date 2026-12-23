"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Avatar from "./Avatar";
import CountBadge from "./CountBadge";
import { bottomItems } from "@/component/layout/navItems";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";

export default function BottomNav() {
  const pathname = usePathname();
  const { user, notificationCount } = useUser();
  const { t } = useI18n();

  const cell = (active: boolean) =>
    `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
      active ? "text-brand" : "text-mute"
    }`;

  return (
    <nav
      aria-label={t("Main")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="flex h-15">
        {bottomItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cell(active)}
            >
              <span className="relative">
                <Icon size={22} strokeWidth={active ? 2.4 : 2} />
                {href === "/Notifications" && (
                  <CountBadge
                    count={notificationCount}
                    className="absolute -end-2.5 -top-1.5"
                  />
                )}
              </span>
              {t(label)}
            </Link>
          );
        })}
        <Link
          href="/ProfilePage"
          aria-label={t("Your profile")}
          aria-current={pathname === "/ProfilePage" ? "page" : undefined}
          className={cell(pathname === "/ProfilePage")}
        >
          <Avatar
            src={user?.profile_image}
            name={user?.username}
            size={30}
            className={pathname === "/ProfilePage" ? "ring-2 ring-brand" : ""}
          />
        </Link>
      </div>
    </nav>
  );
}
