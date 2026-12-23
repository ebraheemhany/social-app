"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import Avatar from "./Avatar";
import { timeAgo } from "@/lib/time";
import { textDir } from "@/lib/textDir";
import {
  useGetComments,
  useCreateComment,
  useDeleteComment,
  useEditComment,
  Comment,
} from "@/Query/useComments";
import { useUser } from "@/context/UserContext";
import { Pencil, SendHorizontal, Trash2 } from "lucide-react";

/** Comment list and composer. Mounted only while open, so the feed does not
 *  request comments for every post at once. */
const CommentCompo = ({ postId }: { postId: number }) => {
  const { t, lang } = useI18n();
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState("");

  const { user } = useUser();

  const { data: comments = [], isLoading, error } = useGetComments(postId);
  const { mutate: createComment, isPending } = useCreateComment(postId);
  const { mutate: deleteComment } = useDeleteComment(postId);
  const { mutate: editComment, isPending: isEditing } = useEditComment(postId);

  // ─── Handlers ───────────────────────────────────────────────────────────────

  const submitComment = () => {
    if (!draft.trim() || !user) return;
    createComment(draft.trim(), { onSuccess: () => setDraft("") });
  };

  const startEdit = (c: Comment) => {
    setEditingId(c.id);
    setEditDraft(c.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft("");
  };

  const submitEdit = (commentId: number) => {
    if (!editDraft.trim()) return;
    editComment(
      { commentId, content: editDraft.trim() },
      { onSuccess: cancelEdit },
    );
  };

  const handleKey = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      action();
    }
    if (e.key === "Escape") cancelEdit();
  };

  return (
    <div className="border-t border-line px-4 py-4">
      <div className="mb-4 flex items-center gap-2">
        <Avatar src={user?.profile_image} name={user?.username} size={34} />
        <textarea
          rows={1}
          dir="auto"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => handleKey(e, submitComment)}
          placeholder={t("Write a comment")}
          aria-label={t("Write a comment")}
          className="field min-w-0 flex-1 resize-none py-2 text-sm"
        />
        <button
          onClick={submitComment}
          disabled={isPending || !user || !draft.trim()}
          aria-label={t("Post comment")}
          className="btn btn-primary size-10 px-0"
        >
          <SendHorizontal size={18} className="rtl:-scale-x-100" />
        </button>
      </div>

      {isLoading && (
        <div className="flex flex-col gap-3">
          <div className="skeleton h-12 rounded-xl" />
          <div className="skeleton h-12 rounded-xl" />
        </div>
      )}
      {error && (
        <p className="text-sm text-coral">
          {t("Comments didn't load. Close and reopen to try again.")}
        </p>
      )}
      {!isLoading && !error && comments.length === 0 && (
        <p className="py-2 text-center text-sm text-mute">
          {t("No comments yet. Start the conversation.")}
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {comments.map((c: Comment) => {
          const isOwn = Number(user?.id) === c.user_id;
          return (
            <li
              key={c.id}
              dir={textDir(c.content, c.username)}
              className="group flex items-start gap-2.5"
            >
              <Avatar src={c.profile_image} name={c.username} size={34} />

              <div className="min-w-0 flex-1 rounded-xl bg-raised px-3 py-2">
                <div className="flex items-baseline gap-2">
                  <bdi className="truncate text-sm font-semibold">
                    {c.username}
                  </bdi>
                  <bdi className="shrink-0 text-xs text-mute">
                    {timeAgo(c.created_at, lang)}
                  </bdi>
                </div>

                {editingId === c.id ? (
                  <div className="mt-2 flex flex-col gap-2">
                    <textarea
                      rows={2}
                      dir="auto"
                      value={editDraft}
                      autoFocus
                      aria-label={t("Edit comment")}
                      onChange={(e) => setEditDraft(e.target.value)}
                      onKeyDown={(e) => handleKey(e, () => submitEdit(c.id))}
                      className="field resize-none text-sm"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={cancelEdit}
                        className="btn min-h-8 text-mute hover:text-ink"
                      >
                        {t("Cancel")}
                      </button>
                      <button
                        onClick={() => submitEdit(c.id)}
                        disabled={isEditing || !editDraft.trim()}
                        className="btn btn-primary min-h-8"
                      >
                        {isEditing ? t("Saving...") : t("Save")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <p
                    className="text-sm leading-relaxed break-words whitespace-pre-wrap"
                  >
                    {c.content}
                  </p>
                )}
              </div>

              {isOwn && editingId !== c.id && (
                <div className="flex shrink-0 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
                  <button
                    onClick={() => startEdit(c)}
                    aria-label={t("Edit comment")}
                    title={t("Edit comment")}
                    className="icon-btn size-8"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => deleteComment(c.id)}
                    aria-label={t("Delete comment")}
                    title={t("Delete comment")}
                    className="icon-btn size-8 hover:text-coral"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CommentCompo;
