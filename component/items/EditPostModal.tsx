// component/items/EditPostModal.tsx
"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import { X, ImageIcon } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import Modal from "./Modal";
import { useUpdatePost } from "@/Query/useUpdatePost";

type Post = {
  id: string;
  content: string | null;
  media_url: string | null;
  media_type: string | null;
};

type Props = {
  post: Post;
  onClose: () => void;
};

export const EditPostModal = ({ post, onClose }: Props) => {
  const { t } = useI18n();
  const [content, setContent] = useState(post.content || "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(post.media_url);
  const { mutate: updatePost, isPending } = useUpdatePost();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = () => {
    if (!content && !file && !post.media_url) {
      toast.error(tr("Add some text or media first"));
      return;
    }

    const formData = new FormData();
    if (content) formData.append("content", content);
    if (file) formData.append("media", file);

    updatePost(
      { postId: post.id, formData },
      {
        onSuccess: () => {
          toast.success(tr("Post updated"));
          onClose();
        },
        onError: (err: any) => {
          toast.error(tr(err.response?.data?.message || "Your changes weren't saved. Try again."));
        },
      },
    );
  };

  const isVideo = file
    ? file.type.startsWith("video/")
    : post.media_type === "video";

  return (
    <Modal title="Edit post" onClose={onClose}>
      <textarea
        dir="auto"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={t("What's on your mind?")}
        aria-label={t("Post text")}
        rows={4}
        className="field resize-none"
      />

      {preview && (
        <div className="relative mt-3 overflow-hidden rounded-xl bg-canvas">
          {isVideo ? (
            <video src={preview} className="max-h-64 w-full" controls />
          ) : (
            <Image
              src={preview}
              alt={t("Post media")}
              width={600}
              height={400}
              className="h-auto max-h-64 w-full object-contain"
            />
          )}
          {file && (
            <button
              onClick={() => {
                setPreview(post.media_url);
                setFile(null);
              }}
              aria-label={t("Undo media change")}
              className="absolute top-2 end-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X size={16} />
            </button>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <label className="btn cursor-pointer px-3 text-mute focus-within:outline-2 focus-within:outline-sky hover:bg-raised hover:text-ink">
          <ImageIcon size={18} className="text-mint" />
          {post.media_url ? t("Change media") : t("Add media")}
          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        <button onClick={onClose} className="btn btn-quiet ms-auto">
          {t("Cancel")}
        </button>
        <button
          onClick={handleSubmit}
          disabled={isPending}
          className="btn btn-primary"
        >
          {isPending ? t("Saving...") : t("Save")}
        </button>
      </div>
    </Modal>
  );
};
