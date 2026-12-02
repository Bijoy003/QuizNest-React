import type { SessionSubmission } from "../types/submission.types";
import { SubmissionStatusBadge } from "./SubmissionStatusBadge";
import { UI_TEXT } from "@/constants";

interface StudentSubmissionRowProps {
    studentName: string;
    studentId: string;
    submission?: SessionSubmission;
    onView?: (submission: SessionSubmission) => void;
}

export function StudentSubmissionRow({ studentName, studentId, submission, onView }: StudentSubmissionRowProps) {
    return (
        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <h3 className="font-medium text-gray-900">{studentName}</h3>
                <p className="mt-1 text-xs text-gray-500">
                    {UI_TEXT.submissions.row.studentId} {studentId}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <SubmissionStatusBadge submitted={!!submission} />

                {submission && (
                    <>
                        <span className="text-xs text-gray-500">
                            {new Date(submission.submittedAt).toLocaleString()}
                        </span>

                        <button
                            type="button"
                            onClick={() => onView?.(submission)}
                            className="rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
                        >
                            {UI_TEXT.submissions.row.viewAnswer}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
