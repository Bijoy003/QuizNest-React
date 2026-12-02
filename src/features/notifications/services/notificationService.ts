import { mockRequest } from "@/lib/mock-api/mockApi";
import { notificationRepository } from "./notificationRepository";
import type { CreateNotificationRequest, NotificationFilters } from "../types/notification.types";

async function getNotifications(userId: string) {
    return mockRequest(() => notificationRepository.getByUser(userId));
}

async function getNotificationsByFilter(filters: NotificationFilters) {
    return mockRequest(() => {
        let notifications = notificationRepository.getByUser(filters.userId);

        if (filters.isRead !== undefined) {
            notifications = notifications.filter((notification) => notification.isRead === filters.isRead);
        }

        if (filters.type) {
            notifications = notifications.filter((notification) => notification.type === filters.type);
        }

        return notifications;
    });
}

async function createNotification(request: CreateNotificationRequest) {
    return mockRequest(() => notificationRepository.create(request));
}

async function markAsRead(id: string) {
    return mockRequest(() => notificationRepository.markAsRead(id));
}

async function markAllAsRead(userId: string) {
    return mockRequest(() => notificationRepository.markAllAsRead(userId));
}

async function deleteNotification(id: string) {
    return mockRequest(() => notificationRepository.deleteNotification(id));
}

async function deleteAll(userId: string) {
    return mockRequest(() => notificationRepository.deleteAllForUser(userId));
}

export const notificationService = {
    getNotifications,
    getNotificationsByFilter,
    createNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAll,
};
