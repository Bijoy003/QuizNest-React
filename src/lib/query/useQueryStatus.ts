import type { UseQueryResult } from "@tanstack/react-query";

type QueryLike = Pick<UseQueryResult<unknown, Error>, "isLoading" | "isError" | "error" | "refetch">;

export function useQueryStatus(...queries: QueryLike[]) {
    const failed = queries.find((query) => query.isError);

    return {
        isLoading: queries.some((query) => query.isLoading),
        error: failed?.error ?? null,
        retry: () => {
            for (const query of queries) void query.refetch();
        },
    };
}