"use client";

import { useI18n } from "@/context/LangContext";
import Avatar from "./Avatar";

type Props = {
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
  profile,
  posts,
  followers,
  following,
  children,
}: Props) {
  const { t } = useI18n();
  const stats = [
    { label: "Posts ", value: posts },
    { label: "Followers", value: followers },
    { label: "Following ", value: following },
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

        <dl className="mt-4 flex gap-6">
          {stats.map((stat) => (
            <div key={t(stat.label)} className="flex items-baseline gap-1.5">
              <dt className="order-2 text-sm text-mute">{t(stat.label)}</dt>
              <dd className="font-semibold tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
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
