"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import Link from "next/link";
import { Bookmark, BookmarkX, Images, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import { EditPage } from "@/component/items/EditPage";
import { EditPostModal } from "@/component/items/EditPostModal";
import EmptyState from "@/component/items/EmptyState";
import Modal from "@/component/items/Modal";
import PostTile from "@/component/items/PostTile";
import ProfileHeader, {
  PostGridSkeleton,
  ProfileSkeleton,
} from "@/component/items/ProfileHeader";
import Tabs from "@/component/items/Tabs";
import { useUser } from "@/context/UserContext";
import { useDeletePostByID } from "@/Query/useDeletePostByID";
import { useGetFollowStats } from "@/Query/useFollow";
import { useGetUserPosts } from "@/Query/useGetUserByid";
import { useGetSavedPosts, useToggleSavePost } from "@/Query/useSavedPosts";

type Post = {
  id: string;
  user_id: string;
  content: string | null;
  media_url: string | null;
  media_type: string | null;
  created_at: string;
};

const tabs = [
  { key: "posts" as const, label: "Posts" },
  { key: "saved" as const, label: "Saved" },
];

const tileAction =
  "flex size-8 items-center justify-center rounded-lg bg-black/70 text-white transition-colors hover:bg-black";

const Tile = ({
  post,
  children,
}: {
  post: { id: string | number } & Pick<
    Post,
    "content" | "media_url" | "media_type"
  >;
  children: React.ReactNode;
}) => {
  const { t } = useI18n();
  return (
  <div className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-raised">
    <Link
      href={`/posts/${post.id}`}
      aria-label={post.content || t("Open post")}
      className="absolute inset-0 transition-opacity hover:opacity-85"
    >
      <PostTile post={post} />
    </Link>
    <div className="absolute top-1.5 end-1.5 flex gap-1 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
      {children}
    </div>
  </div>
  );
};

export default function ProfilePage() {
  const { t } = useI18n();
  const [showEdit, setShowEdit] = useState(false);
  const [activeTab, setActiveTab] = useState<"posts" | "saved">("posts");
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const { user } = useUser();
  const { mutate: deletePost, isPending } = useDeletePostByID();
  const {
    data: savedPosts = [],
    isLoading: savedLoading,
    isError: savedError,
  } = useGetSavedPosts();
  const { mutate: toggleSave } = useToggleSavePost();
  const { data: userPosts = [], isLoading: postsLoading } = useGetUserPosts(
    user?.id ?? "",
  );
  const { data: followStats } = useGetFollowStats(Number(user?.id) || 0);

  const handleDelete = () => {
    if (!postToDelete) return;
    deletePost(postToDelete, {
      onSuccess: () => toast.success(tr("Post deleted")),
      onError: () => toast.error(tr("The post wasn't deleted. Try again.")),
      onSettled: () => setPostToDelete(null),
    });
  };

  if (!user) return <ProfileSkeleton />;

  return (
    <div data-wide>
      <ProfileHeader
        userId={Number(user.id)}
        profile={user}
        posts={userPosts.length}
        followers={followStats?.followers ?? 0}
        following={followStats?.following ?? 0}
      >
        <button onClick={() => setShowEdit(true)} className="btn btn-quiet">
          <Pencil size={15} />
          {t("Edit profile")}
        </button>
      </ProfileHeader>

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {activeTab === "posts" &&
        (postsLoading ? (
          <PostGridSkeleton />
        ) : userPosts.length === 0 ? (
          <EmptyState
            icon={Images}
            title="You haven't posted yet"
            hint="Your photos, videos and thoughts will show up here."
          >
            <Link href="/" className="btn btn-primary">
              {t("Write a post")}
            </Link>
          </EmptyState>
        ) : (
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2">
            {userPosts.map((post: Post) => (
              <Tile key={post.id} post={post}>
                <button
                  onClick={() => setEditingPost(post)}
                  aria-label={t("Edit post")}
                  title={t("Edit post")}
                  className={tileAction}
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => setPostToDelete(post.id)}
                  aria-label={t("Delete post")}
                  title={t("Delete post")}
                  className={tileAction}
                >
                  <Trash2 size={15} />
                </button>
              </Tile>
            ))}
          </div>
        ))}

      {activeTab === "saved" &&
        (savedLoading ? (
          <PostGridSkeleton />
        ) : savedError ? (
          <EmptyState
            icon={BookmarkX}
            title="Saved posts didn't load"
            hint="Something went wrong on our side. Try again in a little while."
          />
        ) : savedPosts.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title="Nothing saved yet"
            hint="Tap the bookmark on any post to keep it here."
          />
        ) : (
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2">
            {savedPosts.map((post) => (
              <Tile key={post.id} post={post}>
                <button
                  onClick={() =>
                    toggleSave(post.id, {
                      onSuccess: () => toast.success(tr("Removed from saved")),
                    })
                  }
                  aria-label={t("Remove from saved")}
                  title={t("Remove from saved")}
                  className={tileAction}
                >
                  <BookmarkX size={15} />
                </button>
              </Tile>
            ))}
          </div>
        ))}

      {postToDelete && (
        <Modal
          title="Delete post?"
          onClose={() => setPostToDelete(null)}
          className="max-w-sm"
        >
          <p className="text-mute">
            {t("The post, its likes and its comments will be gone for good.")}
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button
              onClick={() => setPostToDelete(null)}
              className="btn btn-quiet"
            >
              {t("Cancel")}
            </button>
            <button
              disabled={isPending}
              onClick={handleDelete}
              className="btn btn-danger"
            >
              {isPending ? t("Deleting...") : t("Delete post")}
            </button>
          </div>
        </Modal>
      )}

      {editingPost && (
        <EditPostModal
          post={editingPost}
          onClose={() => setEditingPost(null)}
        />
      )}

      {showEdit && <EditPage state={setShowEdit} />}
    </div>
  );
}
