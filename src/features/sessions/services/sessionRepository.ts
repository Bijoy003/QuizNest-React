import { storage } from "@/lib/storage/storage";
import { questionRepository } from "@/features/questions/services/questionRepository";
import type { QuestionSession, SessionStatus, CreateSessionRequest } from "../types/session.types";
import { MESSAGES, SESSION_STATUSES, STORAGE_KEYS } from "@/constants";

const STORAGE_KEY = STORAGE_KEYS.sessions;
const SESSION_DURATION_MS = 60 * 60 * 1000;

function initializeSessions(): QuestionSession[] {
    if (storage.has(STORAGE_KEY)) return storage.get<QuestionSession[]>(STORAGE_KEY, []);

    storage.set(STORAGE_KEY, []);
    return [];
}

function persistSessions(sessions: QuestionSession[]): void {
    storage.set(STORAGE_KEY, sessions);
}

function calculateStatus(session: QuestionSession): SessionStatus {
    if (session.status === SESSION_STATUSES.CANCELLED) return SESSION_STATUSES.CANCELLED;

    const now = Date.now();
    const start = new Date(session.scheduledAt).getTime();
    const end = new Date(session.endsAt).getTime();

    if (now < start) return SESSION_STATUSES.SCHEDULED;
    if (now >= end) return SESSION_STATUSES.COMPLETED;

    return SESSION_STATUSES.OPEN;
}

export const sessionRepository = {
    getAll(): QuestionSession[] {
        return initializeSessions();
    },

    getById(id: string): QuestionSession | undefined {
        return this.getAll().find((session) => session.id === id);
    },

    getByCourse(courseId: string): QuestionSession[] {
        return this.getAll().filter((session) => session.courseId === courseId);
    },

    getByInstructor(instructorId: string): QuestionSession[] {
        return this.getAll().filter((session) => session.instructorId === instructorId);
    },

    getByCourses(courseIds: string[]): QuestionSession[] {
        const courseIdSet = new Set(courseIds);
        return this.getAll().filter((session) => courseIdSet.has(session.courseId));
    },

    getUsedQuestionIds(courseId: string): string[] {
        return this.getByCourse(courseId).flatMap((session) => (session.questionId ? [session.questionId] : []));
    },

    getUnusedQuestions(courseId: string) {
        const courseQuestions = questionRepository.getByCourse(courseId);
        const usedQuestionIds = new Set(this.getUsedQuestionIds(courseId));

        return courseQuestions.filter((question) => !usedQuestionIds.has(question.id));
    },

    getRandomUnusedQuestion(courseId: string) {
        const unusedQuestions = this.getUnusedQuestions(courseId);

        if (unusedQuestions.length === 0) throw new Error(MESSAGES.session.noUnusedQuestions);

        const randomIndex = Math.floor(Math.random() * unusedQuestions.length);
        return unusedQuestions[randomIndex];
    },

    getStatus(session: QuestionSession): SessionStatus {
        return calculateStatus(session);
    },

    getWithStatus(session: QuestionSession): QuestionSession {
        return { ...session, status: calculateStatus(session) };
    },

    getAllWithStatus(): QuestionSession[] {
        return this.getAll().map((session) => this.getWithStatus(session));
    },

    getByCourseWithStatus(courseId: string): QuestionSession[] {
        return this.getByCourse(courseId).map((session) => this.getWithStatus(session));
    },

    getByInstructorWithStatus(instructorId: string): QuestionSession[] {
        return this.getByInstructor(instructorId).map((session) => this.getWithStatus(session));
    },

    getByCoursesWithStatus(courseIds: string[]): QuestionSession[] {
        return this.getByCourses(courseIds).map((session) => this.getWithStatus(session));
    },

    create(request: CreateSessionRequest, instructorId: string): QuestionSession {
        const sessions = this.getAll();
        const selectedQuestion = this.getRandomUnusedQuestion(request.courseId);
        const scheduledAt = new Date(request.scheduledAt);
        const endsAt = new Date(scheduledAt.getTime() + SESSION_DURATION_MS);
        const now = new Date().toISOString();

        const session: QuestionSession = {
            id: crypto.randomUUID(),
            courseId: request.courseId,
            questionId: selectedQuestion.id,
            instructorId,
            scheduledAt: scheduledAt.toISOString(),
            endsAt: endsAt.toISOString(),
            status: SESSION_STATUSES.SCHEDULED,
            createdAt: now,
            updatedAt: now,
        };

        sessions.unshift(session);
        persistSessions(sessions);

        return session;
    },

    cancel(id: string): QuestionSession {
        const sessions = this.getAll();
        const index = sessions.findIndex((session) => session.id === id);

        if (index === -1) throw new Error(MESSAGES.common.sessionNotFound);

        const existingSession = sessions[index];
        const currentStatus = calculateStatus(existingSession);

        if (currentStatus !== SESSION_STATUSES.SCHEDULED) throw new Error(MESSAGES.session.onlyScheduledCanCancel);

        const updatedSession: QuestionSession = {
            ...existingSession,
            status: SESSION_STATUSES.CANCELLED,
            updatedAt: new Date().toISOString(),
        };

        sessions[index] = updatedSession;
        persistSessions(sessions);

        return updatedSession;
    },

    reset(): void {
        storage.remove(STORAGE_KEY);
        storage.set(STORAGE_KEY, []);
    },
};
