import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
      defaultOptions: {
            // "always" makes requests fail when offline, so the user sees a message instead of endless loading.
            queries: { retry: 1, networkMode: "always" },
            mutations: { networkMode: "always" },
      },
});
