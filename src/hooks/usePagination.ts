import { useMemo, useState } from "react";

export function usePagination<T>(items: T[], pageSize = 9, resetKey?: unknown) {
    const [state, setState] = useState<{ key: unknown; page: number }>({ key: resetKey, page: 1 });

    // A changed reset key (filter/search) starts the list back at page 1 without
    // an effect: the stored page only applies while its key is still current.
    const page = state.key === resetKey ? state.page : 1;
    const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
    const currentPage = Math.min(page, pageCount);

    const pageItems = useMemo(
        () => items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        [items, currentPage, pageSize],
    );

    const setPage = (nextPage: number) => setState({ key: resetKey, page: nextPage });

    return { page: currentPage, pageCount, pageItems, setPage };
}
