import { useInfiniteQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ListedPerson {
  id: number;
  username: string;
  profile_image: string | null;
  bio: string | null;
  is_following?: boolean;
}

/** `id` is a user for followers and following, and a post for likes. */
export type PeopleList = "followers" | "following" | "likes";

interface PeoplePage {
  people: ListedPerson[];
  nextCursor?: number | null;
}

// ─── Keys ─────────────────────────────────────────────────────────────────────

export const peopleKey = (list: PeopleList, id: number) => [list, id] as const;

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useGetPeople = (list: PeopleList, id: number) => {
  return useInfiniteQuery({
    queryKey: peopleKey(list, id),
    queryFn: async ({ pageParam }): Promise<PeoplePage> => {
      const { data } = await api.get(
        `/api/${list === "likes" ? "posts" : "users"}/${id}/${list}`,
        { params: { limit: 30, before: pageParam ?? undefined } },
      );
      return {
        people: data[list === "likes" ? "users" : list],
        nextCursor: data.nextCursor,
      };
    },
    initialPageParam: null as number | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: !!id,
    staleTime: 30 * 1000,
  });
};
