import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { pageQuery, paginateSlice } from "@/lib/api/pagination";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { questionRepository } from "@/features/questions/services/questionRepository";
import { enrollmentRepository } from "@/features/enrollments/services/enrollmentRepository";
import { notificationRepository } from "@/features/notifications/services/notificationRepository";
import { sessionRepository } from "./sessionRepository";
import type { QuestionSession, CreateSessionRequest, PagedSessions, SessionFilter } from "../types/session.types";
import { FILTERS, MESSAGES, NOTIFICATION_TEXT, NOTIFICATION_TYPES, ROUTES, SESSION_STATUSES } from "@/constants";

function validateSchedulingRequest(request: CreateSessionRequest, instructorId: string): void {
    if (!instructorId) throw new Error(MESSAGES.session.instructorIdRequired);

    const course = courseRepository.getById(request.courseId);

    if (!course) throw new Error(MESSAGES.common.courseNotFound);
    if (course.instructorId !== instructorId) throw new Error(MESSAGES.session.notAuthorizedManage);
    if (!course.isActive) throw new Error(MESSAGES.session.inactiveCourse);

    const scheduledAt = new Date(request.scheduledAt);

    if (Number.isNaN(scheduledAt.getTime())) throw new Error(MESSAGES.session.invalidDateTime);
    if (scheduledAt.getTime() <= Date.now()) throw new Error(MESSAGES.session.futureRequired);

    const courseQuestions = questionRepository.getByCourse(request.courseId);

    if (courseQuestions.length === 0) throw new Error(MESSAGES.session.noQuestions);

    const unusedQuestions = sessionRepository.getUnusedQuestions(request.courseId);

    if (unusedQuestions.length === 0) throw new Error(MESSAGES.session.allQuestionsUsed);

    const duplicateSession = sessionRepository
        .getByCourse(request.courseId)
        .some(
            (session) =>
                session.scheduledAt === scheduledAt.toISOString() && session.status !== SESSION_STATUSES.CANCELLED,
        );

    if (duplicateSession) throw new Error(MESSAGES.session.duplicate);
}

function notifyEnrolledStudentsOfScheduledSession(session: QuestionSession): void {
    const course = courseRepository.getById(session.courseId);
    const enrolledStudents = enrollmentRepository.getByCourse(session.courseId);

    if (enrolledStudents.length === 0) return;

    const scheduledAt = new Date(session.scheduledAt).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
    });

    for (const enrollment of enrolledStudents) {
        notificationRepository.create({
            userId: enrollment.studentId,
            type: NOTIFICATION_TYPES.SESSION_SCHEDULED,
            title: NOTIFICATION_TEXT.sessionScheduled.title,
            message: NOTIFICATION_TEXT.sessionScheduled.message(
                course?.title ?? NOTIFICATION_TEXT.unknownCourse,
                scheduledAt,
            ),
            relatedCourseId: session.courseId,
            relatedSessionId: session.id,
            actionUrl: ROUTES.sessionDetails(session.id),
        });
    }
}

export const sessionService = {
    async getAllSessions(): Promise<QuestionSession[]> {
        if (isApiMode) {
            return api.get<QuestionSession[]>("/sessions");
        }

        return mockRequest(() => sessionRepository.getAllWithStatus());
    },

    async getSessionById(id: string): Promise<QuestionSession> {
        if (isApiMode) {
            return api.get<QuestionSession>(`/sessions/${id}`);
        }

        return mockRequest(() => {
            const session = sessionRepository.getById(id);

            if (!session) throw new Error(MESSAGES.common.sessionNotFound);

            return sessionRepository.getWithStatus(session);
        });
    },

    async getSessionsByCourse(courseId: string): Promise<QuestionSession[]> {
        if (isApiMode) {
            return api.get<QuestionSession[]>(`/courses/${courseId}/sessions`);
        }

        return mockRequest(() => sessionRepository.getByCourseWithStatus(courseId));
    },

    async getSessionsByInstructor(instructorId: string): Promise<QuestionSession[]> {
        if (isApiMode) {
            return api.get<QuestionSession[]>("/instructor/sessions");
        }

        return mockRequest(() => sessionRepository.getByInstructorWithStatus(instructorId));
    },

    async getInstructorSessionsPage(
        instructorId: string,
        page: number,
        pageSize: number,
        filter: SessionFilter,
    ): Promise<PagedSessions> {
        if (isApiMode) {
            return api.get<PagedSessions>(
                `/instructor/sessions?${pageQuery(page, pageSize, {
                    status: filter === FILTERS.ALL ? undefined : filter,
                })}`,
            );
        }

        return mockRequest(() => {
            const sessions = sessionRepository.getByInstructorWithStatus(instructorId);
            const statuses = sessions.map((session) => session.status);
            const filtered =
                filter === FILTERS.ALL ? sessions : sessions.filter((session) => session.status === filter);

            return {
                ...paginateSlice(filtered, page, pageSize),
                counts: {
                    all: sessions.length,
                    scheduled: statuses.filter((status) => status === SESSION_STATUSES.SCHEDULED).length,
                    open: statuses.filter((status) => status === SESSION_STATUSES.OPEN).length,
                    completed: statuses.filter((status) => status === SESSION_STATUSES.COMPLETED).length,
                    cancelled: statuses.filter((status) => status === SESSION_STATUSES.CANCELLED).length,
                },
            };
        });
    },

    async getSessionsByCourses(courseIds: string[]): Promise<QuestionSession[]> {
        if (isApiMode) {
            return api.get<QuestionSession[]>("/student/sessions");
        }

        return mockRequest(() => sessionRepository.getByCoursesWithStatus(courseIds));
    },

    async getUnusedQuestionCount(courseId: string): Promise<number> {
        if (isApiMode) {
            const result = await api.get<{ count: number }>(
                `/courses/${courseId}/unused-question-count`,
            );
            return result.count;
        }

        return mockRequest(() => sessionRepository.getUnusedQuestions(courseId).length);
    },

    async createSession(request: CreateSessionRequest, instructorId: string): Promise<QuestionSession> {
        if (isApiMode) {
            return api.post<QuestionSession>("/sessions", {
                courseId: request.courseId,
                scheduledAt: request.scheduledAt,
            });
        }

        return mockRequest(() => {
            validateSchedulingRequest(request, instructorId);
            const session = sessionRepository.create(request, instructorId);
            notifyEnrolledStudentsOfScheduledSession(session);
            return session;
        });
    },

    async cancelSession(id: string, instructorId: string): Promise<QuestionSession> {
        if (isApiMode) {
            return api.post<QuestionSession>(`/sessions/${id}/cancel`);
        }

        return mockRequest(() => {
            const session = sessionRepository.getById(id);

            if (!session) throw new Error(MESSAGES.common.sessionNotFound);
            if (session.instructorId !== instructorId) throw new Error(MESSAGES.session.notAuthorizedCancel);

            return sessionRepository.cancel(id);
        });
    },
};