"use client";

import { useI18n } from "@/context/LangContext";
import { useIsFollowing, useToggleFollow } from "@/Query/useFollow";

export default function FollowButton({
  userId,
  className = "",
}: {
  userId: number;
  className?: string;
}) {
  const { t } = useI18n();
  const { data, isLoading } = useIsFollowing(userId);
  const { mutate: toggleFollow, isPending } = useToggleFollow(userId);

  return (
    <button
      onClick={() => toggleFollow()}
      disabled={isPending || isLoading}
      className={`btn ${data?.isFollowing ? "btn-quiet" : "btn-primary"} ${className}`}
    >
      {data?.isFollowing ? t("Following") : t("Follow")}
    </button>
  );
}
