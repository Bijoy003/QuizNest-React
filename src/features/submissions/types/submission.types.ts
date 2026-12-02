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
