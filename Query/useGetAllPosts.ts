import {
  useInfiniteQuery,
  useQuery,
  type InfiniteData,
  type QueryClient,
} from "@tanstack/react-query";
import api from "@/lib/axios";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Post {
  id: number;
  content: string;
  media_url: string | null;
  media_type: "image" | "video" | null;
  created_at: string;
  user_id: number;
  username: string;
  profile_image: string | null;
  likes_count: number;
  comments_count: number;
  is_liked: boolean;
}

interface PostsPage {
  posts: Post[];
  nextCursor?: string | null;
}

// ─── Keys ─────────────────────────────────────────────────────────────────────

export const POSTS_KEY = ["posts"] as const;

const PAGE_SIZE = 20;

// ─── Cache ────────────────────────────────────────────────────────────────────

/** Change one post wherever it is cached: the feed and its own page. Cheaper
 *  than refetching every loaded page of the feed after each like or comment. */
export const patchPost = (
  queryClient: QueryClient,
  postId: number,
  change: (post: Post) => Partial<Post>,
) => {
  queryClient.setQueryData<InfiniteData<PostsPage>>(POSTS_KEY, (old) =>
    old
      ? {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            posts: page.posts.map((p) =>
              p.id === postId ? { ...p, ...change(p) } : p,
            ),
          })),
        }
      : old,
  );
  queryClient.setQueryData<Post>(["post", String(postId)], (old) =>
    old ? { ...old, ...change(old) } : old,
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useGetAllPosts = () => {
  return useInfiniteQuery({
    queryKey: POSTS_KEY,
    queryFn: async ({ pageParam }): Promise<PostsPage> => {
      const { data } = await api.get("/api/posts", {
        params: { limit: PAGE_SIZE, before: pageParam ?? undefined },
      });
      return { posts: data.posts, nextCursor: data.nextCursor };
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 30 * 1000,
  });
};

export const useGetTrendingPosts = () => {
  return useQuery<Post[]>({
    queryKey: ["trending-posts"],
    queryFn: async () => {
      const { data } = await api.get("/api/posts/trending");
      return data.posts;
    },
    staleTime: 60 * 1000,
  });
};
