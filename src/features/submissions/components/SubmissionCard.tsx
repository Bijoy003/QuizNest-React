import { Link } from "react-router";
import type { SessionSubmission } from "../types/submission.types";
import { ROUTES, UI_TEXT } from "@/constants";

interface SubmissionCardProps {
    submission: SessionSubmission;
    courseTitle?: string;
}

export function SubmissionCard({ submission, courseTitle }: SubmissionCardProps) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                    <h3 className="font-semibold text-gray-900">{courseTitle ?? UI_TEXT.common.unknownCourse}</h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {UI_TEXT.submissions.card.sessionId} {submission.sessionId}
                    </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    {UI_TEXT.submissions.card.submitted}
                </span>
            </div>

            <div className="mt-4">
                <p className="text-sm text-gray-500">{UI_TEXT.submissions.card.submittedAt}</p>
                <p className="mt-1 font-medium text-gray-800">{new Date(submission.submittedAt).toLocaleString()}</p>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-4">
                <Link
                    to={ROUTES.student.submissionDetails(submission.id)}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                    {UI_TEXT.submissions.card.view}
                </Link>
            </div>
        </div>
    );
}
