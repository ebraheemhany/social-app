"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/context/LangContext";
import { MessageSquarePlus, WifiOff } from "lucide-react";
import StoriesBar from "../items/StoriesBar";
import CreatePost from "../items/CreatePost";
import CommentSection from "../items/CommentSection";
import EmptyState from "../items/EmptyState";
import { PostSkeleton } from "../items/skiltonPost";
import { useGetAllPosts } from "@/Query/useGetAllPosts";

const MainSection = () => {
  const { t } = useI18n();
  const {
    data,
    isLoading,
    error,
    refetch,
    hasNextPage,
    isFetching,
    isFetchNextPageError,
    fetchNextPage,
  } = useGetAllPosts();
  const posts = data?.pages.flatMap((page) => page.posts);

  // Load the next page shortly before the end of the feed comes into view.
  // Stops after a failure: the button below retries.
  const endRef = useRef<HTMLDivElement>(null);
  const canLoadMore = hasNextPage && !isFetching && !isFetchNextPageError;
  useEffect(() => {
    if (!canLoadMore || !endRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && fetchNextPage(),
      { rootMargin: "1000px" },
    );
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [canLoadMore, fetchNextPage]);

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <h1 className="sr-only">{t("Home")}</h1>
      <StoriesBar />
      <CreatePost onPostCreated={refetch} />

      {isLoading ? (
        [...Array(3)].map((_, i) => <PostSkeleton key={i} />)
      ) : error && !posts ? (
        <div className="card">
          <EmptyState
            icon={WifiOff}
            title="Posts didn't load"
            hint="Check your connection and try again."
          >
            <button onClick={() => refetch()} className="btn btn-primary">
              {t("Try again")}
            </button>
          </EmptyState>
        </div>
      ) : posts?.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={MessageSquarePlus}
            title="No posts yet"
            hint="Write the first one, or follow people to fill your feed."
          />
        </div>
      ) : (
        posts?.map((post) => <CommentSection key={post.id} post={post} />)
      )}

      {hasNextPage && (
        <div ref={endRef}>
          {isFetchNextPageError ? (
            <button
              onClick={() => fetchNextPage()}
              className="btn btn-quiet w-full"
            >
              {t("Try again")}
            </button>
          ) : (
            <PostSkeleton />
          )}
        </div>
      )}
    </div>
  );
};

export default MainSection;
