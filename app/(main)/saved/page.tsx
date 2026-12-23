"use client";

import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import { Bookmark, BookmarkX } from "lucide-react";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import Avatar from "@/component/items/Avatar";
import EmptyState from "@/component/items/EmptyState";
import PageHeader from "@/component/items/PageHeader";
import PostTile from "@/component/items/PostTile";
import { useGetSavedPosts, useToggleSavePost } from "@/Query/useSavedPosts";

export default function SavedPage() {
  const { t, count } = useI18n();
  const { data: savedPosts = [], isLoading, isError } = useGetSavedPosts();
  const { mutate: toggleSave, isPending } = useToggleSavePost();

  return (
    <>
      <PageHeader title="Saved" hint="Only you can see what you save.">
        {savedPosts.length > 0 && (
          <span className="text-sm text-mute tabular-nums">
            {count(savedPosts.length, "post")}
          </span>
        )}
      </PageHeader>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton aspect-[4/5] rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="card">
          <EmptyState
            icon={BookmarkX}
            title="Saved posts didn't load"
            hint="Something went wrong on our side. Try again in a little while."
          />
        </div>
      ) : savedPosts.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Bookmark}
            title="Nothing saved yet"
            hint="Tap the bookmark on any post to keep it here."
          >
            <Link href="/" className="btn btn-primary">
              {t("Browse posts")}
            </Link>
          </EmptyState>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {savedPosts.map((post) => (
            <div key={post.id} className="card overflow-hidden">
              <Link
                href={`/posts/${post.id}`}
                aria-label={post.content || t("Open post")}
                className="relative block aspect-square transition-opacity hover:opacity-85"
              >
                <PostTile post={post} />
              </Link>
              <div className="flex items-center gap-2 py-1.5 pe-1.5 ps-3">
                <Avatar
                  src={post.profile_image}
                  name={post.username}
                  size={24}
                />
                <span dir="auto" className="min-w-0 flex-1 truncate text-start text-sm">
                  {post.username}
                </span>
                <button
                  onClick={() =>
                    toggleSave(post.id, {
                      onSuccess: () => toast.success(tr("Removed from saved")),
                    })
                  }
                  disabled={isPending}
                  aria-label={t("Remove from saved")}
                  title={t("Remove from saved")}
                  className="icon-btn"
                >
                  <BookmarkX size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
