import { MESSAGES } from "@/constants";

const isBrowser = typeof window !== "undefined";

export const storage = {
    get<T>(key: string, fallback: T): T {
        if (!isBrowser) return fallback;

        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : (JSON.parse(value) as T);
        } catch {
            return fallback;
        }
    },

    set<T>(key: string, value: T): void {
        if (!isBrowser) return;

        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(MESSAGES.common.storageError(key), error);
        }
    },

    has(key: string): boolean {
        if (!isBrowser) return false;
        return localStorage.getItem(key) !== null;
    },

    remove(key: string): void {
        if (!isBrowser) return;

        localStorage.removeItem(key);
    },
};
