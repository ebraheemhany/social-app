"use client";

import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import { textDir } from "@/lib/textDir";
import { useGetTrendingPosts } from "@/Query/useGetAllPosts";

/** Compact trending posts for the right column. */
export default function TrendingList() {
  const { t, count } = useI18n();
  const { data: posts = [] } = useGetTrendingPosts();
  if (posts.length === 0) return null;

  return (
    <section className="card p-4">
      <h2 className="mb-1 text-sm font-semibold">{t("Trending")}</h2>
      <div className="divide-y divide-line">
        {posts.slice(0, 4).map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            dir={post.content ? textDir(post.content, post.username) : undefined}
            className="block py-3"
          >
            <p className="line-clamp-2 text-sm hover:underline">
              {post.content ||
                (post.media_type === "video" ? t("Video") : t("Photo"))}
            </p>
            <p className="mt-1 truncate text-xs text-faint">
              <bdi>{post.username}</bdi> ·{" "}
              <bdi>{count(Number(post.likes_count), "like")}</bdi>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
