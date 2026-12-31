import { MutationCache, QueryClient } from "@tanstack/react-query";
import { ApiError } from "./ApiError";

export const queryClient: QueryClient = new QueryClient({
      // Anything saved can change what was done today, so every save reloads it.
      mutationCache: new MutationCache({
            onSuccess: () => {
                  void queryClient.invalidateQueries({ queryKey: ["today"] });
            },
      }),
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
