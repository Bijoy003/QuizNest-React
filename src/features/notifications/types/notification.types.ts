import type { NotificationType } from "@/constants";
import type { PagedResult } from "@/lib/api/pagination";

export type { NotificationType };

export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    relatedCourseId?: string;
    relatedSessionId?: string;
    relatedSubmissionId?: string;
    actionUrl?: string;
    isRead: boolean;
    createdAt: string;
    readAt?: string;
}

export interface CreateNotificationRequest {
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    relatedCourseId?: string;
    relatedSessionId?: string;
    relatedSubmissionId?: string;
    actionUrl?: string;
}

export interface CreateAnnouncementRequest {
    title: string;
    message: string;
}

export interface AnnouncementResult {
    created: number;
}

export interface NotificationFilters {
    userId: string;
    isRead?: boolean;
    type?: NotificationType;
}

export interface PagedNotifications extends PagedResult<Notification> {
    unreadCount: number;
}
