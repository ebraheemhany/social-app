"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry dropped connections and server errors; a 4xx answer won't change
      retry: (failures, error) => {
        const status = (error as { response?: { status?: number } }).response
          ?.status;
        return failures < 3 && !(status && status < 500);
      },
    },
  },
});

export const QueryProvider = ({ children }: { children: ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
