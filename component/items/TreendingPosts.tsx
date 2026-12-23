"use client";

import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import { Heart, MessageCircle } from "lucide-react";
import PostTile from "./PostTile";
import { useGetTrendingPosts } from "@/Query/useGetAllPosts";

const TrendingPosts = () => {
  const { t } = useI18n();
  const { data: posts = [], isLoading, error } = useGetTrendingPosts();

  if (error || (!isLoading && posts.length === 0)) return null;

  return (
    <section>
      <h2 className="mb-3 font-semibold">{t("Trending posts")}</h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {isLoading
          ? [...Array(6)].map((_, i) => (
              <div key={i} className="skeleton aspect-square rounded-xl" />
            ))
          : posts.map((post) => (
              <Link
                key={post.id}
                href={`/posts/${post.id}`}
                className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-raised"
              >
                <PostTile post={post} />
                <span className={`absolute inset-x-0 bottom-0 flex gap-3 px-3 pt-8 pb-2.5 text-xs font-semibold tabular-nums ${
                    post.media_url
                      ? "bg-linear-to-t from-black/80 to-transparent text-white"
                      : "text-mute"
                  }`}>
                  <span className="flex items-center gap-1">
                    <Heart size={14} /> {post.likes_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={14} /> {post.comments_count}
                  </span>
                </span>
              </Link>
            ))}
      </div>
    </section>
  );
};

export default TrendingPosts;
