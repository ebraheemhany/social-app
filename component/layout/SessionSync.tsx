"use client";

import { useEffect } from "react";
import { useUser } from "@/context/UserContext";
import { useNotifications } from "@/Query/useNotifications";
import { useConversations } from "@/Query/useChat";
import { useGetCurrentUser } from "@/Query/useGetUserByid";
import { getUserFromToken } from "@/lib/getUserFromToken";

/** Keeps the signed-in user and unread badges in context on every page. */
export default function SessionSync() {
  const { setUser, setNotificationCount, setMessageCount } = useUser();
  const { data: notifications } = useNotifications();
  const { data: conversations } = useConversations();

  // The access token may only appear after the requests above refresh it, so it
  // is read again on each render rather than once on load.
  const { data: user } = useGetCurrentUser(getUserFromToken()?.userId ?? "");

  const unreadNotifications = notifications?.unread ?? 0;
  const unreadMessages = (conversations ?? []).reduce(
    (sum, conv) => sum + Number(conv.unread_count ?? 0),
    0,
  );

  useEffect(() => {
    if (user) setUser(user);
  }, [user, setUser]);

  useEffect(() => {
    setNotificationCount(unreadNotifications);
  }, [unreadNotifications, setNotificationCount]);

  useEffect(() => {
    setMessageCount(unreadMessages);
  }, [unreadMessages, setMessageCount]);

  return null;
}
