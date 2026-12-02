import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { questionRepository } from "@/features/questions/services/questionRepository";
import { enrollmentRepository } from "@/features/enrollments/services/enrollmentRepository";
import { notificationRepository } from "@/features/notifications/services/notificationRepository";
import { sessionRepository } from "./sessionRepository";
import type { QuestionSession, CreateSessionRequest } from "../types/session.types";
import { MESSAGES, NOTIFICATION_TEXT, NOTIFICATION_TYPES, ROUTES, SESSION_STATUSES } from "@/constants";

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
    getAllSessions(): Promise<QuestionSession[]> {
        return mockRequest(() => sessionRepository.getAllWithStatus());
    },

    getSessionById(id: string): Promise<QuestionSession> {
        return mockRequest(() => {
            const session = sessionRepository.getById(id);

            if (!session) throw new Error(MESSAGES.common.sessionNotFound);

            return sessionRepository.getWithStatus(session);
        });
    },

    getSessionsByCourse(courseId: string): Promise<QuestionSession[]> {
        return mockRequest(() => sessionRepository.getByCourseWithStatus(courseId));
    },

    getSessionsByInstructor(instructorId: string): Promise<QuestionSession[]> {
        return mockRequest(() => sessionRepository.getByInstructorWithStatus(instructorId));
    },

    getSessionsByCourses(courseIds: string[]): Promise<QuestionSession[]> {
        return mockRequest(() => sessionRepository.getByCoursesWithStatus(courseIds));
    },

    getUnusedQuestionCount(courseId: string): Promise<number> {
        return mockRequest(() => sessionRepository.getUnusedQuestions(courseId).length);
    },

    createSession(request: CreateSessionRequest, instructorId: string): Promise<QuestionSession> {
        return mockRequest(() => {
            validateSchedulingRequest(request, instructorId);
            const session = sessionRepository.create(request, instructorId);
            notifyEnrolledStudentsOfScheduledSession(session);
            return session;
        });
    },

    cancelSession(id: string, instructorId: string): Promise<QuestionSession> {
        return mockRequest(() => {
            const session = sessionRepository.getById(id);

            if (!session) throw new Error(MESSAGES.common.sessionNotFound);
            if (session.instructorId !== instructorId) throw new Error(MESSAGES.session.notAuthorizedCancel);

            return sessionRepository.cancel(id);
        });
    },
};
