import type { SessionFilter, SessionStatus } from "@/constants";

export type { SessionFilter, SessionStatus };

export interface QuestionSession {
    id: string;
    courseId: string;
    questionId: string;
    instructorId: string;
    scheduledAt: string;
    endsAt: string;
    status: SessionStatus;
    createdAt: string;
    updatedAt: string;
}

export interface CreateSessionRequest {
    courseId: string;
    scheduledAt: string;
}

export interface SessionFilters {
    courseId?: string;
    status?: SessionFilter;
}

export interface SessionWithCourse extends QuestionSession {
    courseTitle: string;
}

export interface SessionWithQuestion extends QuestionSession {
    questionTitle?: string;
    questionContent?: string;
}
