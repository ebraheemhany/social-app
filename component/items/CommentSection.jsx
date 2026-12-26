"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, MessageCircle } from "lucide-react";
import Avatar from "./Avatar";
import LikesCompo from "./LikesCompo";
import CommentCompo from "./CommentCompo";
import PeopleModal from "./PeopleModal";
import { useGetSavedPosts, useToggleSavePost } from "@/Query/useSavedPosts";
import { parseDate, timeAgo } from "@/lib/time";
import { useI18n } from "@/context/LangContext";
import { textDir } from "@/lib/textDir";

export default function CommentSection({ post, defaultOpen = false }) {
  const { t, lang, count } = useI18n();
  const [open, setOpen] = useState(defaultOpen);
  const [showLikes, setShowLikes] = useState(false);
  const { mutate: toggleSave, isPending: isSaving } = useToggleSavePost();
  const { data: savedPosts = [] } = useGetSavedPosts();

  if (!post) {
    return null;
  }

  const isSaved = savedPosts.some((p) => p.id === post.id);
  const commentsCount = Number(post.comments_count ?? 0);

  const likesCount = Number(post.likes_count ?? 0);
  // Name and text follow the post's own language; the buttons follow the interface
  const direction = textDir(post.content, post.username);

  return (
    <article className="card overflow-hidden">
      <header dir={direction} className="flex items-center gap-3 px-4 pt-4 pb-3">
        <Link href={`/OuherProfile/${post.user_id}`} aria-hidden tabIndex={-1}>
          <Avatar src={post.profile_image} name={post.username} size={44} />
        </Link>
        <div className="min-w-0">
          <Link
            href={`/OuherProfile/${post.user_id}`}
            className="block truncate text-[15px] font-bold hover:underline"
          >
            <bdi>{post.username}</bdi>
          </Link>
          <Link
            href={`/posts/${post.id}`}
            title={parseDate(post.created_at).toLocaleString(
              lang === "ar" ? "ar-EG" : "en-US",
            )}
            className="text-[13px] text-faint hover:underline"
          >
            <bdi>{timeAgo(post.created_at, lang)}</bdi>
          </Link>
        </div>
      </header>

      {post.content && (
        <p
          dir={direction}
          className="px-4 pb-3 text-base leading-relaxed break-words whitespace-pre-wrap"
        >
          {post.content}
        </p>
      )}

      {post.media_url && post.media_type === "image" && (
        <Image
          src={post.media_url}
          alt={post.content || t("Photo")}
          width={1200}
          height={900}
          sizes="(max-width: 768px) 100vw, 640px"
          className="h-auto max-h-[680px] w-full bg-raised object-contain"
        />
      )}
      {post.media_url && post.media_type === "video" && (
        <video
          src={post.media_url}
          controls
          preload="metadata"
          className="max-h-[680px] w-full bg-black"
        />
      )}

      {(likesCount > 0 || commentsCount > 0) && (
        <div className="flex items-center justify-between px-4 pt-3 text-[13px] text-mute tabular-nums">
          <span>
            {likesCount > 0 && (
              <button
                data-testid="likes"
                onClick={() => setShowLikes(true)}
                className="hover:underline"
              >
                {count(likesCount, "like")}
              </button>
            )}
          </span>
          {commentsCount > 0 && (
            <button
              onClick={() => setOpen((v) => !v)}
              className="hover:underline"
            >
              {count(commentsCount, "comment")}
            </button>
          )}
        </div>
      )}

      <div className="mx-4 mt-3 grid grid-cols-3 gap-1 border-t border-line py-1">
        <LikesCompo postId={post.id} isLiked={post.is_liked} />
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={`btn min-h-10 px-2 hover:bg-raised ${open ? "text-brand" : "text-mute"}`}
        >
          <MessageCircle size={19} />
          {t("Comment")}
        </button>
        <button
          onClick={() => toggleSave(post.id)}
          disabled={isSaving}
          aria-pressed={isSaved}
          aria-label={isSaved ? t("Remove from saved") : t("Save post")}
          className={`btn min-h-10 px-2 hover:bg-raised ${isSaved ? "text-brand" : "text-mute"}`}
        >
          <Bookmark size={19} fill={isSaved ? "currentColor" : "none"} />
          {t(isSaved ? "Saved " : "Save")}
        </button>
      </div>

      {open && <CommentCompo postId={post.id} />}

      {showLikes && (
        <PeopleModal
          list="likes"
          id={post.id}
          onClose={() => setShowLikes(false)}
        />
      )}
    </article>
  );
}
