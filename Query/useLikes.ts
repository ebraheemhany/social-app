import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import { patchPost } from "./useGetAllPosts";
import { peopleKey } from "./usePeople";

// ─── Mutations ────────────────────────────────────────────────────────────────

export const useToggleLike = (postId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post(`/api/posts/${postId}/like`);
      return data as { message: string; liked: boolean; count: number };
    },
    onSuccess: ({ liked, count }) => {
      // ✅ sync الـ likes_count في قائمة الـ posts
      patchPost(queryClient, postId, () => ({
        is_liked: liked,
        likes_count: count,
      }));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: peopleKey("likes", postId) });
    },
  });
};
