import type { SessionSubmission } from "@/features/submissions/types/submission.types";
import { UI_TEXT } from "@/constants";

interface SessionSubmissionOverviewProps {
    submissions: SessionSubmission[];
    totalStudents: number;
}

export function SessionSubmissionOverview({ submissions, totalStudents }: SessionSubmissionOverviewProps) {
    const submittedCount = submissions.length;
    const notSubmittedCount = Math.max(0, totalStudents - submittedCount);
    const submissionRate = totalStudents > 0 ? Math.round((submittedCount / totalStudents) * 100) : 0;

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title={UI_TEXT.sessions.overview.totalStudents} value={totalStudents} />
                <StatCard title={UI_TEXT.sessions.overview.submitted} value={submittedCount} color="green" />
                <StatCard title={UI_TEXT.sessions.overview.notSubmitted} value={notSubmittedCount} color="amber" />
                <StatCard
                    title={UI_TEXT.sessions.overview.submissionRate}
                    value={`${submissionRate}%`}
                    color="indigo"
                />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{UI_TEXT.sessions.overview.participation}</span>
                    <span className="text-sm font-semibold text-gray-900">{submissionRate}%</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                        className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                        style={{ width: `${submissionRate}%` }}
                    />
                </div>
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    color = "gray",
}: {
    title: string;
    value: string | number;
    color?: "gray" | "green" | "amber" | "indigo";
}) {
    const classes = {
        gray: "bg-gray-50",
        green: "bg-green-50",
        amber: "bg-amber-50",
        indigo: "bg-indigo-50",
    };

    return (
        <div className={`rounded-xl border border-gray-200 p-5 ${classes[color]}`}>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}
