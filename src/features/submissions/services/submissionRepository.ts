import { storage } from "@/lib/storage/storage";
import type { SessionSubmission } from "../types/submission.types";
import { MESSAGES, STORAGE_KEYS } from "@/constants";

const STORAGE_KEY = STORAGE_KEYS.submissions;

function getAll(): SessionSubmission[] {
    return storage.get<SessionSubmission[]>(STORAGE_KEY, []);
}

function saveAll(submissions: SessionSubmission[]): void {
    storage.set(STORAGE_KEY, submissions);
}

function getById(id: string): SessionSubmission | undefined {
    return getAll().find((submission) => submission.id === id);
}

function getBySession(sessionId: string): SessionSubmission[] {
    return getAll().filter((submission) => submission.sessionId === sessionId);
}

function getByStudent(studentId: string): SessionSubmission[] {
    return getAll().filter((submission) => submission.studentId === studentId);
}

function getByStudentAndSession(studentId: string, sessionId: string): SessionSubmission | undefined {
    return getAll().find((submission) => submission.studentId === studentId && submission.sessionId === sessionId);
}

function create(submission: SessionSubmission): SessionSubmission {
    const submissions = getAll();

    if (
        submissions.some((item) => item.studentId === submission.studentId && item.sessionId === submission.sessionId)
    ) {
        throw new Error(MESSAGES.submission.alreadySubmittedForSession);
    }

    submissions.push(submission);
    saveAll(submissions);
    return submission;
}

export const submissionRepository = {
    getAll,
    getById,
    getBySession,
    getByStudent,
    getByStudentAndSession,
    create,
};
