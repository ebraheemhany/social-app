"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Avatar from "@/component/items/Avatar";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";
import { useGetFollowStats } from "@/Query/useFollow";

/** The signed-in person's card, on wide screens. */
const LeftSection = () => {
  const { user } = useUser();
  const { t } = useI18n();
  const { data: stats } = useGetFollowStats(Number(user?.id) || 0);

  // Your own profile already shows all of this
  if (usePathname() === "/ProfilePage") return null;

  return (
    <aside className="sticky top-20 hidden w-60 shrink-0 xl:block">
      {!user ? (
        <div className="skeleton h-64 rounded-xl" />
      ) : (
        <section className="card overflow-hidden text-center">
          <div className="h-16 bg-brand" />
          <div className="px-4 pb-4">
            <Link href="/ProfilePage" className="group block">
              <Avatar
                src={user.profile_image}
                name={user.username}
                size={72}
                className="-mt-9 ring-4 ring-surface"
              />
              <bdi className="mt-2 block truncate font-bold group-hover:underline">
                {user.username}
              </bdi>
            </Link>
            {user.bio && (
              <p dir="auto" className="mt-1 line-clamp-3 text-sm text-mute">
                {user.bio}
              </p>
            )}
            <dl className="mt-4 grid grid-cols-2 border-y border-line py-3">
              <div>
                <dd className="font-bold tabular-nums">
                  {stats?.followers ?? 0}
                </dd>
                <dt className="text-xs text-mute">{t("Followers")}</dt>
              </div>
              <div className="border-s border-line">
                <dd className="font-bold tabular-nums">
                  {stats?.following ?? 0}
                </dd>
                <dt className="text-xs text-mute">{t("Following ")}</dt>
              </div>
            </dl>
            <Link href="/ProfilePage" className="btn btn-quiet mt-4 w-full">
              {t("View profile")}
            </Link>
          </div>
        </section>
      )}
    </aside>
  );
};

export default LeftSection;
