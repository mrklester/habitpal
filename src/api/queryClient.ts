import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./ApiError";

export const queryClient = new QueryClient({
      defaultOptions: {
            // "always" makes requests fail when offline, so the user sees a message instead of endless loading.
            queries: {
                  // Retries once, unless the login has expired.
                  retry: (failureCount, error) => failureCount < 1 && !(error instanceof ApiError && error.status === 401),
                  networkMode: "always",
            },
            mutations: { networkMode: "always" },
      },
});
