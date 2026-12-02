import { storage } from "@/lib/storage/storage";
import type { Notification, CreateNotificationRequest } from "../types/notification.types";
import { STORAGE_KEYS } from "@/constants";

const STORAGE_KEY = STORAGE_KEYS.notifications;

function getAll(): Notification[] {
    return storage.get<Notification[]>(STORAGE_KEY, []);
}

function getById(id: string): Notification | undefined {
    return getAll().find((notification) => notification.id === id);
}

function getByUser(userId: string): Notification[] {
    return getAll()
        .filter((notification) => notification.userId === userId)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function create(request: CreateNotificationRequest): Notification {
    const notifications = getAll();

    const notification: Notification = {
        ...request,
        id: crypto.randomUUID(),
        isRead: false,
        createdAt: new Date().toISOString(),
    };

    storage.set(STORAGE_KEY, [...notifications, notification]);

    return notification;
}

function markAsRead(id: string): Notification | undefined {
    const notifications = getAll();
    const notification = notifications.find((item) => item.id === id);

    if (!notification) return undefined;

    const updatedNotification = {
        ...notification,
        isRead: true,
        readAt: new Date().toISOString(),
    };

    storage.set(
        STORAGE_KEY,
        notifications.map((item) => (item.id === id ? updatedNotification : item)),
    );

    return updatedNotification;
}

function markAllAsRead(userId: string): void {
    const now = new Date().toISOString();

    storage.set(
        STORAGE_KEY,
        getAll().map((notification) =>
            notification.userId === userId && !notification.isRead
                ? { ...notification, isRead: true, readAt: now }
                : notification,
        ),
    );
}

function deleteNotification(id: string): void {
    storage.set(
        STORAGE_KEY,
        getAll().filter((notification) => notification.id !== id),
    );
}

function deleteAllForUser(userId: string): void {
    storage.set(
        STORAGE_KEY,
        getAll().filter((notification) => notification.userId !== userId),
    );
}

export const notificationRepository = {
    getAll,
    getById,
    getByUser,
    create,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllForUser,
};
