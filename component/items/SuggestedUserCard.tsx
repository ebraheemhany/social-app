"use client";

import Link from "next/link";
import Avatar from "./Avatar";
import FollowButton from "./FollowButton";
import type { SuggestedUser } from "@/Query/useUsers";

export const SuggestedUserCard = ({ user }: { user: SuggestedUser }) => (
  <div className="flex items-center gap-2">
    <Link
      href={`/OuherProfile/${user.id}`}
      className="flex min-w-0 flex-1 items-center gap-2.5"
    >
      <Avatar src={user.profile_image} name={user.username} size={36} />
      <span className="min-w-0">
        <span dir="auto" className="block truncate text-start text-sm font-medium">
          {user.username}
        </span>
        <span className="block truncate text-start text-xs text-faint">
          <bdi dir="ltr">@{user.email?.split("@")[0]}</bdi>
        </span>
      </span>
    </Link>
    <FollowButton
      userId={user.id}
      isFollowing={user.is_following}
      className="min-h-8 px-3 text-xs"
    />
  </div>
);
