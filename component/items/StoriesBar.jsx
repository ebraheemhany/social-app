"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import { useGetStories, useCreateStory } from "@/Query/useStories";
import AddStoryModal from "./AddStoryModal";
import StoryViewer from "./StoryViewer";
import Avatar from "./Avatar";
import { useI18n } from "@/context/LangContext";
import { useUser } from "@/context/UserContext";

export default function StoriesBar() {
  const [viewed, setViewed] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(null);

  const { mutate: createStory, isPending: isAdding } = useCreateStory();
  const { data: groupedStories, isPending, error } = useGetStories();
  const { user } = useUser();
  const { t } = useI18n();

  const handleView = (index) => {
    setViewerIndex(index);
    if (groupedStories) {
      setViewed((prev) => ({ ...prev, [groupedStories[index].user_id]: true }));
    }
  };

  const handlePost = (formData) => {
    createStory(formData, {
      onSuccess: () => {
        setShowModal(false);
        toast.success(tr("Story shared"));
      },
      onError: () =>
        toast.error(tr("Your story wasn't shared. Try again.")),
    });
  };

  const item = "flex w-[74px] shrink-0 flex-col items-center gap-1.5";

  return (
    <>
      <section
        aria-label={t("Stories")}
        className="card no-scrollbar flex gap-2 overflow-x-auto p-3"
      >
        <button onClick={() => setShowModal(true)} className={item}>
          <span className="relative p-1">
            <Avatar src={user?.profile_image} name={user?.username} size={58} />
            <span className="absolute end-0 bottom-0 flex size-6 items-center justify-center rounded-full border-2 border-surface bg-brand text-white">
              <Plus size={14} strokeWidth={3} />
            </span>
          </span>
          <span className="w-full truncate text-xs font-semibold">
            {t("Add story")}
          </span>
        </button>

        {isPending &&
          [...Array(5)].map((_, i) => (
            <div key={i} className={item} aria-hidden="true">
              <div className="skeleton m-1 size-[58px] rounded-full" />
              <div className="skeleton h-3 w-12" />
            </div>
          ))}

        {error && (
          <p className="self-center px-3 text-sm text-mute">
            {t("Stories didn't load. Refresh to try again.")}
          </p>
        )}

        {groupedStories?.map((group, index) => {
          const allViewed =
            viewed[group.user_id] || group.stories.every((s) => s.is_viewed);
          const label = t("{name}'s story", { name: group.username });

          return (
            <button
              key={group.user_id}
              onClick={() => handleView(index)}
              aria-label={allViewed ? label : `${label}, ${t("new")}`}
              className={item}
            >
              <span
                className={`flex rounded-full border-[2.5px] p-[1.5px] ${
                  allViewed ? "border-line" : "border-brand"
                }`}
              >
                <Avatar
                  src={group.profile_image}
                  name={group.username}
                  size={58}
                />
              </span>
              <bdi
                className={`w-full truncate text-xs ${allViewed ? "text-mute" : "font-semibold"}`}
              >
                {group.username}
              </bdi>
            </button>
          );
        })}
      </section>

      {showModal && (
        <AddStoryModal
          onClose={() => setShowModal(false)}
          onPost={handlePost}
          isPosting={isAdding}
          profile={user}
        />
      )}

      {viewerIndex !== null &&
        groupedStories &&
        groupedStories[viewerIndex] && (
          <StoryViewer
            stories={groupedStories[viewerIndex].stories}
            ownerUserId={groupedStories[viewerIndex].user_id}
            ownerUsername={groupedStories[viewerIndex].username}
            ownerProfileImage={groupedStories[viewerIndex].profile_image}
            startIndex={0}
            onClose={() => setViewerIndex(null)}
          />
        )}
    </>
  );
}
