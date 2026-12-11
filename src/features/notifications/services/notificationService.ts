import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { pageQuery, paginateSlice } from "@/lib/api/pagination";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { enrollmentRepository } from "@/features/enrollments/services/enrollmentRepository";
import { notificationRepository } from "./notificationRepository";
import type {
    AnnouncementResult,
    CreateAnnouncementRequest,
    CreateNotificationRequest,
    Notification,
    NotificationFilters,
    PagedNotifications,
} from "../types/notification.types";
import { MESSAGES, NOTIFICATION_TYPES, ROUTES } from "@/constants";

function buildFilterQuery(filters: NotificationFilters): string {
    const params = new URLSearchParams();

    if (filters.isRead !== undefined) {
        params.set("isRead", String(filters.isRead));
    }

    if (filters.type) {
        params.set("type", filters.type);
    }

    const query = params.toString();
    return query ? `?${query}` : "";
}

async function getNotifications(userId: string): Promise<Notification[]> {
    if (isApiMode) {
        return api.get<Notification[]>("/notifications");
    }

    return mockRequest(() => notificationRepository.getByUser(userId));
}

async function getNotificationsPage(
    userId: string,
    page: number,
    pageSize: number,
): Promise<PagedNotifications> {
    if (isApiMode) {
        return api.get<PagedNotifications>(`/notifications?${pageQuery(page, pageSize)}`);
    }

    return mockRequest(() => {
        const notifications = notificationRepository.getByUser(userId);

        return {
            ...paginateSlice(notifications, page, pageSize),
            unreadCount: notifications.filter((notification) => !notification.isRead).length,
        };
    });
}

async function getNotificationsByFilter(filters: NotificationFilters): Promise<Notification[]> {
    if (isApiMode) {
        return api.get<Notification[]>(`/notifications${buildFilterQuery(filters)}`);
    }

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

async function createNotification(request: CreateNotificationRequest): Promise<Notification> {
    if (isApiMode) {
        throw new Error(
            "Creating notifications directly is not supported in API mode. The server creates them; use sendAnnouncement for instructor messages.",
        );
    }

    return mockRequest(() => notificationRepository.create(request));
}

async function markAsRead(id: string): Promise<Notification | undefined> {
    if (isApiMode) {
        return api.patch<Notification>(`/notifications/${id}/read`);
    }

    return mockRequest(() => notificationRepository.markAsRead(id));
}

async function markAllAsRead(userId: string): Promise<void> {
    if (isApiMode) {
        await api.post<void>("/notifications/read-all");
        return;
    }

    return mockRequest(() => notificationRepository.markAllAsRead(userId));
}

async function deleteNotification(id: string): Promise<void> {
    if (isApiMode) {
        await api.delete<void>(`/notifications/${id}`);
        return;
    }

    return mockRequest(() => notificationRepository.deleteNotification(id));
}

async function deleteAll(userId: string): Promise<void> {
    if (isApiMode) {
        await api.delete<void>("/notifications");
        return;
    }

    return mockRequest(() => notificationRepository.deleteAllForUser(userId));
}

/**
 * Instructor-authored announcement for one owned course. The server derives the
 * recipients from enrollments; in mock mode we do the same locally.
 */
async function sendAnnouncement(
    courseId: string,
    request: CreateAnnouncementRequest,
    instructorId: string,
): Promise<AnnouncementResult> {
    if (isApiMode) {
        return api.post<AnnouncementResult>(`/courses/${courseId}/announcements`, {
            title: request.title,
            message: request.message,
        });
    }

    return mockRequest(() => {
        const course = courseRepository.getById(courseId);

        if (!course) throw new Error(MESSAGES.common.courseNotFound);
        if (course.instructorId !== instructorId) throw new Error(MESSAGES.common.notAuthorizedCourse);

        const title = request.title.trim();
        const message = request.message.trim();

        if (title.length < 3) throw new Error(MESSAGES.notification.titleMin);
        if (title.length > 120) throw new Error(MESSAGES.notification.titleMax);
        if (message.length < 3) throw new Error(MESSAGES.notification.messageMin);
        if (message.length > 1000) throw new Error(MESSAGES.notification.messageMax);

        const enrollments = enrollmentRepository.getByCourse(courseId);

        if (enrollments.length === 0) throw new Error(MESSAGES.notification.noRecipients);

        for (const enrollment of enrollments) {
            notificationRepository.create({
                userId: enrollment.studentId,
                type: NOTIFICATION_TYPES.ANNOUNCEMENT,
                title,
                message,
                relatedCourseId: courseId,
                actionUrl: ROUTES.student.courses,
            });
        }

        return { created: enrollments.length };
    });
}

export const notificationService = {
    getNotifications,
    getNotificationsPage,
    getNotificationsByFilter,
    createNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAll,
    sendAnnouncement,
};