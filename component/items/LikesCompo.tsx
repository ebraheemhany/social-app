"use client";

import { Heart } from "lucide-react";
import { useToggleLike } from "@/Query/useLikes";
import { useQueryClient } from "@tanstack/react-query";
import { patchPost, POSTS_KEY } from "@/Query/useGetAllPosts";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";

const LikesCompo = ({
  postId,
  isLiked,
}: {
  postId: number;
  isLiked: boolean;
}) => {
  const { t } = useI18n();
  const { user } = useUser();
  const queryClient = useQueryClient();
  const currentUserId = user ? Number(user.id) : 0;
  const { mutate: toggleLike, isPending } = useToggleLike(
    postId,
    currentUserId,
  );

  const handleClick = () => {
    if (!user) return;

    // ✅ Optimistic update
    patchPost(queryClient, postId, (p) => ({
      is_liked: !p.is_liked,
      likes_count: Number(p.likes_count) + (p.is_liked ? -1 : 1),
    }));

    toggleLike(undefined, {
      onError: () => {
        // ✅ rollback لو فشل
        queryClient.invalidateQueries({ queryKey: POSTS_KEY });
        queryClient.invalidateQueries({ queryKey: ["post", String(postId)] });
      },
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={!user || isPending}
      aria-pressed={isLiked}
      className={`btn min-h-10 px-2 hover:bg-raised ${isLiked ? "text-coral" : "text-mute"}`}
    >
      <Heart size={19} fill={isLiked ? "currentColor" : "none"} />
      {t(isLiked ? "Liked" : "Like")}
    </button>
  );
};

export default LikesCompo;
