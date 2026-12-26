"use client";

import { useState } from "react";
import { useI18n } from "@/context/LangContext";
import Avatar from "./Avatar";
import PeopleModal from "./PeopleModal";

type Props = {
  userId: number;
  profile: {
    username: string;
    email?: string | null;
    bio?: string | null;
    profile_image?: string | null;
  };
  posts: number;
  followers: number;
  following: number;
  children: React.ReactNode;
};

export default function ProfileHeader({
  userId,
  profile,
  posts,
  followers,
  following,
  children,
}: Props) {
  const { t } = useI18n();
  const [openList, setOpenList] = useState<"followers" | "following" | null>(
    null,
  );
  const lists = [
    { key: "followers" as const, label: "Followers", value: followers },
    { key: "following" as const, label: "Following ", value: following },
  ];

  return (
    <header className="card mb-4 overflow-hidden">
      <div className="h-28 bg-brand sm:h-36" />
      <div className="px-5 pb-5">
        <div className="-mt-14 flex items-end justify-between gap-3">
          <Avatar
            src={profile.profile_image}
            name={profile.username}
            size={112}
            className="ring-4 ring-surface"
          />
          <div className="flex gap-2">{children}</div>
        </div>

        <h1 className="mt-3 text-2xl font-bold break-words">
          <bdi>{profile.username}</bdi>
        </h1>
        {profile.email && (
          <p className="text-sm text-faint">
            <bdi dir="ltr">@{profile.email.split("@")[0]}</bdi>
          </p>
        )}
        {profile.bio && (
          <p className="mt-3 text-[15px] break-words">
            <bdi>{profile.bio}</bdi>
          </p>
        )}

        <div className="mt-4 flex gap-6 text-sm text-mute">
          <span className="flex items-baseline gap-1.5">
            <span className="text-base font-semibold text-ink tabular-nums">
              {posts}
            </span>
            {t("Posts ")}
          </span>
          {lists.map(({ key, label, value }) => (
            <button
              key={key}
              onClick={() => setOpenList(key)}
              className="flex items-baseline gap-1.5 hover:underline"
            >
              <span className="text-base font-semibold text-ink tabular-nums">
                {value}
              </span>
              {t(label)}
            </button>
          ))}
        </div>
      </div>

      {openList && (
        <PeopleModal
          list={openList}
          id={userId}
          onClose={() => setOpenList(null)}
        />
      )}
    </header>
  );
}

export const ProfileSkeleton = () => (
  <div aria-hidden="true">
    <div className="skeleton mb-6 h-72 rounded-2xl" />
    <PostGridSkeleton />
  </div>
);

export const PostGridSkeleton = () => (
  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="skeleton aspect-square rounded-xl" />
    ))}
  </div>
);
