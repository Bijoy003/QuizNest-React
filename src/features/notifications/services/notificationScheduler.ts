import { notificationRepository } from "./notificationRepository";
import { getNotificationEventKey, hasNotificationEvent, markNotificationEvent } from "../utils/notificationUtils";
import { enrollmentRepository } from "@/features/enrollments/services/enrollmentRepository";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { sessionRepository } from "@/features/sessions/services/sessionRepository";
import type { QuestionSession } from "@/features/sessions/types/session.types";
import { NOTIFICATION_TEXT, NOTIFICATION_TYPES, ROUTES, SESSION_STATUSES, UI_TEXT, USER_ROLES } from "@/constants";

export interface NotificationRecipient {
    userId: string;
    role: "STUDENT" | "INSTRUCTOR";
}

export interface SessionNotificationContext {
    session: QuestionSession;
    courseTitle: string;
    recipients: NotificationRecipient[];
}

const ONE_HOUR_MS = 60 * 60 * 1000;

function createEventNotification(
    userId: string,
    session: QuestionSession,
    type: "SESSION_REMINDER" | "SESSION_STARTED" | "SESSION_COMPLETED",
    title: string,
    message: string,
    eventKey: string,
): boolean {
    const key = getNotificationEventKey(session.id, eventKey, userId);

    if (hasNotificationEvent(key)) return false;

    notificationRepository.create({
        userId,
        type,
        title,
        message,
        relatedCourseId: session.courseId,
        relatedSessionId: session.id,
        actionUrl: ROUTES.sessionDetails(session.id),
    });

    markNotificationEvent(key);

    return true;
}

function processSession(context: SessionNotificationContext): number {
    const { session, courseTitle, recipients } = context;

    if (session.status === SESSION_STATUSES.CANCELLED) return 0;

    const now = Date.now();
    const startTime = new Date(session.scheduledAt).getTime();
    const endTime = new Date(session.endsAt).getTime();
    const timeUntilStart = startTime - now;

    let createdCount = 0;

    for (const recipient of recipients) {
        if (recipient.role === USER_ROLES.STUDENT && timeUntilStart > 0 && timeUntilStart <= ONE_HOUR_MS) {
            const created = createEventNotification(
                recipient.userId,
                session,
                NOTIFICATION_TYPES.SESSION_REMINDER,
                NOTIFICATION_TEXT.sessionReminder.title,
                NOTIFICATION_TEXT.sessionReminder.message(courseTitle),
                NOTIFICATION_TEXT.eventKeys.oneHourReminder,
            );

            if (created) createdCount += 1;
        }

        if (now >= startTime && now < endTime) {
            const created = createEventNotification(
                recipient.userId,
                session,
                NOTIFICATION_TYPES.SESSION_STARTED,
                NOTIFICATION_TEXT.sessionStarted.title,
                NOTIFICATION_TEXT.sessionStarted.message(courseTitle),
                NOTIFICATION_TEXT.eventKeys.sessionStarted,
            );

            if (created) createdCount += 1;
        }

        if (now >= endTime) {
            const created = createEventNotification(
                recipient.userId,
                session,
                NOTIFICATION_TYPES.SESSION_COMPLETED,
                NOTIFICATION_TEXT.sessionCompleted.title,
                NOTIFICATION_TEXT.sessionCompleted.message(courseTitle),
                NOTIFICATION_TEXT.eventKeys.sessionCompleted,
            );

            if (created) createdCount += 1;
        }
    }

    return createdCount;
}

export function buildSessionNotificationContexts(): SessionNotificationContext[] {
    const courseTitles = new Map(courseRepository.getAll().map((course) => [course.id, course.title]));

    return sessionRepository.getAllWithStatus().map((session) => {
        const studentIds = new Set(
            enrollmentRepository.getByCourse(session.courseId).map((enrollment) => enrollment.studentId),
        );

        const recipients: NotificationRecipient[] = [
            ...Array.from(studentIds, (userId) => ({ userId, role: USER_ROLES.STUDENT })),
            { userId: session.instructorId, role: USER_ROLES.INSTRUCTOR },
        ];

        return {
            session,
            courseTitle: courseTitles.get(session.courseId) ?? UI_TEXT.common.unknownCourse,
            recipients,
        };
    });
}

export function processSessionNotifications(contexts: SessionNotificationContext[]): number {
    return contexts.reduce((total, context) => total + processSession(context), 0);
}

/**
 * Builds the notification contexts from the current repositories and processes them.
 * Returns the number of notifications that were created.
 */
export function runNotificationScheduler(): number {
    return processSessionNotifications(buildSessionNotificationContexts());
}
