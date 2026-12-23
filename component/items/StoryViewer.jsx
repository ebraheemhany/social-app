"use client";
import { useI18n } from "@/context/LangContext";
import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronDown, Eye, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import Avatar from "./Avatar";
import {
  useDeleteStory,
  useGetStoryViews,
  useViewStory,
} from "@/Query/useStories";
import { useUser } from "@/context/UserContext";
import { timeAgo } from "@/lib/time";
import { textDir } from "@/lib/textDir";

const DEFAULT_DURATION = 5000;

export default function StoryViewer({
  stories,
  startIndex = 0,
  onClose,
  ownerUserId,
  ownerUsername,
  ownerProfileImage,
}) {
  const { t, lang, dir, count } = useI18n();
  const [currentIdx, setCurrentIdx] = useState(startIndex);
  const [progress, setProgress] = useState(0);
  const [showViewers, setShowViewers] = useState(false);
  const progressRef = useRef(0);
  const durationRef = useRef(DEFAULT_DURATION);
  const videoRef = useRef(null);

  const currentStory = stories[currentIdx];
  const { user } = useUser();
  const { mutate: deleteStory } = useDeleteStory();
  const { mutate: viewStory } = useViewStory();
  const isOwner = Number(user?.id) === Number(ownerUserId);

  const { data: viewsData, isLoading: viewsLoading } = useGetStoryViews(
    currentStory?.id,
    isOwner,
  );

  const goTo = useCallback((index) => {
    progressRef.current = 0;
    durationRef.current = DEFAULT_DURATION;
    setProgress(0);
    setShowViewers(false);
    setCurrentIdx(index);
  }, []);

  const next = useCallback(() => {
    if (currentIdx < stories.length - 1) goTo(currentIdx + 1);
    else onClose();
  }, [currentIdx, stories.length, goTo, onClose]);

  const prev = useCallback(() => {
    if (videoRef.current) videoRef.current.currentTime = 0;
    goTo(Math.max(currentIdx - 1, 0));
  }, [currentIdx, goTo]);

  // Record the view
  const storyId = currentStory?.id;
  useEffect(() => {
    if (storyId && user && !isOwner) viewStory(storyId);
  }, [storyId, user, isOwner, viewStory]);

  // Timer: stops while the viewers list is open
  useEffect(() => {
    if (showViewers) {
      videoRef.current?.pause();
      return;
    }
    videoRef.current?.play().catch(() => {});

    let frame;
    let last = null;
    const tick = (ts) => {
      progressRef.current += ((ts - (last ?? ts)) / durationRef.current) * 100;
      last = ts;
      if (progressRef.current >= 100) {
        next();
        return;
      }
      setProgress(progressRef.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [currentIdx, showViewers, next]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [next, prev, onClose]);

  const handleDelete = () => {
    deleteStory(currentStory.id, {
      onError: () => toast.error(tr("The story wasn't deleted. Try again.")),
    });
    // The cache drops the story right away, so move off it now
    if (stories.length > 1) goTo(Math.min(currentIdx, stories.length - 2));
    else onClose();
  };

  if (!currentStory) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("{name}'s story", { name: ownerUsername })}
      dir="ltr"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative h-dvh w-full overflow-hidden bg-black sm:h-[min(720px,92dvh)] sm:w-auto sm:rounded-2xl sm:aspect-9/16">
        {currentStory.media_url ? (
          currentStory.media_type === "video" ? (
            <video
              key={currentStory.id}
              ref={videoRef}
              src={currentStory.media_url}
              autoPlay
              playsInline
              onLoadedMetadata={(e) => {
                const seconds = e.currentTarget.duration;
                if (Number.isFinite(seconds))
                  durationRef.current = seconds * 1000;
              }}
              className="h-full w-full object-contain"
            />
          ) : (
            <Image
              src={currentStory.media_url}
              alt={t("{name}'s story", { name: ownerUsername })}
              fill
              sizes="(max-width: 640px) 100vw, 405px"
              className="object-contain"
            />
          )
        ) : (
          <div
            className="flex h-full w-full items-center justify-center p-8"
            style={{
              background:
                currentStory.background_color ||
                "linear-gradient(160deg,#0a72cc,#0b2f5c)",
            }}
          >
            <p
              dir="auto"
              className="w-full text-center text-2xl leading-relaxed font-semibold break-words whitespace-pre-wrap text-white"
            >
              {currentStory.text_content}
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/70 to-transparent" />

        <button
          aria-label={t("Previous story")}
          className="absolute inset-y-0 left-0 z-10 w-1/3"
          onClick={prev}
        />
        <button
          aria-label={t("Next story")}
          className="absolute inset-y-0 right-0 z-10 w-2/3"
          onClick={next}
        />

        <div className="absolute inset-x-3 top-3 z-20 flex gap-1">
          {stories.map((story, i) => (
            <div
              key={story.id}
              className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <div
                className="h-full bg-white"
                style={{
                  width: `${i < currentIdx ? 100 : i === currentIdx ? progress : 0}%`,
                }}
              />
            </div>
          ))}
        </div>

        <div
          dir={textDir(currentStory.text_content, ownerUsername)}
          className="absolute inset-x-3 top-7 z-20 flex items-center gap-2.5 text-white"
        >
          <Avatar src={ownerProfileImage} name={ownerUsername} size={36} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              <bdi>{ownerUsername}</bdi>
            </p>
            <p className="text-xs text-white/75">
              <bdi>{timeAgo(currentStory.created_at, lang)}</bdi>
            </p>
          </div>
          <div className="ms-auto flex">
            {isOwner && (
              <button
                onClick={handleDelete}
                aria-label={t("Delete story")}
                title={t("Delete story")}
                className="flex size-10 items-center justify-center rounded-full hover:bg-white/15"
              >
                <Trash2 size={19} />
              </button>
            )}
            <button
              onClick={onClose}
              aria-label={t("Close")}
              className="flex size-10 items-center justify-center rounded-full hover:bg-white/15"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {isOwner && !showViewers && (
          <button
            dir={dir}
            onClick={() => setShowViewers(true)}
            className="absolute bottom-5 left-4 z-20 flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-sm font-medium text-white hover:bg-black/75"
          >
            <Eye size={17} />
            {count(Number(viewsData?.count ?? 0), "view")}
          </button>
        )}

        {isOwner && showViewers && (
          <div
            dir={dir}
            className="custom-scroll absolute inset-x-0 bottom-0 z-30 max-h-[60%] overflow-y-auto rounded-t-2xl bg-surface p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">
                {count(Number(viewsData?.count ?? 0), "view")}
              </h3>
              <button
                onClick={() => setShowViewers(false)}
                aria-label={t("Close viewers")}
                className="icon-btn"
              >
                <ChevronDown size={20} />
              </button>
            </div>

            {viewsLoading ? (
              <div className="skeleton h-10 rounded-xl" />
            ) : !viewsData?.views?.length ? (
              <p className="py-4 text-center text-sm text-mute">
                {t("No one has seen this yet")}
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {viewsData.views.map((v) => (
                  <li key={v.id} className="flex items-center gap-3">
                    <Avatar src={v.profile_image} name={v.username} size={34} />
                    <span dir="auto" className="flex-1 truncate text-sm">
                      {v.username}
                    </span>
                    <span className="text-xs text-faint">
                      {timeAgo(v.viewed_at, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
