import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FollowStats {
  followers: number;
  following: number;
}

// ─── Keys ─────────────────────────────────────────────────────────────────────

export const followStatsKey = (userId: number) =>
  ["follow-stats", userId] as const;
export const isFollowingKey = (userId: number) =>
  ["is-following", userId] as const;

// ─── Queries ──────────────────────────────────────────────────────────────────

export const useGetFollowStats = (userId: number) => {
  return useQuery<FollowStats>({
    queryKey: followStatsKey(userId),
    queryFn: async () => {
      const { data } = await api.get(`/api/users/${userId}/follow-stats`);
      return data;
    },
    enabled: !!userId,
    staleTime: 30 * 1000,
  });
};

/** Pass `known` when a list already says whether the user is followed, so each
 *  row doesn't ask the server again. */
export const useIsFollowing = (userId: number, known?: boolean) => {
  return useQuery<{ isFollowing: boolean }>({
    queryKey: isFollowingKey(userId),
    queryFn: async () => {
      const { data } = await api.get(`/api/users/${userId}/is-following`);
      return data;
    },
    initialData: known === undefined ? undefined : { isFollowing: known },
    enabled: !!userId,
    staleTime: 30 * 1000,
  });
};

// ─── Mutations ────────────────────────────────────────────────────────────────

export const useToggleFollow = (targetUserId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post(`/api/users/${targetUserId}/follow`);
      return data as { message: string; following: boolean };
    },
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: isFollowingKey(targetUserId),
      });
      await queryClient.cancelQueries({
        queryKey: followStatsKey(targetUserId),
      });

      const previousIsFollowing = queryClient.getQueryData<{
        isFollowing: boolean;
      }>(isFollowingKey(targetUserId));
      const previousStats = queryClient.getQueryData<FollowStats>(
        followStatsKey(targetUserId),
      );

      // ✅ Optimistic — toggle isFollowing
      queryClient.setQueryData<{ isFollowing: boolean }>(
        isFollowingKey(targetUserId),
        (old) => ({ isFollowing: !old?.isFollowing }),
      );

      // ✅ Optimistic — حدّث عدد الـ followers
  queryClient.setQueryData<FollowStats>(
  followStatsKey(targetUserId),
  (old) => {
    if (!old) return old;
    return {
      ...old,
      followers:
        Number(old.followers) + (previousIsFollowing?.isFollowing ? -1 : 1),
    };
  },
);

      return { previousIsFollowing, previousStats };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previousIsFollowing)
        queryClient.setQueryData(
          isFollowingKey(targetUserId),
          ctx.previousIsFollowing,
        );
      if (ctx?.previousStats)
        queryClient.setQueryData(
          followStatsKey(targetUserId),
          ctx.previousStats,
        );
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: isFollowingKey(targetUserId) });
      // Their followers and your own "following" both change
      queryClient.invalidateQueries({ queryKey: ["follow-stats"] });
      // Lists that carry the follow state refresh on their next visit, so the
      // row just clicked doesn't disappear
      for (const queryKey of [
        ["suggested-users"],
        ["notifications"],
        ["followers"],
        ["following"],
        ["likes"],
      ])
        queryClient.invalidateQueries({ queryKey, refetchType: "none" });
    },
  });
};
