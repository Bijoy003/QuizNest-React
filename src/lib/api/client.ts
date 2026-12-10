const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export class ApiError extends Error {
    public readonly status: number;
    public readonly code?: string;

    constructor(message: string, status: number, code?: string) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.code = code;
    }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    let response: Response;

    try {
        response = await fetch(`${BASE_URL}${path}`, {
            ...init,
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...init.headers,
            },
        });
    } catch {
        throw new ApiError(
            "Cannot reach the server. Check that the API is running and try again.",
            0,
            "NETWORK_ERROR",
        );
    }

    if (response.status === 204) {
        return undefined as T;
    }

    if (response.status === 401 && !isExempt(path)) {
        onUnauthorized?.(path);
    }

    const body = (await response.json().catch(() => null)) as
        | { error?: { code?: string; message?: string } }
        | null;

    if (!response.ok) {
        throw new ApiError(
            body?.error?.message ?? "Something went wrong. Please try again.",
            response.status,
            body?.error?.code,
        );
    }

    return body as T;
}

export const api = {
    get: <T>(path: string) => request<T>(path),
    post: <T>(path: string, body?: unknown) =>
        request<T>(path, {
            method: "POST",
            ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        }),
    patch: <T>(path: string, body?: unknown) =>
        request<T>(path, {
            method: "PATCH",
            ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        }),
    delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};

export type UnauthorizedHandler = (path: string) => void;
let onUnauthorized: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
    onUnauthorized = handler;
}

const UNAUTHORIZED_EXEMPT = ["/auth/login", "/auth/register", "/auth/me", "/auth/logout"];

function isExempt(path: string): boolean {
    return UNAUTHORIZED_EXEMPT.some((p) => path === p || path.startsWith(`${p}/`));
}
