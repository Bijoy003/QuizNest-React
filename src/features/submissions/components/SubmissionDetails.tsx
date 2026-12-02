import type { SessionSubmission } from "../types/submission.types";
import { UI_TEXT } from "@/constants";

interface SubmissionDetailsProps {
    submission: SessionSubmission;
    questionTitle?: string;
    questionContent?: string;
    courseTitle?: string;
}

export function SubmissionDetails({ submission, questionTitle, questionContent, courseTitle }: SubmissionDetailsProps) {
    return (
        <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">{UI_TEXT.submissions.details.information}</h2>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InfoItem
                        label={UI_TEXT.submissions.details.course}
                        value={courseTitle ?? UI_TEXT.common.unknownCourse}
                    />
                    <InfoItem label={UI_TEXT.submissions.details.sessionId} value={submission.sessionId} />
                    <InfoItem
                        label={UI_TEXT.submissions.details.submittedAt}
                        value={new Date(submission.submittedAt).toLocaleString()}
                    />
                    <InfoItem label={UI_TEXT.submissions.details.submissionId} value={submission.id} />
                </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">{UI_TEXT.submissions.details.question}</h2>

                {questionTitle && <h3 className="mt-4 text-base font-medium text-gray-800">{questionTitle}</h3>}

                <p className="mt-3 whitespace-pre-wrap text-gray-700">
                    {questionContent ?? UI_TEXT.submissions.details.questionUnavailable}
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">{UI_TEXT.submissions.details.answer}</h2>

                <div className="mt-4 rounded-lg bg-gray-50 p-5">
                    <p className="whitespace-pre-wrap leading-7 text-gray-800">{submission.answer}</p>
                </div>
            </div>
        </div>
    );
}

function InfoItem({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-1 break-all font-medium text-gray-900">{value}</p>
        </div>
    );
}
