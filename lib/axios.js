import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";
import { tr } from "./i18n";

// A dropped connection otherwise hangs for about 20 seconds before it can be
// retried (React Query retries failed reads). Uploads have no limit.
const TIMEOUT = 12_000;

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
  withCredentials: true,
});

// Used while signed out: no token is needed, and a 401 means wrong details
// rather than an expired session
const PUBLIC_ROUTES = [
  "/api/login",
  "/api/register",
  "/api/refresh",
  "/api/forget-password",
  "/api/verify-otp",
  "/api/reset-password",
];
const isPublic = (config) =>
  PUBLIC_ROUTES.some((route) => config?.url?.includes(route));

class SessionExpired extends Error {}

const requestNewToken = async () => {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) throw new SessionExpired("No refresh token");

  try {
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/api/refresh`,
      { refreshToken },
      { timeout: TIMEOUT },
    );
    Cookies.set("accessToken", res.data.accessToken, {
      expires: 1 / 96,
      secure: false,
      sameSite: "lax",
      path: "/",
    });
    return res.data.accessToken;
  } catch (error) {
    // Only the server saying no ends the session. A lost connection or a
    // server error must not sign anyone out.
    if ([400, 401, 403].includes(error.response?.status)) {
      throw new SessionExpired("Refresh token rejected");
    }
    throw error;
  }
};

let pendingRefresh = null;

/** Requests that need a new token at the same time share one refresh. */
export const refreshAccessToken = () => {
  pendingRefresh ??= requestNewToken().finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
};

export const clearSession = () => {
  Cookies.remove("accessToken");
  Cookies.remove("isLoggedIn");
  localStorage.removeItem("refreshToken");
};

const endSessionIfExpired = (error) => {
  if (error instanceof SessionExpired) {
    clearSession();
    window.location.href = "/sign-in";
  }
};

api.interceptors.request.use(async (config) => {
  if (typeof window === "undefined") return config;

  if (!config.timeout && (config.method === "get" || isPublic(config))) {
    config.timeout = TIMEOUT;
  }
  if (isPublic(config)) return config;

  let token = Cookies.get("accessToken");
  if (!token) {
    try {
      token = await refreshAccessToken();
    } catch (error) {
      endSessionIfExpired(error);
      throw error;
    }
  }

  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;

    if (response?.status === 401 && !isPublic(config) && !config.retried) {
      try {
        await refreshAccessToken();
      } catch (refreshError) {
        endSessionIfExpired(refreshError);
        return Promise.reject(error);
      }
      // The request interceptor adds the new token
      return api({ ...config, retried: true });
    }

    if (response?.status === 429) {
      toast.error(tr("Too many requests. Try again in a moment."));
    }

    return Promise.reject(error);
  },
);

export default api;
