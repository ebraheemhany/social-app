"use client";

import { useI18n } from "@/context/LangContext";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, FileQuestion } from "lucide-react";
import CommentSection from "@/component/items/CommentSection";
import EmptyState from "@/component/items/EmptyState";
import { PostSkeleton } from "@/component/items/skiltonPost";
import { useGetPost } from "@/Query/usePostByID";

export default function PostPage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: post, isLoading } = useGetPost(id);

  return (
    <>
      <div className="mb-4 flex items-center gap-2">
        <button
          onClick={() => router.back()}
          aria-label={t("Go back")}
          className="icon-btn"
        >
          <ArrowLeft size={20} className="rtl:rotate-180" />
        </button>
        <h1 className="text-lg font-semibold">{t("Post")}</h1>
      </div>

      {isLoading ? (
        <PostSkeleton />
      ) : post ? (
        <CommentSection post={post} defaultOpen />
      ) : (
        <div className="card">
          <EmptyState
            icon={FileQuestion}
            title="This post isn't available"
            hint="It may have been deleted, or the connection dropped."
          />
        </div>
      )}
    </>
  );
}
