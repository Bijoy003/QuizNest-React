import type { PagedResult } from "@/lib/api/pagination";

export interface SessionSubmission {
    id: string;
    sessionId: string;
    courseId: string;
    studentId: string;
    questionId: string;
    answer: string;
    submittedAt: string;
}

export interface CreateSubmissionRequest {
    sessionId: string;
    answer: string;
}

export interface SubmissionFilters {
    sessionId?: string;
    studentId?: string;
}

export interface SubmissionStats {
    total: number;
    courseCount: number;
    latestSubmittedAt: string | null;
}

export interface PagedSubmissions extends PagedResult<SessionSubmission> {
    stats: SubmissionStats;
}
