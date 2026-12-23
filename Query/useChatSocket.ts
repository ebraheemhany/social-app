import { useEffect } from "react";
import socket from "@/lib/socket";
import { useQueryClient } from "@tanstack/react-query";
import {
  messagesKey,
  CONVERSATIONS_KEY,
  PENDING_SENDER_ID,
} from "@/Query/useChat";
import { Message } from "@/Query/useChat";

export const useChatSocket = (conversationId: number) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!conversationId) return;

    const joinAndListen = () => {
      socket.emit("join_conversation", conversationId);
    };

    // ✅ لو connected خش على طول، لو لا استنى الـ connect
    if (socket.connected) {
      joinAndListen();
    } else {
      socket.on("connect", joinAndListen);
    }

    const handleNewMessage = async (message: Message) => {
      queryClient.setQueryData<Message[]>(messagesKey(conversationId), (old = []) => {
        // A refetch may have brought it already
        if (old.some((m) => m.id === message.id)) return old;
        // The server echoes my own message: it replaces the copy shown while sending
        const pending = old.findIndex(
          (m) =>
            m.sender_id === PENDING_SENDER_ID && m.content === message.content,
        );
        return pending === -1
          ? [...old, message]
          : old.map((m, i) => (i === pending ? message : m));
      });
      // Loading the messages is what marks them as read on the server
      if (document.visibilityState === "visible") {
        await queryClient.invalidateQueries({
          queryKey: messagesKey(conversationId),
        });
      }
      queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
    };

    socket.on("new_message", handleNewMessage);

    return () => {
      socket.off("connect", joinAndListen);
      socket.off("new_message", handleNewMessage);
    };
  }, [conversationId, queryClient]);
};
