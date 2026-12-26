"use client";

import { Heart, Users, WifiOff } from "lucide-react";
import EmptyState from "./EmptyState";
import FollowButton from "./FollowButton";
import Modal from "./Modal";
import PersonRow from "./PersonRow";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";
import { useLoadMore } from "@/lib/useLoadMore";
import { useGetPeople, type PeopleList } from "@/Query/usePeople";

const lists = {
  followers: { title: "Followers", empty: "No followers yet", icon: Users },
  following: {
    title: "Following ",
    empty: "Not following anyone yet",
    icon: Users,
  },
  likes: { title: "Likes", empty: "No likes yet", icon: Heart },
};

type Props = { list: PeopleList; id: number; onClose: () => void };

/** Followers, following, or the people who liked a post. */
export default function PeopleModal({ list, id, onClose }: Props) {
  const { t } = useI18n();
  const { user } = useUser();
  const {
    data,
    isLoading,
    error,
    refetch,
    hasNextPage,
    isFetching,
    isFetchNextPageError,
    fetchNextPage,
  } = useGetPeople(list, id);
  const people = data?.pages.flatMap((page) => page.people);
  const { title, empty, icon } = lists[list];

  const endRef = useLoadMore(
    hasNextPage && !isFetching && !isFetchNextPageError,
    fetchNextPage,
  );

  return (
    <Modal title={title} onClose={onClose}>
      {isLoading ? (
        <div className="flex flex-col gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-14 rounded-xl" />
          ))}
        </div>
      ) : error && !people ? (
        <EmptyState
          icon={WifiOff}
          title="This list didn't load"
          hint="Check your connection and try again."
        >
          <button onClick={() => refetch()} className="btn btn-primary">
            {t("Try again")}
          </button>
        </EmptyState>
      ) : people?.length === 0 ? (
        <EmptyState icon={icon} title={empty} />
      ) : (
        <ul className="-mx-3 -my-3 divide-y divide-line">
          {people?.map((person) => (
            <PersonRow key={person.id} person={person} onOpen={onClose}>
              {person.id !== Number(user?.id) && (
                <FollowButton
                  userId={person.id}
                  isFollowing={person.is_following}
                  className="min-h-9 px-4 text-sm"
                />
              )}
            </PersonRow>
          ))}
        </ul>
      )}

      {hasNextPage && (
        <div ref={endRef} className="mt-5">
          {isFetchNextPageError ? (
            <button
              onClick={() => fetchNextPage()}
              className="btn btn-quiet w-full"
            >
              {t("Try again")}
            </button>
          ) : (
            <div className="skeleton h-14 rounded-xl" />
          )}
        </div>
      )}
    </Modal>
  );
}
