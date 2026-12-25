"use client";

import { useI18n } from "@/context/LangContext";
import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Heart,
  MessageCircle,
  MessageSquare,
  UserPlus,
  X,
} from "lucide-react";
import Avatar from "@/component/items/Avatar";
import EmptyState from "@/component/items/EmptyState";
import FollowButton from "@/component/items/FollowButton";
import PageHeader from "@/component/items/PageHeader";
import Tabs from "@/component/items/Tabs";
import { timeAgo } from "@/lib/time";
import {
  useNotifications,
  useMarkAllAsRead,
  useDeleteNotification,
  type AppNotification,
} from "@/Query/useNotifications";

type TabKey = "all" | AppNotification["type"];

const tabs: { key: TabKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "like", label: "Likes" },
  { key: "comment", label: "Comments" },
  { key: "follow", label: "Follows" },
  { key: "message", label: "Messages" },
];

const kinds = {
  like: { text: "liked your post", icon: Heart, tint: "bg-coral" },
  comment: {
    text: "commented on your post",
    icon: MessageCircle,
    tint: "bg-sky",
  },
  follow: { text: "started following you", icon: UserPlus, tint: "bg-mint" },
  message: { text: "sent you a message", icon: MessageSquare, tint: "bg-sky" },
};

const linkFor = (n: AppNotification) => {
  if (n.type === "message") return "/Messages";
  if (n.type !== "follow" && n.post_id) return `/posts/${n.post_id}`;
  return `/OuherProfile/${n.sender_id}`;
};

export default function NotificationsPage() {
  const { t, lang } = useI18n();
  const [tab, setTab] = useState<TabKey>("all");
  const { data, isLoading } = useNotifications();
  const { mutate: markAllAsRead } = useMarkAllAsRead();
  const { mutate: removeNotification } = useDeleteNotification();

  const notifications = data?.notifications ?? [];
  const filtered =
    tab === "all" ? notifications : notifications.filter((n) => n.type === tab);

  return (
    <>
      <PageHeader title="Notifications">
        {(data?.unread ?? 0) > 0 && (
          <button onClick={() => markAllAsRead()} className="btn btn-quiet">
            {t("Mark all as read")}
          </button>
        )}
      </PageHeader>
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton h-18 rounded-2xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Bell}
            title="Nothing here yet"
            hint="Likes, comments and new followers will show up here."
          />
        </div>
      ) : (
        <ul className="card divide-y divide-line overflow-hidden">
          {filtered.map((notif) => {
            const kind = kinds[notif.type];
            if (!kind) return null;
            const Icon = kind.icon;
            return (
              <li
                key={notif.id}
                className={`flex items-center gap-2 pe-2 transition-colors hover:bg-raised sm:pe-3 ${
                  notif.is_read ? "" : "bg-brand/12"
                }`}
              >
                <Link
                  href={linkFor(notif)}
                  className="flex min-w-0 flex-1 items-center gap-3 py-3 ps-3 focus-visible:-outline-offset-2 sm:ps-4"
                >
                  <span className="relative shrink-0">
                    <Avatar
                      src={notif.sender_image}
                      name={notif.sender_name}
                      size={46}
                    />
                    <span
                      className={`absolute -end-1 -bottom-1 flex size-5.5 items-center justify-center rounded-full border-2 border-surface text-white ${kind.tint}`}
                    >
                      <Icon size={11} strokeWidth={2.75} />
                    </span>
                  </span>
                  <span className="min-w-0 text-[15px]">
                    <bdi className="font-semibold">
                      {notif.sender_name ?? t("Someone")}
                    </bdi>{" "}
                    {t(kind.text)}
                    <span className="block text-xs text-mute">
                      {timeAgo(notif.created_at, lang)}
                      {!notif.is_read && (
                        <span className="font-semibold text-sky"> · {t("New")}</span>
                      )}
                    </span>
                  </span>
                </Link>

                {notif.type === "follow" && (
                  <FollowButton
                    userId={Number(notif.sender_id)}
                    isFollowing={notif.is_following}
                    className="min-h-8 px-3 text-xs"
                  />
                )}
                <button
                  onClick={() => removeNotification(notif.id)}
                  aria-label={t("Delete notification")}
                  title={t("Delete notification")}
                  className="icon-btn"
                >
                  <X size={17} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
