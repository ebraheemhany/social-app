"use client";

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
  const { data: posts, isLoading, error, refetch } = useGetAllPosts();

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <h1 className="sr-only">{t("Home")}</h1>
      <StoriesBar />
      <CreatePost onPostCreated={refetch} />

      {isLoading ? (
        [...Array(3)].map((_, i) => <PostSkeleton key={i} />)
      ) : error ? (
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
    </div>
  );
};

export default MainSection;
