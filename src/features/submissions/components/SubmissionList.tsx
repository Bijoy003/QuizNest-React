import type { SessionSubmission } from "../types/submission.types";
import { SubmissionCard } from "./SubmissionCard";
import { UI_TEXT } from "@/constants";

interface SubmissionListProps {
    submissions: SessionSubmission[];
    courseTitles?: Record<string, string>;
}

export function SubmissionList({ submissions, courseTitles = {} }: SubmissionListProps) {
    if (submissions.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
                <div className="text-4xl">📝</div>
                <h3 className="mt-3 font-semibold text-gray-900">{UI_TEXT.submissions.list.emptyTitle}</h3>
                <p className="mt-1 text-sm text-gray-500">{UI_TEXT.submissions.list.emptyDescription}</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {submissions.map((submission) => (
                <SubmissionCard
                    key={submission.id}
                    submission={submission}
                    courseTitle={courseTitles[submission.courseId]}
                />
            ))}
        </div>
    );
}
