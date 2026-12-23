"use client";
import { useState, useRef } from "react";
import { ImageIcon, Video, X } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import Avatar from "./Avatar";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";
import { useCreatePost } from "@/Query/useAddPost";

export default function CreatePost({ onPostCreated }) {
  const [text, setText] = useState("");
  const [mediaPreview, setMediaPreview] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { mutate: createPost, isPending } = useCreatePost();
  const { user } = useUser();
  const { t } = useI18n();

  const imageRef = useRef(null);
  const videoRef = useRef(null);

  const handleFileChange = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (type === "video" && file.size > 50 * 1024 * 1024) {
      toast.error(tr("Video must be less than 50MB"));
      return;
    }
    setMediaPreview({ url: URL.createObjectURL(file), type, file });
    e.target.value = ""; // lets the same file be picked again after removing it
  };

  const handleSubmit = () => {
    if (!text.trim() && !mediaPreview) return;

    const formData = new FormData();
    if (text) formData.append("content", text);
    if (mediaPreview?.file) formData.append("media", mediaPreview.file);

    createPost(
      { formData, onProgress: setUploadProgress },
      {
        onSuccess: () => {
          toast.success(tr("Posted"));
          setText("");
          setMediaPreview(null);
          setUploadProgress(0);
          onPostCreated?.();
        },
        onError: (err) => {
          toast.error(tr(err.response?.data?.message || "Your post didn't go through. Try again."));
          setUploadProgress(0);
        },
      },
    );
  };

  return (
    <section
      aria-label={t("Create a post")}
      className="card px-4 pt-4 pb-2"
    >
      <div className="flex items-start gap-3">
        <Avatar src={user?.profile_image} name={user?.username} size={42} />
        <textarea
          rows={1}
          dir="auto"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("What's on your mind?")}
          aria-label={t("What's on your mind?")}
          className="field-sizing-content max-h-60 min-h-[42px] min-w-0 flex-1 resize-none rounded-[21px] border border-transparent bg-raised px-4 py-2 text-base outline-none placeholder:text-faint focus:border-brand"
        />
      </div>

      {mediaPreview && (
        <div className="relative mt-3 overflow-hidden rounded-xl bg-canvas">
          {mediaPreview.type === "image" ? (
            <Image
              src={mediaPreview.url}
              alt={t("Selected photo")}
              className="h-auto max-h-80 w-full object-contain"
              width={600}
              height={400}
            />
          ) : (
            <video
              src={mediaPreview.url}
              controls
              className="max-h-80 w-full"
            />
          )}
          <button
            onClick={() => setMediaPreview(null)}
            aria-label={t("Remove media")}
            className="absolute top-2 end-2 flex size-8 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {isPending && uploadProgress > 0 && (
        <div
          role="progressbar"
          aria-label={t("Upload")}
          aria-valuenow={uploadProgress}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-raised"
        >
          <div
            className="h-full rounded-full bg-sky transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}

      <div className="mt-3 flex items-center gap-1 border-t border-line pt-2">
        <button
          onClick={() => imageRef.current?.click()}
          className="btn px-3 text-mute hover:bg-raised hover:text-ink"
        >
          <ImageIcon size={19} className="text-mint" />
          {t("Photo")}
        </button>
        <input
          ref={imageRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e, "image")}
        />

        <button
          onClick={() => videoRef.current?.click()}
          className="btn px-3 text-mute hover:bg-raised hover:text-ink"
        >
          <Video size={19} className="text-coral" />
          {t("Video")}
        </button>
        <input
          ref={videoRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => handleFileChange(e, "video")}
        />

        <button
          onClick={handleSubmit}
          disabled={isPending || (!text.trim() && !mediaPreview)}
          className="btn btn-primary ms-auto px-7"
        >
          {isPending
            ? uploadProgress > 0
              ? `${uploadProgress}%`
              : t("Publishing...")
            : t("Publish")}
        </button>
      </div>
    </section>
  );
}
