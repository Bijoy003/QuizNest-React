import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/client";

/**
 * Shared query client so auth changes can drop cached data belonging to the
 * previous user. See `useAuthStore.setUser` / `useAuthStore.logout`.
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: (failureCount, error) => {
                // 4xx responses will not succeed on retry; only retry once for
                // network/server failures.
                if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
                    return false;
                }

                return failureCount < 1;
            },
        },
        mutations: {
            retry: 0,
        },
    },
});
