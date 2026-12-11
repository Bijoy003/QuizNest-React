import { MutationCache, QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/lib/api/client";
import { toast } from "@/components/helpers/toast";

/**
 * Shared query client so auth changes can drop cached data belonging to the
 * previous user. See `useAuthStore.setUser` / `useAuthStore.logout`.
 */
export const queryClient = new QueryClient({
    mutationCache: new MutationCache({
        onError: (error, _vars, _ctx, mutation) => {
            if (mutation.meta?.suppressErrorToast) return;
            if (error instanceof ApiError && error.status === 401) return; // H3 handler owns this
            toast(error instanceof Error ? error.message : "Something went wrong. Please try again.");
        },
    }),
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
