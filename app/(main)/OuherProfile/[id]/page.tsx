"use client";

import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Images, MessageSquare, UserX } from "lucide-react";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import EmptyState from "@/component/items/EmptyState";
import FollowButton from "@/component/items/FollowButton";
import PostTile from "@/component/items/PostTile";
import ProfileHeader, {
  PostGridSkeleton,
  ProfileSkeleton,
} from "@/component/items/ProfileHeader";
import { useUser } from "@/context/UserContext";
import { useGetFollowStats } from "@/Query/useFollow";
import { useGetOrCreateConversation } from "@/Query/useChat";
import { useGetCurrentUser, useGetUserPosts } from "@/Query/useGetUserByid";

export default function UserProfilePage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const userId = Number(id) || 0;
  const { user } = useUser();
  const isMe = Number(user?.id) === userId;

  const { data: profile, isLoading } = useGetCurrentUser(id);
  const { data: posts = [], isLoading: postsLoading } = useGetUserPosts(id);
  const { data: followStats } = useGetFollowStats(userId);
  const { mutate: getOrCreateConv, isPending: isOpeningChat } =
    useGetOrCreateConversation();

  const handleSendMessage = () => {
    getOrCreateConv(userId, {
      onSuccess: (conv) => router.push(`/Messages?conv=${conv.id}`),
      onError: () => toast.error(tr("The chat didn't open. Try again.")),
    });
  };

  if (isLoading) return <ProfileSkeleton />;

  if (!profile) {
    return (
      <div className="card">
        <EmptyState
          icon={UserX}
          title="This profile isn't available"
          hint="The account may have been removed, or the link is wrong."
        />
      </div>
    );
  }

  return (
    <>
      <ProfileHeader
        userId={userId}
        profile={profile}
        posts={posts.length}
        followers={followStats?.followers ?? 0}
        following={followStats?.following ?? 0}
      >
        {isMe ? (
          <Link href="/ProfilePage" className="btn btn-quiet">
            {t("Your profile")}
          </Link>
        ) : (
          <>
            <button
              onClick={handleSendMessage}
              disabled={isOpeningChat}
              className="btn btn-quiet"
            >
              <MessageSquare size={16} />
              {t("Message")}
            </button>
            <FollowButton userId={userId} />
          </>
        )}
      </ProfileHeader>

      <h2 className="mb-3 font-semibold">{t("Posts")}</h2>
      {postsLoading ? (
        <PostGridSkeleton />
      ) : posts.length === 0 ? (
        <EmptyState icon={Images} title="No posts yet" />
      ) : (
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/posts/${post.id}`}
              className="relative aspect-square overflow-hidden rounded-xl border border-line bg-raised transition-opacity hover:opacity-85"
            >
              <PostTile post={post} />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
