import type { SessionFilter, SessionStatus } from "@/constants";
import type { PagedResult } from "@/lib/api/pagination";

export type { SessionFilter, SessionStatus };

export interface QuestionSession {
    id: string;
    courseId: string;
    /** Absent for non-owners while the session is still SCHEDULED (or cancelled). */
    questionId?: string;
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

export interface SessionCounts {
    all: number;
    scheduled: number;
    open: number;
    completed: number;
    cancelled: number;
}

export interface PagedSessions extends PagedResult<QuestionSession> {
    counts: SessionCounts;
}
