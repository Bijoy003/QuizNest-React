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
