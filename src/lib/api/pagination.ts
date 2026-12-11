export interface PagedResult<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}

/** Client-side equivalent of the API's pagination for mock mode. */
export function paginateSlice<T>(items: T[], page: number, pageSize: number): PagedResult<T> {
    const total = items.length;
    const pageCount = Math.max(1, Math.ceil(total / pageSize));
    const currentPage = Math.min(page, pageCount);

    return {
        items: items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        total,
        page: currentPage,
        pageSize,
    };
}

export function pageQuery(
    page: number,
    pageSize: number,
    extras: Record<string, string | undefined> = {},
): string {
    const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });

    for (const [key, value] of Object.entries(extras)) {
        if (value) params.set(key, value);
    }

    return params.toString();
}