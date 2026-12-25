"use client";

import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";
import { useGetSuggestedUsers } from "@/Query/useUsers";

const ShowSomeUsers = () => {
  const { t } = useI18n();
  const { data: users = [], isLoading, error } = useGetSuggestedUsers();

  if (error || (!isLoading && users.length === 0)) return null;

  return (
    <section className="mb-8">
      <h2 className="mb-3 font-semibold">{t("People you may know")}</h2>
      <div className="custom-scroll -mx-2.5 flex snap-x scroll-px-2.5 gap-3 overflow-x-auto px-2.5 pb-3 sm:mx-0 sm:scroll-px-0 sm:px-0">
        {isLoading
          ? [...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-44 w-36 shrink-0 rounded-2xl" />
            ))
          : users.map((user) => (
              <div
                key={user.id}
                className="card flex w-36 shrink-0 snap-start flex-col items-center p-4"
              >
                <Link
                  href={`/OuherProfile/${user.id}`}
                  className="flex w-full flex-col items-center"
                >
                  <Avatar
                    src={user.profile_image}
                    name={user.username}
                    size={60}
                  />
                  <span
                    dir="auto"
                    className="mt-3 mb-3 w-full truncate text-center text-sm font-semibold"
                  >
                    {user.username}
                  </span>
                </Link>
                <FollowButton
                  userId={user.id}
                  isFollowing={user.is_following}
                  className="w-full"
                />
              </div>
            ))}
      </div>
    </section>
  );
};

export default ShowSomeUsers;
