import { io } from "socket.io-client";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { refreshAccessToken } from "./axios";

const RETRY_DELAY = 5_000;

// Connected by the chat, once someone is signed in
const socket = io(process.env.NEXT_PUBLIC_BASE_API_URL!, {
  autoConnect: false,
  // Runs on every (re)connection, so an expired token is replaced first
  auth: (send) => {
    const token = Cookies.get("accessToken");
    if (token) return send({ token });
    refreshAccessToken().then(
      (fresh: string) => send({ token: fresh }),
      () => send({}),
    );
  },
});

// Socket.IO gives up after the server refuses a connection
socket.on("connect_error", () => {
  if (!socket.active && Cookies.get("isLoggedIn")) {
    setTimeout(() => socket.connect(), RETRY_DELAY);
  }
});

// The previous backend version learns who is connected from this event
socket.on("connect", () => {
  const token = Cookies.get("accessToken");
  if (token) {
    try {
      const decoded = jwtDecode<{ userId: number }>(token);
      socket.emit("register", decoded.userId);
    } catch {}
  }
});

export default socket;
