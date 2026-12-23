import { useEffect } from "react";
import { useUser } from "@/context/UserContext";
import { useGetCurrentUser } from "./useGetUserByid";
import { getUserFromToken } from "@/lib/getUserFromToken";
import { refreshAccessToken } from "@/lib/axios";

const REFRESH_INTERVAL = 14 * 60 * 1000; // 14 دقيقة

export const useInitializeUser = () => {
  const { setUser } = useUser();
  const tokenUser = getUserFromToken();
  const { data: user, isLoading } = useGetCurrentUser(tokenUser?.userId ?? "");

  useEffect(() => {
    if (user && !isLoading) {
      setUser(user);
    }
  }, [user, isLoading, setUser]);

  // ✅ Auto refresh accessToken كل 14 دقيقة
  useEffect(() => {
    const refresh = () => {
      if (!localStorage.getItem("refreshToken")) return;
      // If this fails, the next request refreshes the token itself
      refreshAccessToken().catch(() => {});
    };

    const interval = setInterval(refresh, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return { isLoading };
};
