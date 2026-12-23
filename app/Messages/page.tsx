"use client";

import { useI18n } from "@/context/LangContext";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Clock,
  MessagesSquare,
  Search,
  SendHorizontal,
} from "lucide-react";

import Avatar from "@/component/items/Avatar";
import EmptyState from "@/component/items/EmptyState";
import { useConversations, useMessages, useSendMessage } from "@/Query/useChat";
import { useChatSocket } from "@/Query/useChatSocket";
import { useUser } from "@/context/UserContext";
import { clockTime, timeAgo } from "@/lib/time";

// useSendMessage marks a message that is still being sent with this sender id
const PENDING_SENDER_ID = -1;

const MessageStatus = ({
  isRead,
  isPending,
}: {
  isRead: boolean;
  isPending: boolean;
}) => {
  const { t } = useI18n();
  if (isPending) return <Clock size={12} aria-label={t("Sending")} />;
  if (isRead)
    return <CheckCheck size={13} className="text-sky" aria-label={t("Read")} />;
  return <Check size={13} aria-label={t("Sent")} />;
};

export default function MessagesPage() {
  const searchParams = useSearchParams();
  const { t, lang } = useI18n();
  const [activeConvId, setActiveConvId] = useState<number | null>(
    searchParams.get("conv") ? Number(searchParams.get("conv")) : null,
  );
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [mobileShowChat, setMobileShowChat] = useState<boolean>(
    !!searchParams.get("conv"),
  );
  const bottomRef = useRef<HTMLDivElement>(null);
  const { user } = useUser();

  const currentUserId = user?.id ? Number(user.id) : null;

  const { data: conversations = [], isLoading: convLoading } =
    useConversations();
  const activeConv = conversations.find((c) => c.id === activeConvId);
  const { data: messages = [], isLoading: msgLoading } = useMessages(
    activeConvId ?? 0,
  );
  const { mutate: sendMessage, isPending: isSending } = useSendMessage(
    activeConvId ?? 0,
  );

  // ✅ Real-time socket
  useChatSocket(activeConvId ?? 0);

  // ✅ Scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !activeConvId) return;
    sendMessage(input, { onSuccess: () => setInput("") });
  };

  const handleSelectConv = (convId: number) => {
    setActiveConvId(convId);
    setMobileShowChat(true);
  };

  const handleBack = () => {
    setMobileShowChat(false);
    setActiveConvId(null);
  };

  const filteredConvs = conversations.filter((c) =>
    c.other_username?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex h-dvh bg-surface md:h-[calc(100dvh-6.4rem)] md:overflow-hidden md:rounded-xl md:border md:border-line">
      {/* Conversations */}
      <section
        aria-label={t("Conversations")}
        className={`w-full flex-col border-line md:w-[300px] md:border-e lg:w-[340px] ${
          mobileShowChat ? "hidden md:flex" : "flex"
        }`}
      >
        <div className="px-4 pt-4 pb-3">
          <div className="mb-3 flex items-center gap-1">
            <Link
              href="/"
              aria-label={t("Back to home")}
              className="icon-btn -ms-2 md:hidden"
            >
              <ArrowLeft size={21} className="rtl:rotate-180" />
            </Link>
            <h1 className="text-2xl font-semibold">{t("Messages")}</h1>
          </div>
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute top-1/2 start-3.5 -translate-y-1/2 text-faint"
            />
            <input
              dir="auto"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search conversations")}
              aria-label={t("Search conversations")}
              className="field bg-surface py-2 pe-3 ps-10 text-sm"
            />
          </div>
        </div>

        <div className="custom-scroll flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2 pb-4">
          {convLoading &&
            [...Array(6)].map((_, i) => (
              <div key={i} className="skeleton h-16 shrink-0 rounded-xl" />
            ))}
          {!convLoading && filteredConvs.length === 0 && (
            <EmptyState
              icon={MessagesSquare}
              title={search ? t("No matches") : t("No conversations yet")}
              hint={
                search ? undefined : t("Open someone's profile to message them.")
              }
            />
          )}

          {filteredConvs.map((conv) => {
            const unread = Number(conv.unread_count) > 0;
            return (
              <button
                key={conv.id}
                onClick={() => handleSelectConv(conv.id)}
                aria-current={activeConvId === conv.id}
                className={`flex shrink-0 items-center gap-3 rounded-xl p-2.5 text-start transition-colors focus-visible:-outline-offset-2 ${
                  activeConvId === conv.id ? "bg-brand/12" : "hover:bg-raised"
                }`}
              >
                <Avatar
                  src={conv.other_profile_image}
                  name={conv.other_username}
                  size={48}
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <bdi className="truncate text-[15px] font-semibold">
                      {conv.other_username}
                    </bdi>
                    {conv.last_message_at && (
                      <span className="shrink-0 text-xs text-faint">
                        {timeAgo(conv.last_message_at, lang)}
                      </span>
                    )}
                  </span>
                  <span className="flex items-center justify-between gap-2">
                    <bdi
                      className={`truncate text-sm ${unread ? "font-medium text-ink" : "text-mute"}`}
                    >
                      {conv.last_message ?? t("No messages yet")}
                    </bdi>
                    {unread && (
                      <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-coral px-1.5 text-[11px] font-bold text-white tabular-nums">
                        {conv.unread_count}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Chat */}
      <section
        aria-label={t("Chat")}
        className={`min-w-0 flex-1 flex-col ${
          mobileShowChat ? "flex" : "hidden md:flex"
        }`}
      >
        {!activeConvId ? (
          <div className="flex flex-1 items-center justify-center">
            <EmptyState
              icon={MessagesSquare}
              title="Pick a conversation"
              hint="Choose someone from the list to read and reply."
            />
          </div>
        ) : (
          <>
            <header className="flex h-17 shrink-0 items-center gap-2 border-b border-line px-3 md:px-5">
              <button
                onClick={handleBack}
                aria-label={t("Back to conversations")}
                className="icon-btn md:hidden"
              >
                <ArrowLeft size={21} className="rtl:rotate-180" />
              </button>
              {activeConv && (
                <Link
                  href={`/OuherProfile/${activeConv.other_user_id}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <Avatar
                    src={activeConv.other_profile_image}
                    name={activeConv.other_username}
                    size={40}
                  />
                  <h2 dir="auto" className="truncate font-semibold">
                    {activeConv.other_username}
                  </h2>
                </Link>
              )}
            </header>

            <div className="custom-scroll flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 md:px-6">
              {msgLoading && (
                <>
                  <div className="skeleton h-10 w-48 shrink-0 rounded-2xl" />
                  <div className="skeleton h-10 w-56 shrink-0 self-end rounded-2xl" />
                </>
              )}
              {!msgLoading && messages.length === 0 && (
                <p className="m-auto text-sm text-mute">
                  {t("No messages yet. Say hello.")}
                </p>
              )}

              {messages.map((msg) => {
                const isPending = msg.sender_id === PENDING_SENDER_ID;
                const isOwn = isPending || msg.sender_id === currentUserId;
                return (
                  <div
                    key={msg.id}
                    className={`flex max-w-[80%] flex-col md:max-w-[65%] ${
                      isOwn ? "items-end self-end" : "items-start self-start"
                    }`}
                  >
                    <p
                      dir="auto"
                      className={`max-w-full rounded-2xl px-4 py-2 text-[15px] leading-relaxed break-words whitespace-pre-wrap ${
                        isOwn
                          ? "rounded-ee-md bg-brand text-white"
                          : "rounded-es-md bg-raised"
                      }`}
                    >
                      {msg.content}
                    </p>
                    <span className="mt-1 flex items-center gap-1 text-[11px] text-faint">
                      {clockTime(msg.created_at, lang)}
                      {isOwn && (
                        <MessageStatus
                          isRead={msg.is_read}
                          isPending={isPending}
                        />
                      )}
                    </span>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex shrink-0 gap-2 border-t border-line p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-5"
            >
              <input
                dir="auto"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("Write a message")}
                aria-label={t("Write a message")}
                className="field min-w-0 flex-1 bg-surface"
              />
              <button
                type="submit"
                disabled={!input.trim() || isSending}
                aria-label={t("Send message")}
                className="btn btn-primary w-12 px-0"
              >
                <SendHorizontal size={19} className="rtl:-scale-x-100" />
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
