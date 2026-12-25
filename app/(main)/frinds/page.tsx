"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MessageSquare, Users } from "lucide-react";
import { toast } from "sonner";
import { tr } from "@/lib/i18n";
import Avatar from "@/component/items/Avatar";
import EmptyState from "@/component/items/EmptyState";
import FollowButton from "@/component/items/FollowButton";
import PageHeader from "@/component/items/PageHeader";
import Tabs from "@/component/items/Tabs";
import { useGetFriends } from "@/Query/useGetFriends";
import { useGetSuggestedUsers } from "@/Query/useUsers";
import { useGetOrCreateConversation } from "@/Query/useChat";

const tabs = [
  { key: "friends" as const, label: "Your friends" },
  { key: "suggestions" as const, label: "Suggestions" },
];

type Person = {
  id: number;
  username: string;
  profile_image: string | null;
  bio: string | null;
  is_following?: boolean;
};

const PersonRow = ({
  person,
  children,
}: {
  person: Person;
  children: React.ReactNode;
}) => (
  <li className="flex items-center gap-3 p-3 sm:px-4">
    <Link
      href={`/OuherProfile/${person.id}`}
      className="flex min-w-0 flex-1 items-center gap-3"
    >
      <Avatar src={person.profile_image} name={person.username} size={50} />
      <span className="min-w-0">
        <span dir="auto" className="block truncate text-start font-semibold">
          {person.username}
        </span>
        {person.bio && (
          <span dir="auto" className="block truncate text-start text-sm text-mute">
            {person.bio}
          </span>
        )}
      </span>
    </Link>
    {children}
  </li>
);

export default function FriendsPage() {
  const { t } = useI18n();
  const [tab, setTab] = useState<"friends" | "suggestions">("friends");
  const router = useRouter();

  const { data: friends = [], isLoading: friendsLoading } = useGetFriends();
  const { data: suggested = [], isLoading: suggestedLoading } =
    useGetSuggestedUsers();
  const { mutate: getOrCreateConv, isPending } = useGetOrCreateConversation();

  const handleMessage = (friendId: number) => {
    getOrCreateConv(friendId, {
      onSuccess: (conv) => router.push(`/Messages?conv=${conv.id}`),
      onError: () => toast.error(tr("The chat didn't open. Try again.")),
    });
  };

  const people: Person[] = tab === "friends" ? friends : suggested;
  const isLoading = tab === "friends" ? friendsLoading : suggestedLoading;

  return (
    <>
      <PageHeader title="Friends" />
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-18 rounded-2xl" />
          ))}
        </div>
      ) : people.length === 0 ? (
        <div className="card">
          {tab === "friends" ? (
            <EmptyState
              icon={Users}
              title="No friends yet"
              hint="Find people you know and follow them."
            >
              <button
                onClick={() => setTab("suggestions")}
                className="btn btn-primary"
              >
                {t("See suggestions")}
              </button>
            </EmptyState>
          ) : (
            <EmptyState icon={Users} title="No suggestions right now" />
          )}
        </div>
      ) : (
        <ul className="card divide-y divide-line">
          {people.map((person) => (
            <PersonRow key={person.id} person={person}>
              {tab === "friends" ? (
                <button
                  onClick={() => handleMessage(person.id)}
                  disabled={isPending}
                  className="btn btn-quiet"
                >
                  <MessageSquare size={16} />
                  {t("Message")}
                </button>
              ) : (
                <FollowButton
                  userId={person.id}
                  isFollowing={person.is_following}
                />
              )}
            </PersonRow>
          ))}
        </ul>
      )}
    </>
  );
}
