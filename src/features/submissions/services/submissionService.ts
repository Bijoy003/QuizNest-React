import { api } from "@/lib/api/client";
import { isApiMode } from "@/lib/api/mode";
import { pageQuery, paginateSlice } from "@/lib/api/pagination";
import { mockRequest } from "@/lib/mock-api/mockApi";
import { courseRepository } from "@/features/courses/services/courseRepository";
import { sessionRepository } from "../../sessions/services/sessionRepository";
import { submissionRepository } from "./submissionRepository";
import { enrollmentRepository } from "@/features/enrollments/services/enrollmentRepository";
import type { CreateSubmissionRequest, SessionSubmission, PagedSubmissions } from "../types/submission.types";
import { MESSAGES, SESSION_STATUSES } from "@/constants";

async function submitAnswer(studentId: string, request: CreateSubmissionRequest): Promise<SessionSubmission> {
    if (isApiMode) {
        return api.post<SessionSubmission>(`/sessions/${request.sessionId}/submissions`, {
            answer: request.answer,
        });
    }

    return mockRequest(() => {
        const session = sessionRepository.getById(request.sessionId);

        if (!session) throw new Error(MESSAGES.common.sessionNotFound);

        const now = new Date();
        const scheduledAt = new Date(session.scheduledAt);
        const endsAt = new Date(session.endsAt);

        if (now < scheduledAt) throw new Error(MESSAGES.submission.notStarted);
        if (now >= endsAt) throw new Error(MESSAGES.submission.deadlinePassed);

        if (session.status === SESSION_STATUSES.CANCELLED) throw new Error(MESSAGES.submission.cancelled);

        const enrollment = enrollmentRepository
            .getByStudent(studentId)
            .find((item) => item.courseId === session.courseId);

        if (!enrollment) throw new Error(MESSAGES.submission.notEnrolled);

        const existingSubmission = submissionRepository.getByStudentAndSession(studentId, session.id);

        if (existingSubmission) throw new Error(MESSAGES.submission.alreadySubmitted);

        const answer = request.answer.trim();

        if (!answer) throw new Error(MESSAGES.submission.answerEmpty);

        const questionId = session.questionId;

        if (!questionId) throw new Error(MESSAGES.common.questionNotFound);

        const submission: SessionSubmission = {
            id: crypto.randomUUID(),
            sessionId: session.id,
            courseId: session.courseId,
            studentId,
            questionId,
            answer,
            submittedAt: now.toISOString(),
        };

        return submissionRepository.create(submission);
    });
}

async function getSubmissionsBySession(sessionId: string): Promise<SessionSubmission[]> {
    if (isApiMode) {
        return api.get<SessionSubmission[]>(`/sessions/${sessionId}/submissions`);
    }

    return mockRequest(() => submissionRepository.getBySession(sessionId));
}

async function getSubmissionsByStudent(studentId: string): Promise<SessionSubmission[]> {
    if (isApiMode) {
        return api.get<SessionSubmission[]>("/student/submissions");
    }

    return mockRequest(() => submissionRepository.getByStudent(studentId));
}

async function getStudentSubmissionsPage(
    studentId: string,
    page: number,
    pageSize: number,
    filters: { courseId?: string; search?: string } = {},
): Promise<PagedSubmissions> {
    if (isApiMode) {
        return api.get<PagedSubmissions>(
            `/student/submissions?${pageQuery(page, pageSize, {
                courseId: filters.courseId,
                search: filters.search?.trim() || undefined,
            })}`,
        );
    }

    return mockRequest(() => {
        const all = submissionRepository.getByStudent(studentId);
        const courseTitles = Object.fromEntries(
            courseRepository.getAll().map((course) => [course.id, course.title]),
        );
        const term = filters.search?.trim().toLowerCase() ?? "";
        const filtered = all
            .filter((submission) => !filters.courseId || submission.courseId === filters.courseId)
            .filter(
                (submission) =>
                    !term || (courseTitles[submission.courseId] ?? "").toLowerCase().includes(term),
            )
            .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
        const latestSubmittedAt = all.reduce<string | null>((latest, submission) => {
            if (!latest || new Date(submission.submittedAt) > new Date(latest)) {
                return submission.submittedAt;
            }

            return latest;
        }, null);

        return {
            ...paginateSlice(filtered, page, pageSize),
            stats: {
                total: all.length,
                courseCount: new Set(all.map((submission) => submission.courseId)).size,
                latestSubmittedAt,
            },
        };
    });
}

async function getStudentSubmission(
    studentId: string,
    sessionId: string,
): Promise<SessionSubmission | undefined> {
    if (isApiMode) {
        const submission = await api.get<SessionSubmission | null>(
            `/sessions/${sessionId}/submissions/me`,
        );
        return submission ?? undefined;
    }

    return mockRequest(() => submissionRepository.getByStudentAndSession(studentId, sessionId));
}

export const submissionService = {
    submitAnswer,
    getSubmissionsBySession,
    getSubmissionsByStudent,
    getStudentSubmissionsPage,
    getStudentSubmission,
};