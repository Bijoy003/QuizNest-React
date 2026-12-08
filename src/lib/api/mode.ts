export type DataSource = "mock" | "api";

const STORAGE_KEY = "quiznest.dataSource";

function isValidDataSource(value: string | null): value is DataSource {
    return value === "mock" || value === "api";
}

/**
 * Dev-only override, in priority order:
 *   1. `?dataSource=api` (or `mock`) in the current URL
 *   2. the `quiznest.dataSource` localStorage key
 *
 * Production builds always use `VITE_DATA_SOURCE`, so a crafted URL cannot
 * point a deployed app at an arbitrary backend.
 */
function runtimeOverride(): DataSource | null {
    if (!import.meta.env.DEV || typeof window === "undefined") return null;

    const fromUrl = new URLSearchParams(window.location.search).get("dataSource");

    if (isValidDataSource(fromUrl)) return fromUrl;

    const stored = window.localStorage.getItem(STORAGE_KEY);

    return isValidDataSource(stored) ? stored : null;
}

const envMode: DataSource = import.meta.env.VITE_DATA_SOURCE === "mock" ? "mock" : "api";

export const dataSource: DataSource = runtimeOverride() ?? envMode;

export const isMockMode = dataSource === "mock";
export const isApiMode = dataSource === "api";

/**
 * Switches the data source at runtime. Services read `isApiMode` when a call
 * is made, but components already mounted with the old mode keep their cached
 * data, so a reload is the only safe way to apply the change.
 */
export function setDataSource(mode: DataSource): void {
    window.localStorage.setItem(STORAGE_KEY, mode);
    window.location.reload();
}

/** Clears a runtime override, falling back to `VITE_DATA_SOURCE`. */
export function resetDataSource(): void {
    window.localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
}
