import { NOTIFICATION_TYPES } from "@/constants";
import { STORAGE_KEYS, STORAGE_VALUES } from "@/constants";

export function getNotificationEventKey(sessionId: string, eventType: string, userId: string): string {
    return STORAGE_KEYS.notificationEvent(sessionId, eventType, userId);
}

export function hasNotificationEvent(key: string): boolean {
    return localStorage.getItem(key) === STORAGE_VALUES.TRUE;
}

export function markNotificationEvent(key: string): void {
    localStorage.setItem(key, STORAGE_VALUES.TRUE);
}

export function getSessionTimeRemaining(scheduledAt: string): number {
    return new Date(scheduledAt).getTime() - Date.now();
}

const ISO_INSTANT = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/;

const SESSION_TIME_TYPES = new Set<string>([
    NOTIFICATION_TYPES.SESSION_SCHEDULED,
    "SESSION_CANCELLED",
]);

export function formatNotificationMessage(type: string, message: string): string {
    if (!SESSION_TIME_TYPES.has(type)) return message;

    return message.replace(ISO_INSTANT, (iso) =>
        new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }),
    );
}
